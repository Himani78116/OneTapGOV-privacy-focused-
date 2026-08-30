import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { BASIC_FIELDS, FIELD_DESCRIPTIONS } from '@/lib/config/basicQuestions';
import { FARMER_FIELD_DESCRIPTIONS } from '@/lib/config/farmerQuestions';
import { STUDENT_FIELD_DESCRIPTIONS } from '@/lib/config/studentQuestions';
import { WOMEN_FIELD_DESCRIPTIONS } from '@/lib/config/womenQuestions';
import { findFirstMissing, getSectorFields } from '@/lib/services/profileService';
import { QUESTION_PROMPT } from '@/lib/prompts/questionPrompt';
import { MULTI_FIELD_EXTRACTION_PROMPT } from '@/lib/prompts/extractionPrompt';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'openai/gpt-oss-120b';

// ---------------------------------------------------------------------------
// Supabase
// ---------------------------------------------------------------------------

function supabaseFromToken(token: string) {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { global: { headers: { Authorization: `Bearer ${token}` } } },
  );
}

async function verifyUser(token: string) {
  const sb = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
  const { data, error } = await sb.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

// ---------------------------------------------------------------------------
// Groq
// ---------------------------------------------------------------------------

async function groqChat(
  messages: Array<{ role: string; content: string }>,
  jsonMode = false,
): Promise<string> {
  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY ?? ''}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Groq API error ${res.status}: ${text}`);
  }

  const data = await res.json();
  return String(data.choices?.[0]?.message?.content ?? '').trim();
}

// ---------------------------------------------------------------------------
// Field helpers
// ---------------------------------------------------------------------------

function getAllKnownFields() {
  return {
    ...FIELD_DESCRIPTIONS,
    ...FARMER_FIELD_DESCRIPTIONS,
    ...STUDENT_FIELD_DESCRIPTIONS,
    ...WOMEN_FIELD_DESCRIPTIONS,
  };
}

function getFieldInfo(fieldName: string): string {
  return getAllKnownFields()[fieldName] ?? fieldName;
}

// ---------------------------------------------------------------------------
// Field name normalization — Groq sometimes returns variations
// ---------------------------------------------------------------------------

const FIELD_ALIASES: Record<string, string> = {
  // Basic fields
  name: 'preferred_language',
  language: 'preferred_language',
  age: 'age',
  gender: 'gender',
  sex: 'gender',
  state: 'state',
  district: 'district',
  income: 'income',
  annual_income: 'income',
  family_income: 'income',
  category: 'category',
  caste: 'category',
  sector: 'sector',
  // Student fields
  institution: 'institution_details',
  college: 'institution_details',
  college_name: 'institution_details',
  university: 'institution_details',
  school: 'institution_details',
  institution_name: 'institution_details',
  institution_type: 'institution_details',
  grades: 'academic_performance',
  percentage: 'academic_performance',
  marks: 'academic_performance',
  academic_performance: 'academic_performance',
  cgpa: 'academic_performance',
  gpa: 'academic_performance',
  score: 'academic_performance',
  minority: 'minority_status',
  minority_status: 'minority_status',
  disability: 'disability',
  disabled: 'disability',
  hostel: 'hostel_status',
  hostel_status: 'hostel_status',
  day_scholar: 'hostel_status',
  course: 'course_type',
  course_type: 'course_type',
  degree: 'course_type',
  purpose: 'scholarship_purpose',
  scholarship_purpose: 'scholarship_purpose',
  special_groups: 'special_groups',
  nationality: 'nationality',
  country: 'nationality',
  existing_benefits: 'existing_benefits',
  // Farmer fields
  land: 'agricultural_land',
  agricultural_land: 'agricultural_land',
  land_area: 'area',
  area: 'area',
  acres: 'area',
  hectares: 'area',
  land_registered: 'registered_in_your_name',
  registered_in_your_name: 'registered_in_your_name',
  occupation: 'primary_occu',
  primary_occu: 'primary_occu',
  crops: 'crops',
  irrigation: 'source_of_irrigation',
  source_of_irrigation: 'source_of_irrigation',
  bank_account: 'bank_account',
  bank: 'bank_account',
  pm_kisan: 'gov_records',
  gov_records: 'gov_records',
  livestock: 'live_stock',
  live_stock: 'live_stock',
  machinery: 'agri_machinery',
  agri_machinery: 'agri_machinery',
  tractor: 'agri_machinery',
  // Women fields
  marital_status: 'marital_status',
  married: 'marital_status',
  pregnancy: 'pregnancy_status',
  pregnant: 'pregnancy_status',
  pregnancy_status: 'pregnancy_status',
  lactating: 'lactating_mother',
  lactating_mother: 'lactating_mother',
  children: 'children',
  kids: 'children',
  employment: 'employment',
  job: 'employment',
  shg: 'selfhelp_group',
  selfhelp_group: 'selfhelp_group',
  self_help_group: 'selfhelp_group',
  housing: 'housing',
  house: 'housing',
  government_benefits: 'government_benefits',
  benefits: 'government_benefits',
};

function normalizeFieldNames(fields: Record<string, unknown>): Record<string, unknown> {
  const normalized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    const canonical = FIELD_ALIASES[key.toLowerCase().trim()];
    if (canonical && value != null && value !== '') {
      normalized[canonical] = value;
    }
  }
  return normalized;
}

// ---------------------------------------------------------------------------
// POST /api/chat
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.slice(7);
    const user = await verifyUser(token);
    if (!user) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const message: string = typeof body.message === 'string' ? body.message.trim() : '';
    const language: string = typeof body.language === 'string' ? body.language : 'English';
    const profile: Record<string, unknown> = typeof body.profile === 'object' && body.profile !== null ? body.profile : {};

    // 1. Find first missing field from current profile
    let missingField = findFirstMissing(profile, BASIC_FIELDS);
    let phase = 'basic';

    if (!missingField) {
      const sector = profile.sector as string | undefined;
      const sectorFields = getSectorFields(sector);
      missingField = findFirstMissing(profile, sectorFields);
      phase = sectorFields.length > 0 ? 'sector_specific' : 'completed';
    }

    // 2. Fully complete?
    if (!missingField) {
      return NextResponse.json({
        status: 'fully_completed',
        question:
          'Your profile is complete! Click "Find My Schemes" to check your eligibility on-chain.',
        profile,
      });
    }

    // 3. Extract data from user message (if provided)
    let extractedFields: Record<string, unknown> = {};

    if (message) {
      try {
        const allFields = getAllKnownFields();
        const formattedFields = Object.entries(allFields)
          .map(([f, d]) => `- ${f}: ${d}`)
          .join('\n');

        let currentFieldContext: string;
        if (missingField && missingField in allFields) {
          currentFieldContext = `The user was just asked about '${missingField}' (${allFields[missingField]}). This is the most likely field their response refers to.`;
        } else if (missingField) {
          currentFieldContext = `The user was just asked about '${missingField}'.`;
        } else {
          currentFieldContext = 'No specific field is being asked about right now.';
        }

        const extractionPrompt = MULTI_FIELD_EXTRACTION_PROMPT
          .replace('{fields_and_descriptions}', formattedFields)
          .replace('{current_field_context}', currentFieldContext)
          .replace('{user_message}', message);

        const extractionRaw = await groqChat(
          [{ role: 'user', content: extractionPrompt }],
          true,
        );

        try {
          extractedFields = JSON.parse(extractionRaw);
        } catch {
          extractedFields = {};
        }

        // Normalize field names — Groq may return variations
        extractedFields = normalizeFieldNames(extractedFields);

        // SAFETY: if extraction didn't capture the target field, save the raw message under it
        // This prevents infinite loops where the same field is asked repeatedly
        if (missingField && !extractedFields[missingField]) {
          extractedFields[missingField] = message;
        }

        // Merge extracted fields into profile so we find the NEXT missing field
        Object.assign(profile, extractedFields);
      } catch (e) {
        console.error('Extraction error:', e);
      }
    }

    // 4. Re-check for missing field AFTER extraction
    missingField = findFirstMissing(profile, BASIC_FIELDS);
    phase = 'basic';

    if (!missingField) {
      const sector = profile.sector as string | undefined;
      const sectorFields = getSectorFields(sector);
      missingField = findFirstMissing(profile, sectorFields);
      phase = sectorFields.length > 0 ? 'sector_specific' : 'completed';
    }

    if (!missingField) {
      return NextResponse.json({
        status: 'fully_completed',
        question:
          'Your profile is complete! Click "Find My Schemes" to check your eligibility on-chain.',
        profile,
      });
    }

    // 4. Generate next question using Groq
    const fieldDesc = getFieldInfo(missingField);
    const profileContext = Object.entries(profile)
      .filter(([_, v]) => v != null && v !== '')
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n') || 'No data yet — this is the first question.';

    let retryContext = '';
    if (message && Object.keys(extractedFields).length === 0) {
      retryContext =
        "The user's previous response was not clear. Please ask again politely and re-ask for the information.";
    }

    const questionPrompt = QUESTION_PROMPT
      .replace('{field_name}', missingField)
      .replace('{field_description}', fieldDesc)
      .replace('{profile_context}', profileContext)
      .replace('{language}', language)
      .replace('{retry_context}', retryContext);

    const question = await groqChat([
      { role: 'user', content: questionPrompt },
    ]);

    return NextResponse.json({
      status: 'asking',
      phase,
      question,
      missing_field: missingField,
      preferred_language: language,
      extracted_fields: extractedFields,
    });
  } catch (e) {
    console.error('Chat API error:', e);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}

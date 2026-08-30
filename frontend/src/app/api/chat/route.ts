import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'openai/gpt-oss-120b';

async function verifyUser(token: string) {
  const sb = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const { data, error } = await sb.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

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

function parseExtraction(raw: string): Record<string, unknown> {
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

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

    const body = await request.json().catch(() => ({}) as Record<string, unknown>);
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const currentField = typeof body.currentField === 'string' ? body.currentField : 'profile';
    const language = typeof body.language === 'string' ? body.language : 'English';

    if (!message) {
      return NextResponse.json({
        status: 'waiting',
        question: `Please tell me your ${currentField === 'profile' ? 'profile detail' : currentField}.`,
        preferred_language: language,
        extracted_fields: {},
      });
    }

    const extractionPrompt = `
You are extracting a single user answer from a chat message for a govt-scheme eligibility form.
Rules:
- Do not include personal profile context, documents, or full JSON payloads.
- Only return JSON with the relevant scalar fields from the user's answer.
- Use keys that match the existing form field names as closely as possible.
- Return an empty object if nothing usable was found.
- No additional narration or markdown.

Target field: ${currentField}
User message: ${message}
`; 

    const extractionRaw = await groqChat(
      [{ role: 'user', content: extractionPrompt }],
      true,
    );

    const extractedFields = parseExtraction(extractionRaw);

    return NextResponse.json({
      status: 'ok',
      question: 'Thanks. I have saved that field locally in the browser vault.',
      preferred_language: language,
      extracted_fields: extractedFields,
      user_id: user.id,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}

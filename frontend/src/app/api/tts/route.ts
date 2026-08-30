import { NextRequest, NextResponse } from 'next/server';

// Map user-facing language names to SARVAM language codes
const LANG_TO_SARVAM: Record<string, string> = {
  Hindi: 'hi-IN',
  Marathi: 'mr-IN',
  Bengali: 'bn-IN',
  Tamil: 'ta-IN',
  Telugu: 'te-IN',
  Kannada: 'kn-IN',
  Gujarati: 'gu-IN',
  Malayalam: 'ml-IN',
  Odia: 'od-IN',
  Punjabi: 'pa-IN',
};

const SARVAM_API_URL = 'https://api.sarvam.ai/text-to-speech';
const SARVAM_MODEL = 'bulbul:v3';
const SARVAM_SPEAKER = 'shubh';
const MAX_CHARS = 2500; // bulbul:v3 limit

// ---------------------------------------------------------------------------
// POST /api/tts
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, language } = body as {
      text?: string;
      language?: string;
    };

    if (!text || !language) {
      return NextResponse.json(
        { error: 'text and language are required' },
        { status: 400 },
      );
    }

    // Validate language (case-insensitive matching)
    let langCode: string | null = null;
    for (const [key, code] of Object.entries(LANG_TO_SARVAM)) {
      if (key.toLowerCase() === language.toLowerCase()) {
        langCode = code;
        break;
      }
    }

    if (!langCode) {
      return NextResponse.json(
        {
          error: `Unsupported language: ${language}. Supported: ${Object.keys(LANG_TO_SARVAM).join(', ')}`,
        },
        { status: 400 },
      );
    }

    const apiKey = process.env.SARVAM_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'SARVAM API key not configured' },
        { status: 500 },
      );
    }

    // Truncate text if too long
    const truncatedText = text.slice(0, MAX_CHARS);

    // Call SARVAM API
    const response = await fetch(SARVAM_API_URL, {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: truncatedText,
        target_language_code: langCode,
        model: SARVAM_MODEL,
        speaker: SARVAM_SPEAKER,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `SARVAM API error: ${errorText}` },
        { status: response.status },
      );
    }

    const data = await response.json();
    const audios: string[] = data.audios ?? [];

    if (audios.length === 0) {
      return NextResponse.json(
        { error: 'SARVAM API returned no audio data' },
        { status: 500 },
      );
    }

    // Join all audio segments (API may split long text)
    const combinedAudio = audios.join('');

    return NextResponse.json({
      audio: combinedAudio,
      format: 'wav',
    });
  } catch (e) {
    console.error('TTS API error:', e);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}

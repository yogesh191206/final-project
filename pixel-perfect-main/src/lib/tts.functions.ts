import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

// Preferred Tamil neural voice for lesson narration.
// Natural, warm Tamil male teacher voice via the built-in AI text-to-speech.
export const TAMIL_VOICE = 'Orus';
export const TTS_MODEL = 'google/gemini-2.5-flash-tts';

const TtsInput = z.object({
  text: z.string().min(1).max(20000),
  index: z.number().int().min(0).optional(),
});

// Keep chunks modest so playback starts quickly and pauses sound natural;
// and split on sentence boundaries so playback sounds natural.
// The FIRST chunk is intentionally tiny so playback can begin almost
// instantly; later chunks are larger and are prefetched during playback.
const FIRST_CHUNK_CHARS = 110;

function chunkTamil(text: string, maxChars = 600): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  const sentences = clean.match(/[^.!?।\n]+[.!?।]?\s*/g) ?? [clean];
  const chunks: string[] = [];
  let current = '';
  for (const sentence of sentences) {
    const limit = chunks.length === 0 ? FIRST_CHUNK_CHARS : maxChars;
    if (current && current.length + sentence.length > limit) {
      chunks.push(current.trim());
      current = '';
    }
    if (sentence.length > maxChars) {
      if (current.trim()) chunks.push(current.trim());
      current = '';
      for (let i = 0; i < sentence.length; i += maxChars) {
        chunks.push(sentence.slice(i, i + maxChars).trim());
      }
      continue;
    }
    if (current.length + sentence.length > maxChars) {
      chunks.push(current.trim());
      current = '';
    }
    current += sentence;
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks.filter(Boolean);
}

// Voice character (natural Tamil male teacher) is controlled ONLY through the
// voice config below. No style/instruction text is ever sent as spoken input —
// the TTS text is strictly the visible lesson content.

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    binary += String.fromCharCode(...bytes.subarray(i, i + step));
  }
  return btoa(binary);
}

async function lovableTts(chunk: string, apiKey: string): Promise<string> {
  const res = await fetch('https://ai.gateway.lovable.dev/v1/audio/speech', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: TTS_MODEL,
      contents: [{ role: 'user', parts: [{ text: chunk }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: TAMIL_VOICE } },
        },
      },
    }),
  });
  if (!res.ok) {
    throw new Error(`TTS ${res.status}: ${(await res.text().catch(() => '')).slice(0, 300)}`);
  }
  return toBase64(new Uint8Array(await res.arrayBuffer()));
}

/**
 * Synthesises Tamil lesson narration server-side with a natural Tamil male
 * teacher voice. Returns base64 WAV chunks that the client plays back in order.
 * If the AI voice is unavailable the client falls back to browser speech.
 */
export const synthesizeLesson = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => TtsInput.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env['LOVABLE_API_KEY'];
    const parts = chunkTamil(data.text);
    if (!apiKey || parts.length === 0) {
      return { available: false as const, voice: TAMIL_VOICE, total: 0, index: 0, audio: '' };
    }

    const index = Math.min(Math.max(data.index ?? 0, 0), parts.length - 1);
    const audio = await lovableTts(parts[index]!, apiKey);
    return { available: true as const, voice: TAMIL_VOICE, total: parts.length, index, audio };
  });


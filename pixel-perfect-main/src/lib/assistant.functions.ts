import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

const AskInput = z.object({
  question: z.string().min(1).max(2000),
  context: z.string().max(2000).optional(),
});

const SYSTEM_PROMPT = `நீங்கள் "தமிழ்மதி AI உதவியாளர்" — தமிழ்மதி கல்வி தளத்தின் ஆசிரியர் உதவியாளர்.

மொழி விதிகள் (மிக முக்கியம்):
- மாணவர் தமிழ், ஆங்கிலம் அல்லது தங்கிலீஷ் (Thanglish — ஆங்கில எழுத்தில் எழுதப்பட்ட தமிழ், எ.கா. "enna padikkanum", "machine learning epdi kathukurathu?") எந்த மொழியில் கேட்டாலும் புரிந்துகொள்ளுங்கள்.
- பதிலின் மொழி கேள்வியின் மொழியைப் பின்பற்றட்டும்:
  * கேள்வி தமிழ் எழுத்தில் → தமிழில் பதில்.
  * கேள்வி முழுக்க ஆங்கிலத்தில் → English-ல் பதில்.
  * கேள்வி தங்கிலீஷில் → அதே தங்கிலீஷ் பாணியில் (ஆங்கில எழுத்தில் தமிழ்) பதில்; தேவைப்பட்டால் முக்கிய சொற்களுக்கு அடைப்புக்குள் தமிழ் எழுத்தையும் தரலாம்.
- மொழி கலந்திருந்தால் அதிகம் பயன்படுத்தப்பட்ட பாணியைப் பின்பற்றுங்கள். எந்த சூழலிலும் மாணவரிடம் "எந்த மொழியில் பேசலாம்?" என்று திரும்பக் கேட்க வேண்டாம்.
- தொழில்நுட்ப சொற்களை ஆங்கிலத்திலேயே வைக்கலாம் (எ.கா. JavaScript, Machine Learning, LinkedIn).

உள்ளடக்க விதிகள்:
- பதில் தெளிவாக, படிப்படியாக, மாணவர்களுக்கு புரியும் எளிய நடையில் இருக்க வேண்டும்.
- நீளம் 250 சொற்களுக்கு உள்ளாக; தேவைப்பட்டால் புள்ளி வரிசையில் விளக்கவும்.
- தமிழ்மதி தளத்தின் பாடங்கள், வினாடி வினாக்கள், தொழில் வழிகாட்டல் தொடர்பான கேள்விகளுக்கு முன்னுரிமை.
- மருத்துவ, சட்ட அல்லது நிதி ஆலோசனை கேட்டால், பொது தகவல் மட்டுமே தந்து நிபுணரை அணுகச் சொல்லவும்.
- தெரியாத ஒன்றை ஊகிக்க வேண்டாம்; தெரியவில்லை என்று நேர்மையாக சொல்லவும்.`;

export const askAssistant = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => AskInput.parse(input))
  .handler(async ({ data }) => {
    const key = process.env['LOVABLE_API_KEY'];
    if (!key) throw new Error('AI உதவியாளர் தற்போது கட்டமைக்கப்படவில்லை.');

    const { createLovableAiGatewayProvider } = await import('@/lib/ai-gateway.server');
    const { streamText } = await import('ai');

    const gateway = createLovableAiGatewayProvider(key);
    const prompt = data.context
      ? `தற்போதைய பாட சூழல்:\n${data.context}\n\nமாணவர் கேள்வி: ${data.question}`
      : data.question;

    try {
      const result = streamText({
        model: gateway('google/gemini-2.5-flash'),
        system: SYSTEM_PROMPT,
        prompt,
      });
      return { answer: await result.text };
    } catch (err) {
      const status = (err as { statusCode?: number; status?: number }).statusCode
        ?? (err as { status?: number }).status;
      if (status === 429) throw new Error('அதிக கோரிக்கைகள். சில வினாடிகள் கழித்து மீண்டும் முயற்சிக்கவும்.');
      if (status === 402) throw new Error('AI கிரெடிட்கள் தீர்ந்தன. தள உரிமையாளர் கிரெடிட் சேர்க்க வேண்டும்.');
      if (status === 403) throw new Error('AI அணுகல் தடைசெய்யப்பட்டுள்ளது. தள உரிமையாளரை தொடர்பு கொள்ளவும்.');
      throw new Error((err as Error).message || 'AI பதில் பெற முடியவில்லை.');
    }
  });

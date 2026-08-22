import type { CourseSeed } from '@/data/lessonTypes';

export const generativeAiSeed: CourseSeed = {
  courseId: 'generative-ai',
  lessons: [
    {
      number: 1,
      title: 'Generative AI அறிமுகம்',
      titleEn: 'Introduction to Generative AI',
      introduction:
        'Generative AI என்பது புதிய content-ஐ தானாக உருவாக்கும் AI தொழில்நுட்பம். Text, image, audio, video, code எல்லாம் உருவாக்க முடியும். இந்த பாடத்தில் Generative AI-ன் அடிப்படையை கற்போம்.',
      objectives: [
        'Generative AI என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Discriminative AI vs Generative AI வேறுபாடு கற்க',
        'Generative AI-ன் பயன்பாடுகளை அறிய',
      ],
      notes:
        'Generative AI என்பது புதிய content (text, image, audio, video, code) தானாக உருவாக்கும் AI தொழில்நுட்பம். சாதாரண AI (Discriminative AI) data-வை analyze செய்து classify செய்யும் — spam detection, face recognition போன்று. Generative AI அடுத்த கட்டம் — புதிய content உருவாக்கும். உதாரணம்: ஒரு வாக்கியம் கொடுத்தால், ஒரு கதை எழுதும்; ஒரு text prompt கொடுத்தால், ஒரு image உருவாக்கும். Generative AI-ன் அடிப்படை Deep Learning, குறிப்பாக Neural Network. முக்கிய architecture: Transformer (text), Diffusion Model (image), GAN (image), VAE. Generative AI model-கள்: ChatGPT (OpenAI), Gemini (Google), Claude (Anthropic) — text. DALL-E, Midjourney, Stable Diffusion — image. Suno, ElevenLabs — audio. Sora (OpenAI) — video. GitHub Copilot — code. Generative AI-ன் training process: மிக அதிக data (internet text, images) கொடுத்து Neural Network train செய்வது. Model data-ல் உள்ள pattern-ஐ கற்றுக்கொண்டு, புதிய content உருவாக்கும். முக்கிய கருத்துகள்: Prompt (நாம் கொடுக்கும் input), Token (text-ன் சிறு அலகு), Training (கற்றல்), Inference (பதில் உருவாக்குதல்). Generative AI-ன் பயன்பாடுகள்: Content writing, Code generation, Image creation, Translation, Summarization, Chatbot, Virtual assistant, Education, Healthcare. Generative AI-ன் சவால்கள்: Hallucination (தவறான தகவல் உருவாக்குதல்), Bias, Privacy, Copyright, Misinformation (deepfake).',
      explanation: [
        'Generative AI = புதிய content தானாக உருவாக்கும் AI.',
        'Discriminative AI — classify செய்யும் (spam/ham). Generative AI — புதிய content உருவாக்கும்.',
        'Architecture: Transformer (text), Diffusion (image), GAN (image).',
        'Model-கள்: ChatGPT, Gemini, Claude (text) — DALL-E, Midjourney (image).',
        'Training: அதிக data கொடுத்து pattern கற்பது. Inference: பதில் உருவாக்குதல்.',
        'பயன்பாடு: Content writing, Code, Image, Translation, Chatbot.',
      ],
      examples: [
        { title: 'Text Generation — ChatGPT', content: 'ChatGPT-க்கு "ஒரு மழையின் சிறு கவிதை எழுது" என prompt கொடுத்தால், அது புதிய கவிதையை உருவாக்கும். இது Generative AI-ன் எளிய உதாரணம்.' },
        { title: 'Image Generation — DALL-E', content: 'DALL-E-க்கு "a cat wearing a space suit on mars" என text prompt கொடுத்தால், அது புதிய image உருவாக்கும். இது இல்லாத image-ஐ புதிதாக உருவாக்குகிறது.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Generative AI: OpenAI API மூலம் text generation
from openai import OpenAI

client = OpenAI(api_key="your-api-key")

# Prompt கொடுத்து text generate
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "Write a short poem about rain in English."}
    ]
)

print(response.choices[0].message.content)`,
          output: 'Soft whispers fall from skies of grey,\nGentle drops that wash the day.\nNature drinks with open arms,\nRain brings life in quiet charms.',
        },
      ],
      practice: [
        'Discriminative AI vs Generative AI வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'Generative AI-ன் 5 பயன்பாடுகளை பட்டியலிடவும்.',
        'Text, Image, Audio, Video generation-க்கு ஒரு model தலா எழுதவும்.',
      ],
      assignment: 'Generative AI எப்படி நம் தினசரி வாழ்வில் பயன்படுகிறது என 3 உதாரணங்களுடன் விளக்கவும்.',
      interviewQuestions: [
        'Generative AI என்றால் என்ன? Discriminative AI-லிருந்து எவ்வாறு வேறுபடுகிறது?',
        'Generative AI-ன் முக்கிய architecture-கள் யாவை?',
        'Generative AI-ன் சவால்கள் யாவை (Hallucination, Bias)?',
      ],
      faqs: [
        { q: 'Generative AI மற்றும் AI ஒன்றா?', a: 'Generative AI என்பது AI-ன் ஒரு பகுதி. சாதாரண AI classify, predict செய்யும். Generative AI புதிய content உருவாக்கும்.' },
        { q: 'Generative AI தவறான தகவல் தருமா?', a: 'ஆம். இது Hallucination எனப்படும். Model தவறான தகவலை நம்பத்தக்கதாக உருவாக்கும். அதனால் output-ஐ verify செய்வது அவசியம்.' },
        { q: 'Generative AI-க்கு என்ன data தேவை?', a: 'மிக அதிக data — internet text, books, images, code. இந்த data-வில் உள்ள pattern-ஐ கற்றுக்கொண்டு புதிய content உருவாக்கும்.' },
      ],
      summary:
        'Generative AI என்பது புதிய content (text, image, audio, video, code) தானாக உருவாக்கும் AI தொழில்நுட்பம். Discriminative AI classify செய்யும், Generative AI புதிய content உருவாக்கும். முக்கிய architecture: Transformer, Diffusion, GAN. Model-கள்: ChatGPT, Gemini, DALL-E, Midjourney. சவால்கள்: Hallucination, Bias, Privacy, Copyright.',
      keyPoints: [
        'Generative AI = புதிய content தானாக உருவாக்கும் AI',
        'Transformer (text), Diffusion (image), GAN (image) — முக்கிய architecture',
        'ChatGPT, Gemini, Claude (text) — DALL-E, Midjourney (image)',
        'Discriminative AI classify செய்யும், Generative AI புதிய content உருவாக்கும்',
        'சவால்கள்: Hallucination, Bias, Privacy, Copyright',
      ],
    },
    {
      number: 2,
      title: 'LLM அடிப்படைகள்',
      titleEn: 'LLM Fundamentals',
      introduction:
        'Large Language Model (LLM) என்பது பெரிய அளவிலான text data-வில் train செய்யப்பட்ட AI model. இது மனித மொழியை புரிந்து புதிய text உருவாக்கும். இந்த பாடத்தில் LLM-ன் training, tokens, context window கற்போம்.',
      objectives: [
        'LLM என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Token, Context Window, Training process-ஐ கற்க',
        'Transformer architecture-ன் அடிப்படை அறிய',
      ],
      notes:
        'Large Language Model (LLM) என்பது மிக பெரிய அளவிலான text data-வில் (internet, books, articles) train செய்யப்பட்ட AI model. இது மனித மொழியை புரிந்து, புதிய text உருவாக்கும். "Large" என்பது இரண்டு விஷயத்தை குறிக்கிறது: 1) பெரிய training data (trillions of words), 2) பெரிய parameter (billions). Parameter என்பது model-ன் "memory" — கற்றுக்கொண்ட pattern-ன் அளவு. GPT-4 இல் சுமார் 1.8 trillion parameter உள்ளதாக கூறப்படுகிறது. Token: LLM text-ஐ Token என்ற சிறு அலகுகளாக பிரிக்கிறது. ஒரு Token ஒரு word அல்லது word-ன் ஒரு பகுதி. உதாரணம்: "hamburger" → ["ham", "bur", "ger"] 3 Token. சராசரியாக 1 word ≈ 1.3 Token. "I love AI" → 3 Token. Tamil text-ல் ஒரு எழுத்து சில Token ஆகலாம். Tokenization model-ஐ பொறுத்து மாறும். Context Window: LLM ஒரு முறை பார்க்கக்கூடிய அதிகபட்ச Token எண்ணிக்கை. GPT-4o context window 128K Token (சுமார் 100,000 word). Gemini 1.5 Pro — 2 Million Token. சிறிய context window-ல் நீண்ட document கொடுத்தால், முன்னைய தகவல் மறக்கப்படும். Training process: LLM இரண்டு நிலையில் train செய்யப்படுகிறது. 1) Pre-training: மிக அதிக text data கொடுத்து "next word prediction" கற்பது. உதாரணம்: "The sky is ___" → "blue". இது internet-ல் உள்ள அனைத்து text-ஐ கற்கிறது. 2) Fine-tuning / RLHF: குறிப்பிட்ட task-க்கு (chat, code, instruction) model-ஐ மேம்படுத்துதல். RLHF (Reinforcement Learning from Human Feedback) மூலம் மனித feedback வைத்து model-ஐ சீர்படுத்துகிறார்கள். Transformer architecture: LLM-ன் அடிப்படை Transformer. 2017-ல் Google "Attention is All You Need" paper-ல் அறிமுகம் செய்தது. Self-Attention mechanism மூலம் ஒவ்வொரு word-உம் மற்ற word-களுடன் எப்படி தொடர்புபடுகிறது என கற்கிறது. இது parallel processing-ஐ சாத்தியமாக்குகிறது. GPU: LLM training-க்கு ஆயிரக்கணக்கான GPU தேவை. ஒரு LLM train செய்ய மில்லியன் டாலர் செலவு, வாரங்கள் நேரம் தேவை. OpenAI, Google, Anthropic போன்ற நிறுவனங்கள் பெரிய GPU cluster வைத்துிருக்கின்றன.',
      explanation: [
        'LLM = பெரிய text data-வில் train செய்யப்பட்ட language model.',
        'Parameter = model-ன் memory (billions). GPT-4 ≈ 1.8 trillion parameter.',
        'Token = text-ன் சிறு அலகு. 1 word ≈ 1.3 Token.',
        'Context Window = ஒரு முறை பார்க்கக்கூடிய அதிகபட்ச Token. GPT-4o = 128K, Gemini 1.5 = 2M.',
        'Training: Pre-training (next word prediction) → Fine-tuning/RLHF (chat).',
        'Transformer = Self-Attention மூலம் word-களின் தொடர்பு கற்பது.',
      ],
      examples: [
        { title: 'Token உதாரணம்', content: '"I love Artificial Intelligence" என்ற sentence LLM-ல் Token-ஆக பிரிக்கப்படும்: ["I", " love", " Artificial", " Intelligence"]. ஒவ்வொரு Token-க்கும் ஒரு ID கொடுக்கப்படுகிறது. Model Token ID-ஐ வைத்து கணிக்கிறது.' },
        { title: 'Next Word Prediction', content: 'LLM "The cat sat on the ___" என்ற input கொடுத்தால், training-ல் கற்ற pattern-ஐ வைத்து "mat" என predict செய்யும். ஒவ்வொரு word-உம் ஒரு முறை predict செய்து புதிய text உருவாக்குகிறது.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Token counting: tiktoken library (OpenAI)
import tiktoken

# GPT-4o இன் tokenizer
enc = tiktoken.encoding_for_model("gpt-4o")

text = "I love Artificial Intelligence"
tokens = enc.encode(text)

print(f"Text: {text}")
print(f"Tokens: {tokens}")
print(f"Token count: {len(tokens)}")
print(f"Decoded: {[enc.decode([t]) for t in tokens]}")`,
          output: 'Text: I love Artificial Intelligence\nTokens: [40, 3019, 37733, 30175]\nToken count: 4\nDecoded: ["I", " love", " Artificial", " Intelligence"]',
        },
      ],
      practice: [
        'LLM-ன் Pre-training மற்றும் Fine-tuning வேறுபாடு எழுதவும்.',
        'Token மற்றும் Context Window என்னென்ன என விளக்கவும்.',
        'GPT-4o, Gemini 1.5 Pro context window அளவு ஒப்பிடவும்.',
      ],
      assignment: 'Transformer architecture-ன் Self-Attention mechanism எப்படி வேலை செய்கிறது என எளிய உதாரணத்துடன் விளக்கவும்.',
      interviewQuestions: [
        'LLM என்றால் என்ன? அது எப்படி train செய்யப்படுகிறது?',
        'Token மற்றும் Context Window என்றால் என்ன?',
        'Transformer architecture-ல் Self-Attention எப்படி வேலை செய்கிறது?',
      ],
      faqs: [
        { q: 'LLM-ல் parameter ஏன் அதிகம்?', a: 'அதிக parameter = அதிக memory = சிக்கலான pattern கற்க முடியும். ஆனால் அதிக GPU, நேரம், செலவு தேவை.' },
        { q: 'Token மற்றும் word ஒன்றா?', a: 'இல்லை. ஒரு word ஒன்று அல்லது அதற்கு மேற்பட்ட Token ஆக இருக்கலாம். "hamburger" 3 Token. சராசரியாக 1 word ≈ 1.3 Token.' },
        { q: 'Context Window ஏன் முக்கியம்?', a: 'LLM context window-க்குள் உள்ள தகவலை மட்டும் பார்க்கும். நீண்ட document கொடுத்தால், அதிக context window உள்ள model தேவை.' },
      ],
      summary:
        'Large Language Model (LLM) என்பது பெரிய text data-வில் train செய்யப்பட்ட AI model. முக்கிய கருத்துகள்: Token (text அலகு), Parameter (memory), Context Window (பார்க்கும் அளவு). Training: Pre-training (next word prediction) + Fine-tuning/RLHF. Transformer architecture-ல் Self-Attention மூலம் word-களின் தொடர்பு கற்கப்படுகிறது.',
      keyPoints: [
        'LLM = பெரிய text data + billions parameter',
        'Token = text-ன் சிறு அலகு, 1 word ≈ 1.3 Token',
        'Context Window = ஒரு முறை பார்க்கும் Token அளவு',
        'Pre-training (next word) → Fine-tuning/RLHF (chat)',
        'Transformer = Self-Attention mechanism, parallel processing',
      ],
    },
    {
      number: 3,
      title: 'ChatGPT',
      titleEn: 'OpenAI ChatGPT',
      introduction:
        'ChatGPT என்பது OpenAI நிறுவனம் உருவாக்கிய பிரபலமான Generative AI chatbot. GPT-3.5, GPT-4, GPT-4o model-களை பயன்படுத்துகிறது. இந்த பாடத்தில் ChatGPT-ன் வரலாறு, model-கள், பயன்பாடுகள் கற்போம்.',
      objectives: [
        'ChatGPT மற்றும் OpenAI-ன் வரலாறு அறிய',
        'GPT-3.5, GPT-4, GPT-4o model-களின் வேறுபாடு கற்க',
        'ChatGPT API-ஐ பயன்படுத்தி application உருவாக்க',
      ],
      notes:
        'ChatGPT என்பது OpenAI நிறுவனம் உருவாக்கிய Generative AI chatbot. 2015-ல் Sam Altman, Elon Musk மற்றும் பலர் சேர்ந்து OpenAI-ஐ தொடங்கினர். ChatGPT நவம்பர் 2022-ல் launch செய்யப்பட்டது. 5 நாளில் 1 மில்லியன் user சேர்ந்தது — internet history-ல் வேகமான growth. GPT model பரிணாமம்: GPT-1 (2018) — 117M parameter. GPT-2 (2019) — 1.5B parameter. GPT-3 (2020) — 175B parameter. GPT-3.5 (2022) — ChatGPT-ன் முதல் model. GPT-4 (2023) — multimodal, சிறந்த reasoning. GPT-4o (2024) — "o" = omni, text + image + audio ஒரே நேரத்தில். GPT-4o mini — சிறிய, விரைவு, குறைந்த விலை. ChatGPT version-கள்: Free — GPT-4o mini. Plus ($20/month) — GPT-4o, GPT-4. Team, Enterprise — நிறுவனத்திற்கு. ChatGPT-ன் training: 1) Pre-training — internet text, books, code-ல் next word prediction கற்றது. 2) Supervised Fine-Tuning (SFT) — human-written conversation கொடுத்து chat கற்றது. 3) RLHF — human feedback மூலம் helpful, safe response உருவாக்க கற்றது. ChatGPT features: Chat (conversation), Code generation, Translation, Summarization, Image analysis (GPT-4o), Voice chat, Custom GPT, Data analysis. ChatGPT API: OpenAI API மூலம் developer-கள் ChatGPT-ஐ தங்கள் app-ல் integrate செய்யலாம். endpoint: chat.completions.create. Model: gpt-4o, gpt-4o-mini. Pricing: Token-க்கு கட்டணம் (input/output Token separate). ChatGPT-ன் பயன்பாடுகள்: Content writing, Code assistant, Language tutor, Research helper, Customer support, Education. ChatGPT-ன் limitations: Hallucination (தவறான தகவல்), புதிய தகவல் இல்லை (training cutoff date), math-ல் சில நேரம் தவறு, Tamil போன்ற மொழிகளில் ஆங்கிலத்தை விட குறைவு.',
      explanation: [
        'ChatGPT = OpenAI-ன் Generative AI chatbot (2022 launch).',
        'GPT பரிணாமம்: GPT-1 → GPT-2 → GPT-3 → GPT-3.5 → GPT-4 → GPT-4o.',
        'GPT-4o = omni, text + image + audio ஒரே நேரத்தில் process.',
        'Training: Pre-training → SFT → RLHF (human feedback).',
        'API: chat.completions.create, model: gpt-4o / gpt-4o-mini.',
        'Limitations: Hallucination, training cutoff, math தவறு, Tamil குறைவு.',
      ],
      examples: [
        { title: 'ChatGPT Code Generation', content: 'ChatGPT-க்கு "Python-ல் ஒரு calculator எழுது" என கேட்டால், முழு Python code உருவாக்கி விளக்கமும் தரும். இது developer-களுக்கு பெரிய உதவி.' },
        { title: 'ChatGPT Translation', content: 'ChatGPT-க்கு "இந்த Tamil text-ஐ ஆங்கிலத்தில் மொழிபெயர்" என கேட்டால், நல்ல மொழிபெயர்ப்பு தரும். Translation, summarization, grammar fix எல்லாம் செய்யும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# ChatGPT API: Conversation chatbot
from openai import OpenAI

client = OpenAI(api_key="your-api-key")

# Multi-turn conversation
messages = [
    {"role": "system", "content": "You are a helpful coding tutor."},
    {"role": "user", "content": "Python-ல் list மற்றும் tuple வேறுபாடு என்ன?"},
]

response = client.chat.completions.create(
    model="gpt-4o",
    messages=messages,
    temperature=0.7,
)

print(response.choices[0].message.content)
print(f"\\nTokens used: {response.usage.total_tokens}")`,
          output: 'List மற்றும் Tuple இரண்டும் Python-ல் data structure.\n\nList:\n- Mutable (மாற்றக்கூடிய)\n- Square bracket: [1, 2, 3]\n- my_list.append(4)\n\nTuple:\n- Immutable (மாற்ற முடியாத)\n- Round bracket: (1, 2, 3)\n- வேகமான, safe data\n\nTokens used: 156',
        },
      ],
      practice: [
        'GPT-3.5, GPT-4, GPT-4o வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'ChatGPT API-ஐ பயன்படுத்தி ஒரு எளிய chatbot code எழுதவும்.',
        'ChatGPT-ன் RLHF training process-ஐ விளக்கவும்.',
      ],
      assignment: 'ChatGPT API-ஐ பயன்படுத்தி ஒரு Tamil-English translator application உருவாக்க Python code எழுதவும்.',
      interviewQuestions: [
        'ChatGPT எப்படி train செய்யப்படுகிறது? RLHF என்றால் என்ன?',
        'GPT-4 மற்றும் GPT-4o வேறுபாடு என்ன?',
        'ChatGPT-ன் Hallucination problem என்ன? எப்படி தீர்க்க முடியும்?',
      ],
      faqs: [
        { q: 'ChatGPT free ஆ?', a: 'Free version GPT-4o mini தருகிறது. Plus ($20/month) — GPT-4o, image, voice, data analysis. API — Token-க்கு கட்டணம்.' },
        { q: 'ChatGPT தவறான தகவல் தருமா?', a: 'ஆம், Hallucination எனப்படும். நம்பத்தக்கதாக தவறான தகவல் உருவாக்கும். முக்கிய தகவலை verify செய்வது அவசியம்.' },
        { q: 'ChatGPT API pricing எப்படி?', a: 'Token-க்கு கட்டணம். Input Token, Output Token separate. GPT-4o-mini மலிவு, GPT-4o விலை அதிகம். பயன்பாட்டை பொறுத்து மாத கட்டணம்.' },
      ],
      summary:
        'ChatGPT என்பது OpenAI-ன் Generative AI chatbot (2022). GPT model பரிணாமம்: GPT-1 → GPT-3.5 → GPT-4 → GPT-4o (omni — text+image+audio). Training: Pre-training + SFT + RLHF. API மூலம் app-ல் integrate செய்யலாம். Limitations: Hallucination, training cutoff, Tamil குறைவு.',
      keyPoints: [
        'ChatGPT = OpenAI chatbot, 2022 launch, 5 நாளில் 1M user',
        'GPT-3.5 → GPT-4 → GPT-4o (omni: text+image+audio)',
        'Training: Pre-training + SFT + RLHF (human feedback)',
        'API: chat.completions.create, gpt-4o / gpt-4o-mini',
        'Limitations: Hallucination, cutoff date, math தவறு',
      ],
    },
    {
      number: 4,
      title: 'Gemini & Claude',
      titleEn: 'Google Gemini & Anthropic Claude',
      introduction:
        'Google Gemini மற்றும் Anthropic Claude என்பன ChatGPT-க்கு மாற்றான முக்கிய LLM-கள். Gemini பெரிய context window கொண்டது, Claude பாதுகாப்பில் சிறந்தது. இந்த பாடத்தில் இரண்டையும் கற்போம்.',
      objectives: [
        'Google Gemini-ன் features மற்றும் model-கள் கற்க',
        'Anthropic Claude-ன் features மற்றும் Constitutional AI அறிய',
        'ChatGPT, Gemini, Claude ஒப்பீடு செய்ய',
      ],
      notes:
        'Google Gemini என்பது Google DeepMind உருவாக்கிய LLM. முன்பு Bard, PaLM என அழைக்கப்பட்டது, 2023-ல் Gemini ஆக rename செய்யப்பட்டது. Gemini model-கள்: Gemini 1.5 Flash — வேகமான, மலிவு. Gemini 1.5 Pro — சிறந்த reasoning, 2 Million Token context window (மிக பெரியது — ஒரு நூல் முழுவதும் ஒரு முறை பார்க்கலாம்). Gemini 2.0 Flash — அடுத்த தலைமுறை, multimodal. Gemini-ன் சிறப்பு: Google ecosystem (Search, YouTube, Gmail, Docs) உடன் integrate. Multimodal — text, image, audio, video ஒரே நேரத்தில். Gemini API: Google AI Studio, Vertex AI மூலம் access. Anthropic Claude என்பது Anthropic நிறுவனம் உருவாக்கிய LLM. Anthropic-ஐ 2021-ல் OpenAI-லிருந்து விலகிய Dario Amodei, Daniela Amodei தொடங்கினர். Claude-ன் சிறப்பு: Constitutional AI — ஒரு set of rules (constitution) மூலம் model-ஐ safe, helpful, honest ஆக வைத்திருக்கும். RLHF-க்கு பதில் RLAIF (AI Feedback) பயன்படுத்துகிறது — AI தன்னை தானே feedback தரும். Claude model-கள்: Claude 3 Haiku — வேகமான, மலிவு. Claude 3 Sonnet — balanced. Claude 3 Opus — சிறந்த reasoning. Claude 3.5 Sonnet — Opus-ஐ விட சிறந்த, வேகமான. Claude 3.5 Sonnet குறிப்பாக code generation, analysis-ல் சிறந்து விளங்குகிறது. Claude-ன் features: 200K Token context window, Artifacts (code, document live preview), Computer use (screen பார்த்து செயல்). Claude API: anthropic API, AWS Bedrock, Google Vertex AI மூலம் access. ஒப்பீடு: Context Window — Gemini 1.5 Pro (2M) > Claude (200K) > GPT-4o (128K). Reasoning — Claude 3.5 Sonnet, GPT-4o, Gemini 1.5 Pro ஒரே நிலை. Code — Claude 3.5 Sonnet சிறந்தது. Multimodal — Gemini, GPT-4o சிறந்தது. Safety — Claude Constitutional AI மூலம் சிறந்தது. Price — Gemini, Claude, GPT-4o அனைத்தும் competitive. தேர்வு: Code → Claude 3.5 Sonnet. நீண்ட document → Gemini 1.5 Pro. General chat → GPT-4o. Safety → Claude.',
      explanation: [
        'Gemini = Google DeepMind LLM, 2M Token context window, Google ecosystem.',
        'Gemini model: Flash (வேகம்), Pro (reasoning), 2.0 Flash (multimodal).',
        'Claude = Anthropic LLM, Constitutional AI (safe, honest, helpful).',
        'Claude model: Haiku (வேகம்), Sonnet (balanced), Opus (reasoning), 3.5 Sonnet (code).',
        'Context Window: Gemini (2M) > Claude (200K) > GPT-4o (128K).',
        'தேர்வு: Code → Claude, நீண்ட document → Gemini, Safety → Claude.',
      ],
      examples: [
        { title: 'Gemini — நீண்ட Document Analysis', content: 'Gemini 1.5 Pro-க்கு 2M Token context window உள்ளது. ஒரு 500 பக்க நூல் முழுவதும் கொடுத்து "இந்த நூலின் summary தரு" என கேட்டால், முழு நூலையும் பார்த்து summary தரும். GPT-4o, Claude-ல் இது கடினம்.' },
        { title: 'Claude — Code Generation', content: 'Claude 3.5 Sonnet-க்கு "ஒரு React todo app எழுது" என கேட்டால், முழு code உருவாக்கி Artifacts-ல் live preview-உம் தரும். Code generation-ல் Claude சிறந்து விளங்குகிறது.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Gemini API: Google Generative AI
import google.generativeai as genai

genai.configure(api_key="your-api-key")

# Gemini 1.5 Flash model
model = genai.GenerativeModel("gemini-1.5-flash")

# Text generation
response = model.generate_content(
    "Python-ல் recursion என்றால் என்ன? உதாரணம் தா."
)

print(response.text)

# --- Claude API (Anthropic) ---
# import anthropic
# client = anthropic.Anthropic(api_key="your-api-key")
# response = client.messages.create(
#     model="claude-3-5-sonnet-20241022",
#     max_tokens=1024,
#     messages=[{"role": "user", "content": "Explain recursion in Python."}]
# )
# print(response.content[0].text)`,
          output: 'Recursion என்பது ஒரு function தன்னை தானே மீண்டும் அழைக்கும் technique.\n\nஉதாரணம் — Factorial:\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nfactorial(5) → 5 * 4 * 3 * 2 * 1 = 120',
        },
      ],
      practice: [
        'ChatGPT, Gemini, Claude-ன் context window அளவு ஒப்பிடவும்.',
        'Constitutional AI எப்படி Claude-ஐ safe ஆக வைக்கிறது என விளக்கவும்.',
        'Gemini API அல்லது Claude API-ஐ பயன்படுத்தி எளிய code எழுதவும்.',
      ],
      assignment: 'ChatGPT, Gemini, Claude மூன்றையும் ஒரே prompt-க்கு வைத்து ஒப்பிட்டு, எது சிறந்தது என அறிக்கை எழுதவும்.',
      interviewQuestions: [
        'Gemini-ன் சிறப்பு என்ன? ChatGPT-லிருந்து எவ்வாறு வேறுபடுகிறது?',
        'Constitutional AI என்றால் என்ன? Claude எப்படி safe ஆக இருக்கிறது?',
        'Context Window ஏன் முக்கியம்? Gemini 2M Token-ன் நன்மை என்ன?',
      ],
      faqs: [
        { q: 'Gemini, Claude, ChatGPT எது சிறந்தது?', a: 'பயன்பாட்டை பொறுத்து. Code → Claude 3.5 Sonnet. நீண்ட document → Gemini 1.5 Pro. General chat → GPT-4o. ஒன்றை மட்டும் சிறந்தது என கூற முடியாது.' },
        { q: 'Claude-ன் Artifacts என்ன?', a: 'Claude உருவாக்கும் code, document, website-ஐ live preview-ல் காட்டும் feature. உடனே விளைவை பார்க்கலாம்.' },
        { q: 'Gemini Google-உடன் எப்படி integrate ஆகிறது?', a: 'Google Search, YouTube, Gmail, Docs, Drive-உடன் Gemini integrate ஆகிறது. Google ecosystem முழுவதும் Gemini பயன்பாடு.' },
      ],
      summary:
        'Google Gemini — 2M Token context window, Google ecosystem, multimodal. Anthropic Claude — Constitutional AI மூலம் safe, Claude 3.5 Sonnet code generation-ல் சிறந்தது. ஒப்பீடு: Context Window — Gemini > Claude > GPT-4o. Code → Claude, நீண்ட document → Gemini, General → GPT-4o. ஒவ்வொன்றும் ஒவ்வொரு பலம்.',
      keyPoints: [
        'Gemini = Google DeepMind, 2M Token context window, multimodal',
        'Gemini model: Flash (வேகம்), Pro (reasoning), Google ecosystem',
        'Claude = Anthropic, Constitutional AI, safe & honest',
        'Claude 3.5 Sonnet = code generation, analysis-ல் சிறந்தது',
        'Context: Gemini (2M) > Claude (200K) > GPT-4o (128K)',
      ],
    },
    {
      number: 5,
      title: 'Image Generation',
      titleEn: 'Image Generation — DALL-E, Midjourney, Stable Diffusion',
      introduction:
        'Image Generation என்பது Generative AI-ன் முக்கிய பயன்பாடு. Text prompt கொடுத்தால், AI புதிய image உருவாக்கும். DALL-E, Midjourney, Stable Diffusion முக்கிய tool-கள். இந்த பாடத்தில் இவற்றை கற்போம்.',
      objectives: [
        'Image Generation-ன் அடிப்படை — Diffusion Model புரிந்துகொள்ள',
        'DALL-E, Midjourney, Stable Diffusion கற்க',
        'Text-to-Image prompt engineering கற்க',
      ],
      notes:
        'Image Generation என்பது text prompt கொடுத்து AI புதிய image உருவாக்கும் தொழில்நுட்பம். இது Generative AI-ன் மிக பிரபலமான பயன்பாடு. அடிப்படை technology: Diffusion Model. Diffusion Model எப்படி வேலை செய்கிறது: 1) Forward process — ஒரு clear image-ஐ step-by-step noise (random pixel) சேர்த்து blur செய்கிறது. கடைசில் pure noise ஆகிறது. 2) Reverse process — Neural Network (U-Net) மூலம் noise-லிருந்து step-by-step image-ஐ மீண்டும் உருவாக்குகிறது. Training-ல் model noise-ஐ remove செய்ய கற்கிறது. Inference-ல் random noise-லிருந்து text prompt-க்கு ஏற்ற image உருவாக்குகிறது. முக்கிய Image Generation tool-கள்: DALL-E 3 (OpenAI) — ChatGPT உடன் integrate, எளிய prompt-ஐ புரிந்து துல்லியமான image உருவாக்கும். text rendering சிறந்தது. Midjourney (Midjourney Inc) — கலை, அழகியல் image-ல் சிறந்தது. Discord மூலம் access. Stable Diffusion (Stability AI) — open source, இலவச, local-ல் run செய்யலாம். Developer customizable. Flux (Black Forest Labs) — புதிய, high quality open source model. Image Generation-ல் முக்கிய கருத்துகள்: Text-to-Image (text → image), Image-to-Image (image + text → new image), Inpainting (image-ன் ஒரு பகுதி மாற்றம்), Outpainting (image-ஐ விரிவாக்கம்), Style Transfer (ஒரு style-ஐ apply). Prompt engineering for images: நல்ல image உருவாக்க prompt முக்கியம். Prompt structure: Subject + Style + Lighting + Composition + Quality. உதாரணம்: "a majestic lion, digital art, golden hour lighting, close-up, 4K, highly detailed". Negative prompt — எது வேண்டாம் என குறிப்பிட (blurry, distorted). Parameters: steps (அதிக = துல்லியம், மெதுவு), guidance scale (prompt பின்பற்றும் அளவு), seed (ஒரே image மீண்டும்). Image Generation பயன்பாடுகள்: Marketing, Design, Illustration, Concept art, Gaming, Education, Social media. சவால்கள்: Copyright (training data issue), Deepfake (பொய் image), Bias (ஒரு race, gender மட்டும்), Hands, text rendering (சில நேரம் தவறு).',
      explanation: [
        'Image Generation = text prompt → AI புதிய image உருவாக்கும்.',
        'Diffusion Model: Forward (image → noise) → Reverse (noise → image).',
        'DALL-E 3 (OpenAI) — ChatGPT integrate, எளிய prompt, text rendering.',
        'Midjourney — கலை, அழகியல் image. Discord access.',
        'Stable Diffusion — open source, இலவச, local run, customizable.',
        'Prompt: Subject + Style + Lighting + Composition + Quality.',
      ],
      examples: [
        { title: 'DALL-E — Marketing Image', content: 'ஒரு coffee brand-க்கு ad image தேவை. DALL-E-க்கு "a steaming cup of coffee on a wooden table, morning sunlight, cozy cafe, photorealistic, 4K" என prompt கொடுத்தால், professional ad image உருவாக்கும்.' },
        { title: 'Stable Diffusion — Local Art', content: 'Stable Diffusion-ஐ local computer-ல் install செய்து, இலவசமாக image உருவாக்கலாம். "a Tamil temple at sunset, watercolor style" என prompt கொடுத்தால், கோவில் watercolor painting உருவாக்கும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Image Generation: OpenAI DALL-E 3 API
from openai import OpenAI

client = OpenAI(api_key="your-api-key")

# Text-to-Image
response = client.images.generate(
    model="dall-e-3",
    prompt="a majestic peacock in a Tamil temple garden, "
          "digital art, golden hour, highly detailed, 4K",
    size="1024x1024",
    quality="standard",
    n=1,
)

image_url = response.data[0].url
print(f"Image URL: {image_url}")

# --- Stable Diffusion (local, open source) ---
# from diffusers import StableDiffusionPipeline
# import torch
# pipe = StableDiffusionPipeline.from_pretrained(
#     "runwayml/stable-diffusion-v1-5", torch_dtype=torch.float16
# )
# pipe = pipe.to("cuda")
# image = pipe("a peacock in a temple garden").images[0]
# image.save("peacock.png")`,
          output: 'Image URL: https://oaidalleapiprodscus.blob.core.windows.net/private/.../peacock_temple.png',
        },
      ],
      practice: [
        'DALL-E, Midjourney, Stable Diffusion வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'ஒரு நல்ல image prompt உருவாக்கி (Subject+Style+Lighting) முயற்சிக்கவும்.',
        'Diffusion Model-ன் forward, reverse process-ஐ விளக்கவும்.',
      ],
      assignment: 'Image Generation tool ஒன்றை பயன்படுத்தி 3 வித்தியாசமான image உருவாக்கி, prompt-ஐ பகுப்பாய்வு செய்யவும்.',
      interviewQuestions: [
        'Diffusion Model எப்படி image உருவாக்குகிறது?',
        'DALL-E, Midjourney, Stable Diffusion வேறுபாடு என்ன?',
        'Image Generation-ல் prompt engineering ஏன் முக்கியம்?',
      ],
      faqs: [
        { q: 'Stable Diffusion இலவசமா?', a: 'ஆம். Stable Diffusion open source, இலவச. Local computer-ல் (GPU தேவை) run செய்யலாம். DALL-E, Midjourney கட்டணம்.' },
        { q: 'Image Generation-ல் copyright issue என்ன?', a: 'Model training-ல் internet image பயன்படுத்தப்படுகிறது. அதனால் copyright debate உள்ளது. வணிக பயன்பாட்டில் caution தேவை.' },
        { q: 'AI image-ல் text சரியா வருமா?', a: 'DALL-E 3, Flux-ல் text rendering சிறந்தது. ஆனால் பழைய model-ல் text தவறாக வரும். அதிகமான text கொண்ட image கடினம்.' },
      ],
      summary:
        'Image Generation என்பது text prompt → AI புதிய image உருவாக்கும் தொழில்நுட்பம். அடிப்படை: Diffusion Model (noise → image). DALL-E 3 (OpenAI, ChatGPT), Midjourney (கலை), Stable Diffusion (open source, local). Prompt: Subject + Style + Lighting + Composition + Quality. பயன்பாடு: Marketing, Design, Gaming. சவால்: Copyright, Deepfake, Bias.',
      keyPoints: [
        'Image Generation = text prompt → AI image',
        'Diffusion Model: forward (image→noise), reverse (noise→image)',
        'DALL-E 3 (OpenAI), Midjourney (கலை), Stable Diffusion (open source)',
        'Prompt: Subject + Style + Lighting + Composition + Quality',
        'பயன்பாடு: Marketing, Design, Gaming, Concept art',
      ],
    },
    {
      number: 6,
      title: 'RAG',
      titleEn: 'Retrieval Augmented Generation',
      introduction:
        'RAG (Retrieval Augmented Generation) என்பது LLM-ஐ external data-வுடன் இணைக்கும் technique. LLM-ன் Hallucination-ஐ குறைத்து, துல்லியமான பதில் தரும். இந்த பாடத்தில் RAG-ஐ கற்போம்.',
      objectives: [
        'RAG என்றால் என்ன, ஏன் தேவை என்பதை புரிந்துகொள்ள',
        'Vector Database, Embedding, Similarity Search கற்க',
        'RAG pipeline ஒரு application-ஐ உருவாக்க',
      ],
      notes:
        'RAG (Retrieval Augmented Generation) என்பது LLM-ஐ external knowledge (documents, database) உடன் இணைக்கும் technique. சாதாரண LLM training data-வில் மட்டும் பதில் தரும். புதிய, private data (நிறுவன document, recent news) தெரியாது. மேலும் Hallucination (தவறான பதில்) ஏற்படும். RAG இந்த பிரச்சினையை தீர்க்கிறது — முதலில் relevant document-ஐ retrieve செய்து, அதை LLM-க்கு context ஆக கொடுத்து பதில் உருவாக்குகிறது. RAG workflow: 1) Document Collection — PDF, text, web page, database போன்ற data collect. 2) Chunking — பெரிய document-ஐ சிறு பகுதி (chunk) ஆக பிரிக்கிறது. உதாரணம்: 1000 Token chunk. 3) Embedding — ஒவ்வொரு chunk-ஐ Embedding model மூலம் Vector (number array) ஆக மாற்றுகிறது. Embedding — text-ன் meaning-ஐ Vector-ல் capture செய்கிறது. ஒரே meaning chunk-ன் Vector நெருக்கமாக இருக்கும். 4) Vector Database store — அனைத்து chunk Vector-ஐ Vector Database-ல் store செய்கிறது. Vector Database: Pinecone, Weaviate, Chroma, Qdrant, FAISS, pgvector (PostgreSQL). 5) User Query — user ஒரு கேள்வி கேட்கிறார். 6) Query Embedding — user query-ஐ Vector ஆக மாற்றுகிறது. 7) Similarity Search — query Vector-க்கு மிக நெருக்கமான chunk Vector-ஐ Vector Database-ல் தேடுகிறது. Similarity metric: Cosine Similarity, Euclidean Distance. Top-K (உதாரணம்: top 5) relevant chunk எடுக்கப்படுகிறது. 8) Augmented Prompt — retrieve செய்த chunk + user query-ஐ ஒன்றாக கொடுத்து LLM-க்கு prompt அனுப்புகிறது. 9) Generation — LLM context + query-ஐ வைத்து துல்லியமான பதில் உருவாக்குகிறது. RAG-ன் நன்மை: Hallucination குறைவு, புதிய data access, private data access, source citation (எந்த document-லிருந்து பதில் என காட்ட முடியும்), cost-effective (Fine-tuning-ஐ விட மலிவு). RAG vs Fine-tuning: Fine-tuning — model-ஐ மறு train. நேரம், செலவு அதிகம். RAG — external data retrieve. வேகம், மலிவு, data update easy. பெரும்பாலான case-ல் RAG சிறந்தது. RAG framework: LangChain, LlamaIndex, Haystack. RAG பயன்பாடுகள்: Document Q&A chatbot, Customer support, Knowledge base search, Legal/medical assistant, Enterprise search.',
      explanation: [
        'RAG = LLM + external data retrieve → துல்லியமான பதில்.',
        'Workflow: Document → Chunk → Embedding → Vector DB store.',
        'Query: User query → Embedding → Similarity Search → Top-K chunk.',
        'Augmented Prompt: retrieved chunk + query → LLM → answer.',
        'Vector Database: Pinecone, Chroma, Weaviate, pgvector.',
        'RAG > Fine-tuning: மலிவு, வேகம், data update easy.',
      ],
      examples: [
        { title: 'RAG — Company HR Chatbot', content: 'ஒரு நிறுவனத்தின் HR policy document (leave rules, salary, benefits) Vector Database-ல் store செய்யப்படுகிறது. employee "எனக்கு எவ்வளவு casual leave?" என கேட்டால், RAG relevant policy chunk-ஐ retrieve செய்து, LLM துல்லியமான பதில் தரும்.' },
        { title: 'RAG — Medical Assistant', content: 'மருத்துவ நூல், research paper Vector Database-ல் store. doctor "diabetes type-2 சிகிச்சை என்ன?" என கேட்டால், RAG relevant medical document-ஐ retrieve செய்து, source உடன் பதில் தரும். Hallucination குறைவு.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# RAG pipeline: LangChain + Chroma + OpenAI
from langchain_community.document_loaders import TextDocumentLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import Chroma
from langchain.chains import RetrievalQA

# 1. Document load
loader = TextDocumentLoader("company_policy.txt")
docs = loader.load()

# 2. Chunking
splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
chunks = splitter.split_documents(docs)

# 3. Embedding + Vector DB store
embeddings = OpenAIEmbeddings()
vector_db = Chroma.from_documents(chunks, embeddings)

# 4. Retrieval + Generation
llm = ChatOpenAI(model="gpt-4o", temperature=0)
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=vector_db.as_retriever(search_kwargs={"k": 3}),
    return_source_documents=True,
)

# 5. Query
result = qa_chain.invoke({"query": "Casual leave எவ்வளவு நாள்?"})
print("Answer:", result["result"])
print("Source:", result["source_documents"][0].page_content[:100])`,
          output: 'Answer: Company policy படி, ஒரு employee-க்கு ஆண்டுக்கு 12 நாள் casual leave உள்ளது.\nSource: Leave Policy: All employees are entitled to 12 casual leaves per year...',
        },
      ],
      practice: [
        'RAG workflow-ன் 9 படிகளை வரிசைப்படுத்தவும்.',
        'RAG vs Fine-tuning வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'Vector Database 3 பெயர் தரவும் (Pinecone, Chroma, ...).',
      ],
      assignment: 'RAG-ஐ பயன்படுத்தி ஒரு document Q&A chatbot உருவாக்க LangChain code எழுதவும்.',
      interviewQuestions: [
        'RAG என்றால் என்ன? ஏன் தேவை?',
        'Embedding மற்றும் Vector Database என்றால் என்ன?',
        'RAG vs Fine-tuning — எது சிறந்தது? ஏன்?',
      ],
      faqs: [
        { q: 'RAG Hallucination-ஐ எப்படி குறைக்கிறது?', a: 'RAG relevant document-ஐ retrieve செய்து LLM-க்கு context ஆக கொடுக்கிறது. அதனால் LLM தன் training data-வை மட்டும் நம்பாமல், கொடுக்கப்பட்ட document-ஐ வைத்து பதில் தருகிறது. Hallucination குறைகிறது.' },
        { q: 'Vector Database எதற்கு?', a: 'Embedding Vector-ஐ store செய்து, fast similarity search செய்ய. சாதாரண database text search செய்யும், Vector Database meaning search செய்யும்.' },
        { q: 'Chunk size எவ்வளவு இருக்க வேண்டும்?', a: 'பொதுவாக 500-1000 Token. சிறிய chunk = துல்லியமான retrieve. பெரிய chunk = அதிக context. overlap (50-100 Token) இருந்தால் context தவறாது.' },
      ],
      summary:
        'RAG (Retrieval Augmented Generation) என்பது LLM-ஐ external data-வுடன் இணைக்கும் technique. Workflow: Document → Chunk → Embedding → Vector DB → Similarity Search → Augmented Prompt → LLM → Answer. Vector Database: Pinecone, Chroma. Hallucination குறைவு, private data access, source citation. RAG Fine-tuning-ஐ விட மலிவு, வேகம்.',
      keyPoints: [
        'RAG = retrieve external data + LLM = துல்லியமான பதில்',
        'Workflow: Document → Chunk → Embedding → Vector DB → Search → Prompt → LLM',
        'Vector Database: Pinecone, Chroma, Weaviate, pgvector',
        'Hallucination குறைவு, private data access, source citation',
        'RAG > Fine-tuning: மலிவு, வேகம், data update easy',
      ],
    },
    {
      number: 7,
      title: 'Fine-tuning',
      titleEn: 'Fine-tuning LLMs',
      introduction:
        'Fine-tuning என்பது ஒரு pre-trained LLM-ஐ குறிப்பிட்ட task-க்கு மறு train செய்வது. Model நம் domain (medical, legal, code) பதில் சிறப்பாக தரும். இந்த பாடத்தில் Fine-tuning technique-களை கற்போம்.',
      objectives: [
        'Fine-tuning என்றால் என்ன, ஏன் தேவை என்பதை புரிந்துகொள்ள',
        'Full Fine-tuning, LoRA, QLoRA வேறுபாடு கற்க',
        'Fine-tuning process-ஐ application-ல் பயன்படுத்த',
      ],
      notes:
        'Fine-tuning என்பது ஒரு pre-trained LLM (GPT, Llama, Claude) ஐ குறிப்பிட்ட task அல்லது domain-க்கு மறு train செய்வது. Pre-trained model general purpose — எல்லா topic-உம் சற்று தெரியும். Fine-tuning மூலம் ஒரு domain (medical, legal, Tamil language, customer support) பதில் சிறப்பாக வரும். Fine-tuning types: 1) Full Fine-tuning — model-ன் அனைத்து parameter-ஐ மறு train. நேரம், GPU, செலவு அதிகம். பெரிய model கடினம். 2) Parameter-Efficient Fine-Tuning (PEFT) — சில parameter மட்டும் train. நேரம், GPU, செலவு குறைவு. LoRA, QLoRA PEFT technique. 3) LoRA (Low-Rank Adaptation) — model-ல் சிறிய adapter matrix சேர்த்து அதை மட்டும் train. Original model மாறாது. செலவு குறைவு, வேகம். 4) QLoRA (Quantized LoRA) — LoRA + Quantization (4-bit). 4-bit-ல் model store செய்து, LoRA adapter train. மிக குறைந்த GPU (single GPU) போதும். மலிவு. 5) Instruction Fine-tuning — instruction-response pair கொடுத்து train. chat format. 6) RLHF (Reinforcement Learning from Human Feedback) — human feedback மூலம் model-ஐ மேம்படுத்துதல். Fine-tuning process: 1) Base model select (Llama 3, GPT-4o-mini). 2) Training data prepare — input-output pair (instruction → response). உதாரணம்: 1000-10000 example. Quality data முக்கியம். 3) Hyperparameter set — learning rate (சிறிய, 1e-5), epoch (2-5), batch size. 4) Training — GPU-ல் model train. LoRA/QLoRA பயன்படுத்தலாம். 5) Evaluation — test data-வில் model evaluate. 6) Deployment — fine-tuned model deploy. Fine-tuning tool-கள்: Hugging Face Transformers, PEFT library, TRL (Transformer Reinforcement Learning), Unsloth (வேகமான fine-tuning), OpenAI Fine-tuning API. Fine-tuning vs RAG: Fine-tuning — model behavior, style, domain knowledge மாற்ற. RAG — external data access. சில case-ல் இரண்டும் சேர்த்து பயன்படுத்தலாம். Fine-tuning data quality முக்கியம் — "garbage in, garbage out". தவறான data train செய்தால், model தவறாக கற்கும்.',
      explanation: [
        'Fine-tuning = pre-trained LLM-ஐ குறிப்பிட்ட domain/task-க்கு மறு train.',
        'Full Fine-tuning — அனைத்து parameter train. செலவு அதிகம்.',
        'LoRA — சிறிய adapter matrix train. செலவு குறைவு, வேகம்.',
        'QLoRA — LoRA + 4-bit Quantization. single GPU போதும்.',
        'Process: Base model → Data prepare → Hyperparameter → Train → Evaluate → Deploy.',
        'Fine-tuning (style/domain) vs RAG (external data) — இரண்டும் சேர்க்கலாம்.',
      ],
      examples: [
        { title: 'Fine-tuning — Tamil Customer Support', content: 'ஒரு e-commerce நிறுவனம் Tamil customer support chatbot வேண்டும். Llama 3 model-ஐ 5000 Tamil customer query-response pair கொடுத்து QLoRA fine-tune செய்தால், Tamil support chatbot கிடைக்கிறது.' },
        { title: 'Fine-tuning — Medical Assistant', content: 'ஒரு medical LLM வேண்டும். GPT-4o-mini-ஐ medical Q&A data (doctor question → answer) கொடுத்து fine-tune செய்தால், medical domain-ல் சிறப்பான பதில் தரும். General model-ஐ விட துல்லியம் அதிகம்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Fine-tuning: Hugging Face PEFT (LoRA) + TRL
from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import LoraConfig, get_peft_model
from trl import SFTTrainer, SFTConfig
from datasets import load_dataset

# 1. Base model load
model_name = "meta-llama/Llama-3.2-1B"
model = AutoModelForCausalLM.from_pretrained(model_name)
tokenizer = AutoTokenizer.from_pretrained(model_name)

# 2. LoRA config (parameter-efficient)
lora_config = LoraConfig(
    r=8,                    # rank
    lora_alpha=16,
    target_modules=["q_proj", "v_proj"],
    task_type="CAUSAL_LM",
)
model = get_peft_model(model, lora_config)
model.print_trainable_parameters()
# Output: trainable: 0.5% of total params

# 3. Training data
dataset = load_dataset("json", data_files="tamil_support.json")

# 4. Train
config = SFTConfig(output_dir="./tamil-model", num_train_epochs=3)
trainer = SFTTrainer(model=model, args=config, train_dataset=dataset["train"])
trainer.train()

# 5. Save
trainer.save_model("./tamil-support-llm")`,
          output: 'trainable params: 1,073,152 || all params: 1,207,592,960 || trainable%: 0.089\nTraining: 100%|████████| 300/300\nModel saved to ./tamil-support-llm',
        },
      ],
      practice: [
        'Full Fine-tuning, LoRA, QLoRA வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'Fine-tuning vs RAG — எப்போது எது பயன்படுத்த வேண்டும் என எழுதவும்.',
        'Fine-tuning-க்கு தேவையான data format உதாரணம் எழுதவும்.',
      ],
      assignment: 'ஒரு domain (medical/legal/Tamil) தேர்வு செய்து, அதற்கு Fine-tuning தேவையான training data 10 example prepare செய்யவும்.',
      interviewQuestions: [
        'Fine-tuning என்றால் என்ன? RAG-லிருந்து எவ்வாறு வேறுபடுகிறது?',
        'LoRA மற்றும் QLoRA வேறுபாடு என்ன? ஏன் parameter-efficient?',
        'Fine-tuning-ல் data quality ஏன் முக்கியம்?',
      ],
      faqs: [
        { q: 'Fine-tuning மற்றும் RAG ஒன்றா?', a: 'இல்லை. Fine-tuning — model-ஐ மறு train (domain knowledge, style). RAG — external data retrieve (புதிய data access). சில case-ல் இரண்டும் சேர்த்து பயன்படுத்தலாம்.' },
        { q: 'QLoRA ஏன் மலிவு?', a: 'QLoRA 4-bit quantization பயன்படுத்துகிறது. அதனால் ஒரு single GPU போதும். பெரிய model-ஐ குறைந்த GPU-ல் fine-tune செய்யலாம்.' },
        { q: 'Fine-tuning-க்கு எவ்வளவு data தேவை?', a: 'பொதுவாக 500-10000 high quality example. Quality > Quantity. 1000 சிறந்த example 10,000 சாதாரண example-ஐ விட சிறந்தது.' },
      ],
      summary:
        'Fine-tuning என்பது pre-trained LLM-ஐ குறிப்பிட்ட domain/task-க்கு மறு train செய்வது. Types: Full (அனைத்து parameter), LoRA (adapter matrix), QLoRA (4-bit, single GPU). Process: Base model → Data → Train → Evaluate → Deploy. Tool: Hugging Face PEFT, TRL, Unsloth. Fine-tuning (style/domain) vs RAG (external data). Data quality முக்கியம்.',
      keyPoints: [
        'Fine-tuning = pre-trained LLM-ஐ domain/task-க்கு மறு train',
        'Full Fine-tuning (அதிக செலவு), LoRA (adapter), QLoRA (4-bit, மலிவு)',
        'Process: Base model → Data → Hyperparameter → Train → Evaluate → Deploy',
        'Tool: Hugging Face PEFT, TRL, Unsloth, OpenAI API',
        'Fine-tuning (style/domain) + RAG (external data) = சேர்த்து பயன்படுத்தலாம்',
      ],
    },
    {
      number: 8,
      title: 'AI Agents',
      titleEn: 'Autonomous AI Agents & Tool Use',
      introduction:
        'AI Agent என்பது தன்னாட்சியாக சிந்தித்து, முடிவெடுத்து, tool பயன்படுத்தி task முடிக்கும் AI system. ChatGPT ஒரு question answer செய்யும், Agent ஒரு முழு task-ஐ complete செய்யும். இந்த பாடத்தில் AI Agent-ஐ கற்போம்.',
      objectives: [
        'AI Agent என்றால் என்ன, Chatbot vs Agent வேறுபாடு கற்க',
        'Agent architecture — Planning, Memory, Tool use அறிய',
        'AI Agent framework-களை பயன்படுத்த',
      ],
      notes:
        'AI Agent என்பது தன்னாட்சியாக (autonomous) சிந்தித்து, முடிவெடுத்து, tool பயன்படுத்தி ஒரு task-ஐ complete செய்யும் AI system. சாதாரண chatbot (ChatGPT) ஒரு question-க்கு பதில் தரும். Agent ஒரு goal கொடுத்தால், அதை complete செய்ய தேவையான படிகளை தானே திட்டமிட்டு, tool பயன்படுத்தி, result தரும். உதாரணம்: "Chennai-ல் வானிலை என்ன, மழை இருந்தால் umbrella எடுக்கச் சொல்" — Agent weather API call செய்து, மழை இருந்தால் umbrella எடுக்கச் சொல்லும். AI Agent architecture முக்கிய பகுதி: 1) Brain (LLM) — சிந்தித்து முடிவெடுக்கும். GPT-4o, Claude 3.5 Sonnet, Gemini. 2) Planning — goal-ஐ sub-task ஆக பிரித்து திட்டமிடுதல். ReAct (Reasoning + Acting), Chain of Thought, Tree of Thought technique. 3) Memory — short-term (தற்போதைய conversation), long-term (கடந்த அனுபவ store). Vector Database-ல் memory store. 4) Tools — Agent external tool பயன்படுத்தும். உதாரணம்: Web search, Calculator, API call, Code execution, File read/write, Database query. Function Calling — LLM ஒரு function call செய்ய முடியும். 5) Action — tool பயன்படுத்தி result எடுத்து, அடுத்த படி தீர்மானித்தல். Agent loop: Goal → Plan → Action → Observe → Think → Repeat → Done. ReAct pattern: Reasoning (Think) + Acting (Act) மாறி மாறி செய்வது. AI Agent framework-கள்: LangChain Agent, LangGraph, AutoGPT, CrewAI (multi-agent), AutoGen (Microsoft, multi-agent), OpenAI Assistants API, Claude Computer Use. Multi-Agent system — பல Agent ஒன்றாக வேலை செய்வது. உதாரணம்: CrewAI-ல் Researcher Agent, Writer Agent, Reviewer Agent ஒரு article உருவாக்க. AI Agent பயன்பாடுகள்: Personal assistant (email, calendar), Coding agent (GitHub Copilot Workspace, Devin), Research agent (web search, summarize), Customer support agent, Data analysis agent, Travel planning. AI Agent சவால்கள்: Infinite loop (தொடர்ந்து ஒரே செயல்), Hallucination (தவறான முடிவு), Cost (அதிக API call), Safety (தவறான action), Reliability. Agent reliable ஆக இருக்க guardrail, human-in-the-loop (முக்கிய முடிவில் human confirm) தேவை.',
      explanation: [
        'AI Agent = autonomous AI — goal → plan → tool → complete task.',
        'Chatbot = question answer. Agent = முழு task complete.',
        'Architecture: Brain (LLM) + Planning + Memory + Tools + Action.',
        'Planning: ReAct (Reasoning + Acting), Chain of Thought.',
        'Tools: Web search, API, Calculator, Code, File, Database — Function Calling.',
        'Agent loop: Goal → Plan → Act → Observe → Think → Repeat → Done.',
      ],
      examples: [
        { title: 'Research Agent', content: 'ஒரு Research Agent-க்கு "Generative AI 2024 trends research செய்து report எழுது" என goal கொடுத்தால், Agent web search செய்து, multiple source read செய்து, summarize செய்து, report உருவாக்கும். மனித உதவி இல்லாமல்.' },
        { title: 'Coding Agent — Devin', content: 'Devin ஒரு autonomous coding agent. "ஒரு todo app உருவாக்கு" என கொடுத்தால், Devin code எழுதி, test செய்து, bug fix செய்து, deploy செய்யும். GitHub repo முழுவதும் manage செய்யும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# AI Agent: LangChain ReAct Agent with tools
from langchain_openai import ChatOpenAI
from langchain.agents import create_react_agent, AgentExecutor
from langchain.tools import tool
from langchain import hub

# 1. Define tools
@tool
def get_weather(city: str) -> str:
    """Get weather for a city."""
    # (real app: call weather API)
    return f"{city}: 32°C, Rain expected"

@tool
def calculate(expression: str) -> str:
    """Evaluate a math expression."""
    return str(eval(expression))

tools = [get_weather, calculate]

# 2. Create agent
llm = ChatOpenAI(model="gpt-4o", temperature=0)
prompt = hub.pull("hwchase17/react")

agent = create_react_agent(llm, tools, prompt)
executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

# 3. Run agent
result = executor.invoke({
    "input": "Chennai-ல் வானிலை என்ன? மழை இருந்தால் umbrella எடுக்கணுமா?"
})
print(result["output"])`,
          output: "Thought: I need to check Chennai weather first.\nAction: get_weather\nAction Input: Chennai\nObservation: Chennai: 32°C, Rain expected\nThought: Rain is expected, so umbrella needed.\nFinal Answer: Chennai-ல் 32°C, மழை எதிர்பார்க்கப்படுகிறது. Umbrella எடுப்பது நல்லது!",
        },
      ],
      practice: [
        'Chatbot vs AI Agent வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'AI Agent-ன் 5 முக்கிய component (Brain, Plan, Memory, Tool, Action) விளக்கவும்.',
        'ReAct pattern (Reasoning + Acting) எப்படி வேலை செய்கிறது என எழுதவும்.',
      ],
      assignment: 'ஒரு AI Agent உருவாக்க — goal, தேவையான tools, planning steps விளக்கும் design document எழுதவும்.',
      interviewQuestions: [
        'AI Agent என்றால் என்ன? Chatbot-லிருந்து எவ்வாறு வேறுபடுகிறது?',
        'Agent-ன் Planning மற்றும் Tool use எப்படி வேலை செய்கிறது?',
        'Multi-Agent system என்றால் என்ன? ஒரு உதாரணம் தரவும்.',
      ],
      faqs: [
        { q: 'AI Agent எப்படி chatbot-ஐ விட வேறு?', a: 'Chatbot ஒரு question-க்கு பதில் தரும். Agent ஒரு goal கொடுத்தால், தானே plan செய்து, tool பயன்படுத்தி, பல படி complete செய்யும். Autonomous.' },
        { q: 'Agent-க்கு tool ஏன் தேவை?', a: 'LLM மட்டும் web search, calculator, API call செய்ய முடியாது. Tool மூலம் Agent external world-உடன் interact செய்கிறது. Function Calling மூலம்.' },
        { q: 'AI Agent reliable ஆ?', a: 'இன்னும் முழு reliable இல்லை. Infinite loop, Hallucination, தவறான action ஏற்படலாம். அதனால் guardrail, human-in-the-loop தேவை.' },
      ],
      summary:
        'AI Agent என்பது autonomous AI — goal கொடுத்தால், தானே plan செய்து, tool பயன்படுத்தி, task complete செய்யும். Architecture: Brain (LLM) + Planning + Memory + Tools + Action. ReAct pattern: Reasoning + Acting. Framework: LangChain, CrewAI, AutoGen. பயன்பாடு: Research, Coding, Personal assistant. சவால்: Infinite loop, Hallucination, Safety.',
      keyPoints: [
        'AI Agent = autonomous — goal → plan → tool → complete task',
        'Architecture: Brain (LLM) + Planning + Memory + Tools + Action',
        'ReAct = Reasoning (Think) + Acting (Act) loop',
        'Tools: Web search, API, Calculator, Code — Function Calling',
        'Framework: LangChain, CrewAI, AutoGen, OpenAI Assistants',
      ],
    },
    {
      number: 9,
      title: 'Multimodal AI',
      titleEn: 'Multimodal AI — Text + Image + Video + Audio',
      introduction:
        'Multimodal AI என்பது text, image, video, audio — ஒன்றுக்கு மேற்பட்ட format-ஐ ஒரே நேரத்தில் process செய்யும் AI. மனித போன்று பார்த்து, கேட்டு, பேசி புரிந்துகொள்ளும். இந்த பாடத்தில் Multimodal AI-ஐ கற்போம்.',
      objectives: [
        'Multimodal AI என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Text, Image, Audio, Video processing கற்க',
        'Multimodal model-கள் (GPT-4o, Gemini) features அறிய',
      ],
      notes:
        'Multimodal AI என்பது ஒன்றுக்கு மேற்பட்ட modality (text, image, audio, video) ஒரே நேரத்தில் process செய்யும் AI. சாதாரண LLM text மட்டும். Multimodal AI text + image + audio + video ஒன்றாக புரிந்துகொள்ளும். மனித போன்று — நாம் பார்த்து, கேட்டு, படித்து ஒரு விஷயத்தை புரிந்துகொள்கிறோம். Multimodal AI அதே போல. Modality வகை: 1) Text — எழுத்து, வாக்கியம். 2) Image — photo, drawing. 3) Audio — voice, music, sound. 4) Video — moving image + audio. 5) Code, 3D, Sensor data. Multimodal AI task: Text-to-Image (DALL-E), Image-to-Text (image description), Speech-to-Text (transcription), Text-to-Speech (voice generation), Video understanding, Image Q&A, Voice chat. முக்கிய Multimodal model-கள்: GPT-4o (OpenAI) — text + image + audio ஒரே நேரத்தில். Voice chat real-time. Gemini 1.5/2.0 (Google) — text + image + audio + video. 2M Token context. Claude 3.5 (Anthropic) — text + image (vision). Sora (OpenAI) — text-to-video generation. Whisper (OpenAI) — speech-to-text, 99 language. ElevenLabs — text-to-speech, voice clone. Suno — text-to-music generation. Multimodal architecture: ஒவ்வொரு modality-க்கும் encoder — Text Encoder (Transformer), Image Encoder (Vision Transformer/ViT, CLIP), Audio Encoder (Whisper). அனைத்து encoder output-ஐ shared embedding space-ல் combine செய்து, ஒரு LLM process செய்கிறது. Cross-attention மூலம் modality-களுக்கு இடையே relationship capture. Multimodal AI பயன்பாடுகள்: Voice assistant (Siri, Google Assistant), Image description (visually impaired help), Video content moderation, Medical (X-ray + patient report), Education (visual + audio + text), Accessibility, Content creation, Robotics (see + hear + act). Multimodal AI சவால்கள்: அதிக computing power, alignment (வெவ்வேறு modality combine), data collection (paired text-image-video), Hallucination (image detail தவறு), Bias, Privacy (face, voice).',
      explanation: [
        'Multimodal AI = text + image + audio + video ஒரே நேரத்தில் process.',
        'Modality: Text, Image, Audio, Video, Code, 3D, Sensor.',
        'GPT-4o — text+image+audio. Gemini — text+image+audio+video. Sora — text-to-video.',
        'Architecture: modality encoder → shared embedding → LLM → output.',
        'Task: Text-to-Image, Image Q&A, Speech-to-Text, Voice chat, Video understanding.',
        'பயன்பாடு: Voice assistant, Accessibility, Medical, Education, Robotics.',
      ],
      examples: [
        { title: 'GPT-4o Voice Chat', content: 'GPT-4o-உடன் நீங்கள் voice-ல் பேசலாம். ஒரு photo காட்டி "இதில் என்ன இருக்கு?" என கேட்டால், image பார்த்து voice-ல் பதில் தரும். Real-time voice + vision + text ஒன்றாக.' },
        { title: 'Medical Multimodal AI', content: 'ஒரு doctor patient X-ray image + patient report (text) + voice note கொடுத்தால், Multimodal AI மூன்றையும் combine செய்து diagnosis suggest செய்யும். Image மட்டும் பார்த்தால் கிடைக்காத context, text + audio மூலம் கிடைக்கிறது.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Multimodal AI: GPT-4o Image Analysis
from openai import OpenAI
import base64

client = OpenAI(api_key="your-api-key")

# Image encode to base64
with open("photo.jpg", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode()

# Image + Text query to GPT-4o
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "இந்த image-ல் என்ன இருக்கிறது? Tamil-ல் விளக்கு."},
                {
                    "type": "image_url",
                    "image_url": {"url": f"data:image/jpeg;base64,{image_b64}"},
                },
            ],
        }
    ],
)

print(response.choices[0].message.content)`,
          output: 'இந்த image-ல் ஒரு அழகிய கோவில் உள்ளது. முக்கிய கோபுரம், சிற்பங்கள், மற்றும் முன்பக்கம் மலர் அலங்காரம் காணப்படுகிறது. இது தென்னிந்திய கோவில் architecture போல் தெரிகிறது.',
        },
      ],
      practice: [
        'Text, Image, Audio, Video modality-க்கு ஒரு AI model தலா எழுதவும்.',
        'Multimodal AI-ன் 5 பயன்பாடுகளை பட்டியலிடவும்.',
        'GPT-4o, Gemini, Claude-ன் multimodal capability ஒப்பிடவும்.',
      ],
      assignment: 'Multimodal AI எப்படி accessibility (குருடர் உதவி, செவிடர் உதவி) தருகிறது என ஒரு application design எழுதவும்.',
      interviewQuestions: [
        'Multimodal AI என்றால் என்ன? சாதாரண LLM-லிருந்து எவ்வாறு வேறுபடுகிறது?',
        'GPT-4o-ன் multimodal feature என்ன?',
        'Multimodal AI architecture எப்படி வேலை செய்கிறது?',
      ],
      faqs: [
        { q: 'Multimodal AI மற்றும் Generative AI ஒன்றா?', a: 'Generative AI ஒரு பெரிய category — புதிய content உருவாக்கும். Multimodal AI அதன் ஒரு பகுதி — பல format (text+image+audio) process செய்யும். சில model இரண்டும் (GPT-4o).' },
        { q: 'GPT-4o real-time voice chat எப்படி?', a: 'GPT-4o audio input நேரடியாக process செய்து, audio output நேரடியாக தரும். Text conversion இல்லாமல் நேரடி audio. அதனால் real-time, natural voice chat.' },
        { q: 'Video AI எப்படி வேலை செய்கிறது?', a: 'Video = frame (image) sequence + audio. ஒவ்வொரு frame-ஐ Image Encoder process, audio-ஐ Audio Encoder process, அனைத்தையும் combine செய்து LLM understand செய்கிறது. Gemini 1.5 Pro video understand செய்யும்.' },
      ],
      summary:
        'Multimodal AI என்பது text + image + audio + video ஒரே நேரத்தில் process செய்யும் AI. Model: GPT-4o (text+image+audio), Gemini (text+image+audio+video), Sora (text-to-video). Architecture: modality encoder → shared embedding → LLM. பயன்பாடு: Voice assistant, Accessibility, Medical, Education, Robotics. சவால்: Computing power, alignment, data collection, Hallucination.',
      keyPoints: [
        'Multimodal AI = text + image + audio + video ஒன்றாக process',
        'GPT-4o (text+image+audio), Gemini (+video), Sora (text-to-video)',
        'Architecture: modality encoder → shared embedding → LLM',
        'Task: Image Q&A, Voice chat, Video understanding, Speech-to-Text',
        'பயன்பாடு: Voice assistant, Accessibility, Medical, Robotics',
      ],
    },
    {
      number: 10,
      title: 'GenAI Project',
      titleEn: 'Build a Simple RAG Chatbot',
      introduction:
        'இந்த பாடத்தில் நாம் ஒரு முழு Generative AI project உருவாக்க போகிறோம் — RAG chatbot. Document Q&A chatbot build செய்து, நாம் கற்ற அனைத்து concept-ஐ apply செய்வோம்.',
      objectives: [
        'RAG chatbot-ன் complete architecture design செய்ய',
        'Python, LangChain, Vector Database, OpenAI API பயன்படுத்தி build செய்ய',
        'End-to-end GenAI project deploy செய்ய',
      ],
      notes:
        'இந்த பாடத்தில் நாம் ஒரு முழு RAG chatbot project build செய்வோம். Project: "Tamil Nadu Tourism Q&A Chatbot" — user Tamil Nadu tourist place பற்றி கேட்டால், chatbot document-லிருந்து துல்லியமான பதில் தரும். Project architecture: 1) Data — Tamil Nadu tourism document (PDF/text — Ooty, Kodaikanal, Mahabalipuram, Rameswaram, Kanyakumari info). 2) Document Processing — document load → chunk → embedding. 3) Vector Database — Chroma (இலவச, local). 4) LLM — GPT-4o-mini (மலிவு) அல்லது Gemini Flash. 5. Retrieval — user query → embedding → similarity search → top 3 chunk. 6) Generation — retrieved chunk + query → LLM → Tamil பதில். 7) UI — Streamlit (Python web UI, எளிது). Tech stack: Python 3.10+, LangChain (framework), Chroma (Vector DB), OpenAI API (LLM + Embedding), Streamlit (UI), python-dotenv (API key manage). Project structure: app.py (Streamlit UI), rag.py (RAG logic), requirements.txt (dependencies), .env (API key), data/ (tourism document). Step-by-step: Step 1 — environment setup: Python venv, pip install langchain langchain-openai langchain-chroma chromadb streamlit python-dotenv. Step 2 — API key: OpenAI API key .env file-ல் store (OPENAI_API_KEY=sk-...). Step 3 — data prepare: tourism.txt file-ல் Tamil Nadu place info write. Step 4 — RAG logic (rag.py): TextLoader load → RecursiveCharacterTextSplitter chunk (500 Token, 50 overlap) → OpenAIEmbeddings → Chroma store. RetrievalQA chain create. Step 5 — UI (app.py): Streamlit chat interface, user input, rag.py call, response display, source document show. Step 6 — run: streamlit run app.py. Deployment: Local — streamlit run. Cloud — Streamlit Community Cloud (இலவச), Hugging Face Spaces, Render. Evaluation: பதில் துல்லியமா என test. வேறு place கேட்டால் source document சரியா retrieve ஆகிறதா என check. Hallucination இல்லையா என verify. Improvement: அதிக document add, better chunking, reranking, hybrid search, conversation memory (chat history), feedback loop. இந்த project-ல் நாம் கற்றது: LLM, Embedding, Vector Database, RAG, Prompt engineering, API, Python, Streamlit — அனைத்தும் ஒரே project-ல் combine. இது portfolio-ல் சேர்க்க சிறந்த project.',
      explanation: [
        'Project = Tamil Nadu Tourism RAG Chatbot (document Q&A).',
        'Architecture: Data → Chunk → Embedding → Chroma → Retrieve → LLM → Tamil பதில்.',
        'Tech stack: Python, LangChain, Chroma, OpenAI API, Streamlit.',
        'Project structure: app.py (UI), rag.py (logic), data/, .env, requirements.txt.',
        'Steps: setup → API key → data → RAG logic → UI → run → deploy.',
        'Deployment: Streamlit Cloud, Hugging Face Spaces, Render.',
      ],
      examples: [
        { title: 'Tourism Chatbot Query', content: 'User: "Ooty-ல் பார்க்க வேண்டிய இடங்கள் என்ன?" Chatbot tourism document-லிருந்து Ooty chunk retrieve செய்து, "Ooty-ல் Botanical Garden, Doddabetta Peak, Ooty Lake, Pykara Waterfalls பார்க்கலாம்" என துல்லியமான பதில் தரும். Source document-உம் காட்டும்.' },
        { title: 'Multi-place Query', content: 'User: "Mahabalipuram மற்றும் Rameswaram வேறுபாடு என்ன?" Chatbot இரண்டு place chunk-ஐயும் retrieve செய்து, compare செய்து பதில் தரும். RAG-ன் சக்தி — பல document ஒன்றாக combine.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# rag.py — RAG logic for Tourism Chatbot
from langchain_community.document_loaders import TextLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_chroma import Chroma
from langchain.chains import RetrievalQA
import os
from dotenv import load_dotenv

load_dotenv()

# 1. Document load + chunk + embedding + store
def build_vector_db():
    loader = TextLoader("data/tourism.txt")
    docs = loader.load()
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500, chunk_overlap=50
    )
    chunks = splitter.split_documents(docs)
    embeddings = OpenAIEmbeddings()
    db = Chroma.from_documents(chunks, embeddings, persist_directory="./db")
    return db

# 2. RAG query
def ask_question(query: str, db):
    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
    qa = RetrievalQA.from_chain_type(
        llm=llm,
        retriever=db.as_retriever(search_kwargs={"k": 3}),
        return_source_documents=True,
    )
    result = qa.invoke({"query": query})
    return result["result"], result["source_documents"]

# --- app.py — Streamlit UI ---
# import streamlit as st
# from rag import build_vector_db, ask_question
#
# st.title("Tamil Nadu Tourism Chatbot")
# db = build_vector_db()
# query = st.text_input("கேள்வி கேளுங்கள்:")
# if query:
#     answer, sources = ask_question(query, db)
#     st.write(answer)
#     st.write("Source:", sources[0].page_content[:100])`,
          output: '# Run: streamlit run app.py\n# User: Ooty-ல் பார்க்க வேண்டிய இடங்கள்?\n# Bot: Ooty-ல் Botanical Garden, Doddabetta Peak, Ooty Lake,\n# Pykara Waterfalls பார்க்கலாம். Best time: April-June.\n# Source: data/tourism.txt (Ooty section)',
        },
      ],
      practice: [
        'RAG chatbot project-ன் architecture diagram வரையவும்.',
        'requirements.txt file-ல் தேவையான dependency பட்டியலிடவும்.',
        'Project-ஐ improve செய்ய 3 வழி எழுதவும் (reranking, memory, ...).',
      ],
      assignment: 'இந்த RAG chatbot project-ஐ complete செய்து, உங்கள் சொந்த domain (education/medical/sports) document கொடுத்து build செய்யவும். Streamlit Cloud-ல் deploy செய்யவும்.',
      interviewQuestions: [
        'RAG chatbot project-ன் architecture என்ன?',
        'Vector Database-ல் document store செய்ய என்ன படிகள்?',
        'இந்த project-ஐ எப்படி improve செய்வீர்கள்?',
      ],
      faqs: [
        { q: 'இந்த project-க்கு எவ்வளவு செலவு?', a: 'OpenAI API — GPT-4o-mini மலிவு (input $0.15/M Token, output $0.60/M). சிறிய project ஒரு சில டாலர். Chroma, Streamlit, LangChain இலவச. Gemini Flash-உம் free tier உள்ளது.' },
        { q: 'Streamlit ஏன்?', a: 'Streamlit Python-ல் எளிதாக web UI உருவாக்க UI framework. HTML/CSS/JS தெரியாமல் சில வரி code-ல் chatbot UI. இலவச Cloud deployment.' },
        { q: 'RAG chatbot production-க்கு ready ஆ?', a: 'Basic version ready. Production-க்கு — authentication, rate limiting, error handling, logging, monitoring, feedback, better retrieval (hybrid search, reranking) தேவை. ஆனால் core RAG logic இதே.' },
      ],
      summary:
        'இந்த பாடத்தில் நாம் ஒரு முழு RAG chatbot project build செய்தோம் — Tamil Nadu Tourism Q&A Chatbot. Architecture: Data → Chunk → Embedding → Chroma → Retrieve → LLM → Tamil பதில். Tech: Python, LangChain, Chroma, OpenAI API, Streamlit. நாம் கற்ற அனைத்து GenAI concept (LLM, Embedding, Vector DB, RAG, Prompt) ஒரே project-ல் combine. Deployment: Streamlit Cloud.',
      keyPoints: [
        'Project = Tamil Nadu Tourism RAG Chatbot',
        'Architecture: Data → Chunk → Embedding → Chroma → Retrieve → LLM → Answer',
        'Tech: Python, LangChain, Chroma, OpenAI API, Streamlit',
        'Steps: setup → API key → data → RAG → UI → run → deploy',
        'Deployment: Streamlit Cloud, Hugging Face Spaces, Render',
      ],
    },
  ],
};

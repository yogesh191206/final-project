import type { CourseSeed } from '@/data/lessonTypes';

export const promptEngineeringSeed: CourseSeed = {
  courseId: 'prompt-engineering',
  lessons: [
    {
      number: 1,
      title: 'Prompt Engineering அறிமுகம்',
      titleEn: 'Introduction to Prompt Engineering',
      introduction:
        'Prompt Engineering என்பது AI model-களிடம் இருந்து சிறந்த பதில்களை பெற சரியான prompt-ஐ எழுதும் கலை. ChatGPT, LLM போன்ற AI tool-களை திறம்பட பயன்படுத்த இது மிக முக்கியம். இந்த பாடத்தில் Prompt Engineering-ன் அடிப்படையை கற்போம்.',
      objectives: [
        'Prompt Engineering என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'LLM மற்றும் ChatGPT எப்படி வேலை செய்கிறது என்பதை அறிய',
        'சரியான prompt எழுதுவதன் முக்கியத்துவத்தை கற்க',
      ],
      notes:
        'Prompt Engineering என்பது AI model-களிடம் (ChatGPT, LLM) இருந்து நாம் விரும்பும் பதிலை பெற, சரியான வாக்கிய அமைப்பில் prompt எழுதும் திறன். LLM (Large Language Model) என்பது பெரிய அளவிலான text data-வில் train செய்யப்பட்ட AI model. ChatGPT என்பது OpenAI-ன் LLM-ஐ அடிப்படையாக கொண்ட chatbot. நாம் எழுதும் prompt-ஐ வைத்து LLM பதில் உருவாக்கும். Token என்பது text-ன் சிறிய அலகு — ஒரு சொல் சராசரியாக 1-2 token. Context என்பது LLM-ன் நினைவில் வைத்திருக்கும் முந்தைய conversation. ஒரே கேள்விக்கு வெவ்வேறு prompt-ல் வெவ்வேறு பதில் வரும். சரியான prompt = சரியான பதில். Prompt Engineering-ன் முக்கியத்துவம்: AI-ஐ துல்லியமாக பயன்படுத்த, நேரம் மிச்சம், சிறந்த வெளியீடு. நல்ல prompt engineer ஆக AI-ன் வேலை செய்யும் முறை, token, context, model வரம்பு ஆகியவற்றை புரிந்துகொள்ள வேண்டும்.',
      explanation: [
        'Prompt Engineering = AI model-களிடம் இருந்து சிறந்த பதில் பெற சரியான prompt எழுதும் கலை.',
        'LLM (Large Language Model) — பெரிய text data-வில் train செய்யப்பட்ட AI. ChatGPT இதன் உதாரணம்.',
        'Token — text-ன் சிறிய அலகு. ஒரு சொல் சராசரியாக 1-2 token.',
        'Context — LLM-ன் நினைவில் வைத்திருக்கும் முந்தைய conversation பகுதி.',
        'AI-க்கு கொடுக்கும் input = Prompt. AI தரும் பதில் = Response.',
        'சரியான prompt = சரியான பதில். தவறான prompt = குழப்பமான பதில்.',
      ],
      examples: [
        { title: 'மோசமான Prompt', content: '"வீடு பற்றி எழுது" — இந்த prompt மிகவும் பொதுவானது. AI என்ன வேண்டும் என்று தெரியாமல் random பதில் தரும். ஒரு வீட்டின் விளக்கமா, வீடு வாங்குவது பற்றியா, வீடு கட்டுவது பற்றியா என்று தெரியாது.' },
        { title: 'நல்ல Prompt', content: '"ஒரு 3 BHK வீட்டின் வசதிகளை பட்டியலிடு, Chennai-ல் வீடு வாங்குவதற்கான tips தா" — இந்த prompt specific. AI சரியான பதில் தரும்.' },
      ],
      codeExamples: [],
      practice: [
        'ChatGPT-ல் ஒரே கேள்விக்கு இரண்டு விதமான prompt எழுதி பதில் ஒப்பிடவும்.',
        'Prompt மற்றும் Response வேறுபாட்டை உதாரணத்துடன் எழுதவும்.',
        'Token மற்றும் Context பற்றி உங்கள் சொந்த வார்த்தைகளில் எழுதவும்.',
      ],
      assignment: 'Prompt Engineering ஏன் முக்கியம் என்பதை 3 நிஜ உலக உதாரணங்களுடன் விளக்கவும்.',
      interviewQuestions: [
        'Prompt Engineering என்றால் என்ன?',
        'LLM மற்றும் ChatGPT எப்படி வேலை செய்கிறது?',
        'Token மற்றும் Context என்றால் என்ன?',
      ],
      faqs: [
        { q: 'Prompt Engineering கற்க நிரல் தெரிய வேண்டுமா?', a: 'இல்லை. அடிப்படை Prompt Engineering-க்கு நிரல் தெரிய வேண்டாம். ஆனால் API பயன்படுத்த, Python அல்லது JavaScript தெரிந்தால் உதவும்.' },
        { q: 'ChatGPT மற்றும் LLM வேறுபாடு என்ன?', a: 'LLM என்பது AI model (engine). ChatGPT என்பது அந்த LLM-ஐ பயன்படுத்தி உருவாக்கப்பட்ட chatbot application. ChatGPT ஒரு product, LLM அதன் அடிப்படை technology.' },
      ],
      summary:
        'Prompt Engineering என்பது AI model-களிடம் இருந்து சிறந்த பதில் பெற சரியான prompt எழுதும் கலை. LLM (Large Language Model) பெரிய text data-வில் train செய்யப்பட்ட AI. Token என்பது text-ன் சிறிய அலகு, Context என்பது conversation நினைவு. சரியான prompt = சரியான பதில்.',
      keyPoints: [
        'Prompt Engineering = AI-இல் இருந்து சிறந்த பதில் பெற சரியான prompt எழுதுதல்',
        'LLM = Large Language Model, ChatGPT இதன் உதாரணம்',
        'Token = text-ன் சிறிய அலகு, Context = conversation நினைவு',
        'Prompt = AI-க்கு கொடுக்கும் input, Response = AI தரும் பதில்',
        'சரியான prompt = சரியான பதில்',
      ],
    },
    {
      number: 2,
      title: 'சரியான Prompt',
      titleEn: 'Writing Effective Prompts',
      introduction:
        'AI-இல் இருந்து சரியான பதில் பெற, prompt தெளிவாகவும் (clarity) குறிப்பிட்டாகவும் (specificity) இருக்க வேண்டும். இந்த பாடத்தில் சரியான prompt எழுதும் முறையை கற்போம்.',
      objectives: [
        'Clarity மற்றும் Specificity முக்கியத்துவத்தை புரிந்துகொள்ள',
        'தெளிவான prompt எழுதும் முறையை கற்க',
        'பொதுவான prompt vs specific prompt வேறுபாடு அறிய',
      ],
      notes:
        'சரியான prompt எழுதுவதற்கு இரண்டு முக்கிய கொள்கைகள்: Clarity (தெளிவு) மற்றும் Specificity (குறிப்பிட்ட தன்மை). Clarity: AI-க்கு என்ன வேண்டும் என்பது தெளிவாக புரிய வேண்டும். குழப்பமான வார்த்தை பயன்படுத்த கூடாது. உதாரணம்: "சொல்லு" என்பதற்கு பதிலாக "விளக்கு" என்று தெளிவாக எழுதவும். Specificity: என்ன தலைப்பு, என்ன அளவு, என்ன format — எல்லாம் குறிப்பிட வேண்டும். உதாரணம்: "Python பற்றி எழுது" என்பதற்கு பதிலாக "Python list-ன் 5 முக்கிய methods-ஐ code example உடன் விளக்கு" என எழுதவும். நல்ல prompt-ன் அமைப்பு: 1) Task — என்ன செய்ய வேண்டும். 2) Context — எத்தனை, எப்படி. 3) Format — என்ன வடிவத்தில் பதில் வேண்டும். 4) Tone — எப்படி பேச வேண்டும் (formal, casual). குறைவான வார்த்தை பயன்படுத்தி அதிக தகவல் கொடுக்க வேண்டும். ஒரு prompt-ல் ஒரு கேள்வி மட்டும் கேட்பது சிறந்தது. பல கேள்வி இருந்தால் AI குழப்பமடையும். உதாரணம்: "Tamil-ல் ஒரு கவிதை எழுது, தலைப்பு இயற்கை, 4 வரிகள், எளிய வார்த்தைகளில்" — இதில் task (கவிதை), context (தலைப்பு, 4 வரிகள்), format (எளிய வார்த்தை) எல்லாம் தெளிவாக உள்ளது.',
      explanation: [
        'Clarity — AI-க்கு என்ன வேண்டும் என்பது தெளிவாக புரிய வேண்டும். குழப்பமான வார்த்தை தவிர்க்கவும்.',
        'Specificity — தலைப்பு, அளவு, format குறிப்பிட வேண்டும். பொதுவான கேள்வி தவிர்க்கவும்.',
        'நல்ல prompt அமைப்பு: Task + Context + Format + Tone.',
        'ஒரு prompt-ல் ஒரு கேள்வி மட்டும் — பல கேள்வி AI-ஐ குழப்பும்.',
        'குறைவான வார்த்தை, அதிக தகவல் — concise prompt சிறந்தது.',
        'பொதுவான prompt → பொதுவான பதில். Specific prompt → specific பதில்.',
      ],
      examples: [
        { title: 'பொதுவான Prompt vs Specific Prompt', content: 'பொதுவானது: "ஆரோக்கியம் பற்றி எழுது". Specific: "ஒரு office worker-க்கு தினமும் பின்பற்ற வேண்டிய 5 ஆரோக்கியமான பழக்கங்களை bullet point-ல் எழுது, ஒவ்வொன்றுக்கும் ஒரு வரி விளக்கம் தா".' },
        { title: 'Format குறிப்பிடுதல்', content: '"இந்திய சுதந்திர போராட்டத்தின் முக்கிய நிகழ்வுகளை காலவரிசை வரிசையில் (timeline) அட்டவணை வடிவில் தா, தேதி மற்றும் நிகழ்வு நெடுக்கங்களுடன்" — format தெளிவாக உள்ளது.' },
      ],
      codeExamples: [],
      practice: [
        'ஒரே தலைப்பில் பொதுவான prompt மற்றும் specific prompt எழுதி பதில் ஒப்பிடவும்.',
        'Task, Context, Format, Tone கொண்ட ஒரு prompt உருவாக்கவும்.',
        'குழப்பமான prompt ஒன்றை தெளிவான prompt ஆக மாற்றி எழுதவும்.',
      ],
      assignment: 'ஒரு தலைப்பிற்கு 3 விதமான prompt (மோசம், நடுத்தரம், சிறந்தது) எழுதி, ஒவ்வொன்றின் பதிலையும் ஒப்பிடவும்.',
      interviewQuestions: [
        'சரியான prompt எழுதுவதற்கான முக்கிய கொள்கைகள் யாவை?',
        'Clarity மற்றும் Specificity ஏன் முக்கியம்?',
        'ஒரு prompt-ன் அமைப்பு (Task, Context, Format, Tone) எப்படி இருக்க வேண்டும்?',
      ],
      faqs: [
        { q: 'Prompt நீண்டா அல்லது குறுகியா இருக்க வேண்டும்?', a: 'நீளம் முக்கியம் அல்ல, தெளிவு முக்கியம். குறைவான வார்த்தையில் அதிக தகவல் கொடுக்கும் concise prompt சிறந்தது. தேவையில்லாமல் நீட்ட வேண்டாம்.' },
        { q: 'ஒரு prompt-ல் பல கேள்வி கேட்கலாமா?', a: 'ஒரு prompt-ல் ஒரு கேள்வி சிறந்தது. பல கேள்வி இருந்தால் AI குழப்பமடைந்து ஒன்றை விட்டுவிடலாம். ஒவ்வொன்றாக தனித்தனியாக கேட்கவும்.' },
        { q: 'Tone என்றால் என்ன?', a: 'Tone என்பது AI-ன் பேச்சு வகை — formal, casual, professional, friendly. "நண்பர் போல விளக்கு" எனில் casual tone, "professional ஆக எழுது" எனில் formal tone.' },
      ],
      summary:
        'சரியான prompt எழுத இரண்டு முக்கிய கொள்கைகள்: Clarity (தெளிவு) மற்றும் Specificity (குறிப்பிட்ட தன்மை). நல்ல prompt-ன் அமைப்பு: Task + Context + Format + Tone. ஒரு prompt-ல் ஒரு கேள்வி, குறைவான வார்த்தையில் அதிக தகவல். பொதுவான prompt → பொதுவான பதில், specific prompt → specific பதில்.',
      keyPoints: [
        'Clarity — AI-க்கு தெளிவாக புரிய வேண்டும், குழப்பமான வார்த்தை தவிர்க்கவும்',
        'Specificity — தலைப்பு, அளவு, format குறிப்பிட வேண்டும்',
        'நல்ல prompt அமைப்பு: Task + Context + Format + Tone',
        'ஒரு prompt-ல் ஒரு கேள்வி மட்டும்',
        'concise prompt (குறைவான வார்த்தை, அதிக தகவல்) சிறந்தது',
      ],
    },
    {
      number: 3,
      title: 'Prompt வகைகள்',
      titleEn: 'Types of Prompts',
      introduction:
        'Prompt-கள் பல வகைகள் உள்ளன: Zero-shot, One-shot, Few-shot. ஒவ்வொன்றும் வெவ்வேறு சூழ்நிலைக்கு ஏற்றது. இந்த பாடத்தில் prompt-ன் வகைகளை கற்போம்.',
      objectives: [
        'Zero-shot, One-shot, Few-shot prompting வேறுபாடு புரிந்துகொள்ள',
        'ஒவ்வொரு வகையின் பயன்பாட்டை கற்க',
        'எந்த சூழ்நிலையில் எந்த prompt வகை பயன்படுத்துவது என்பதை அறிய',
      ],
      notes:
        'Prompt-கள் மூன்று முக்கிய வகைகள்: Zero-shot, One-shot, Few-shot. Zero-shot Prompting: AI-க்கு எந்த example கொடுக்காமல் நேரடியாக task கொடுப்பது. AI தன் training data-வை வைத்து பதில் தரும். உதாரணம்: "இந்த வாக்கியத்தை English-ல் இருந்து Tamil-ல் மொழிபெயர்: Hello, how are you?". Zero-shot எளிய task-க்கு ஏற்றது. ஆனால் சிக்கலான task-ல் பதில் துல்லியம் குறைவு. One-shot Prompting: AI-க்கு ஒரே ஒரு example கொடுத்து task கொடுப்பது. AI அந்த example-ஐ பார்த்து pattern புரிந்துகொண்டு பதில் தரும். உதாரணம்: "வாக்கியத்தை positive அல்லது negative என classify செய். Example: இது சிறந்த படம் → positive. இப்போது classify செய்: படம் மோசமாக இருந்தது". Few-shot Prompting: AI-க்கு 2-5 example கொடுத்து task கொடுப்பது. அதிக example = அதிக துல்லியம். உதாரணம்: "வாக்கியத்தை classify செய். Example 1: சிறந்த படம் → positive. Example 2: அருமையான உணவு → positive. Example 3: மோசமான சேவை → negative. இப்போது classify செய்: பயணம் ரொம்ப நீளமாக இருந்தது". Few-shot சிக்கலான task-க்கு ஏற்றது, துல்லியம் அதிகம். ஆனால் அதிக example = அதிக token, அதிக செலவு. எப்போது எது? எளிய task → Zero-shot. ஒரு pattern தெரியவேண்டும் → One-shot. சிக்கலான task, துல்லியம் தேவை → Few-shot.',
      explanation: [
        'Zero-shot — example இல்லாமல் நேரடியாக task கொடுப்பது. எளிய task-க்கு ஏற்றது.',
        'One-shot — ஒரே ஒரு example கொடுத்து task. AI pattern புரிந்துகொள்ளும்.',
        'Few-shot — 2-5 example கொடுத்து task. சிக்கலான task-க்கு ஏற்றது, துல்லியம் அதிகம்.',
        'அதிக example = அதிக துல்லியம், ஆனால் அதிக token, அதிக செலவு.',
        'எளிய task → Zero-shot. Pattern தேவை → One-shot. சிக்கலான task → Few-shot.',
        'Few-shot example-கள் பல்வேறு வகையாக இருந்தால் AI சிறப்பாக கற்கும்.',
      ],
      examples: [
        { title: 'Zero-shot — Translation', content: 'Prompt: "Translate to Tamil: The weather is nice today." — எந்த example இல்லாமல் AI நேரடியாக மொழிபெயர்க்கும்: "இன்று வானிலை அருமையாக உள்ளது." Translation போன்ற எளிய task-க்கு Zero-shot போதுமானது.' },
        { title: 'Few-shot — Sentiment Classification', content: 'Prompt: "Classify sentiment. Example 1: இந்த படம் அருமை → positive. Example 2: உணவு ரொம்ப மோசம் → negative. Example 3: சரியான சேவை → neutral. Now classify: பயணம் நன்றாக இருந்தது" — AI few-shot example-ஐ வைத்து "positive" என classify செய்யும்.' },
      ],
      codeExamples: [],
      practice: [
        'ஒரே task-க்கு Zero-shot, One-shot, Few-shot prompt எழுதி பதில் ஒப்பிடவும்.',
        'Few-shot prompting-ஐ பயன்படுத்தி ஒரு classification task செய்யவும்.',
        'எந்த சூழ்நிலையில் எந்த prompt வகை பயன்படுத்துவது என்பதை அட்டவணையில் எழுதவும்.',
      ],
      assignment: 'ஒரு task (உதாரணம்: email classification) எடுத்துக்கொண்டு, மூன்று வகை prompt-உம் எழுதி, எது சிறந்த பதில் தருகிறது என ஆராயவும்.',
      interviewQuestions: [
        'Zero-shot, One-shot, Few-shot prompting வேறுபாடு என்ன?',
        'Few-shot prompting எப்போது பயன்படுத்த வேண்டும்?',
        'அதிக example கொடுப்பது எப்போதும் நல்லதா?',
      ],
      faqs: [
        { q: 'Few-shot-ல் எத்தனை example கொடுக்க வேண்டும்?', a: 'பொதுவாக 2-5 example போதுமானது. அதிக example = அதிக துல்லியம், ஆனால் அதிக token செலவு. சிக்கலான task-க்கு 5 example வரை கொடுக்கலாம்.' },
        { q: 'Zero-shot ஏன் சில நேரம் தோல்வி?', a: 'AI-க்கு task புரியாவிட்டால் அல்லது task மிக specific ஆக இருந்தால் Zero-shot தோல்வி. அப்போது One-shot அல்லது Few-shot பயன்படுத்தவும்.' },
        { q: 'One-shot vs Few-shot எது சிறந்தது?', a: 'சிக்கலான task-க்கு Few-shot சிறந்தது — அதிக example, அதிக துல்லியம். எளிய pattern task-க்கு One-shot போதுமானது, token சேமிக்கும்.' },
      ],
      summary:
        'Prompt மூன்று வகை: Zero-shot (example இல்லை, எளிய task), One-shot (ஒரு example, pattern தெரிய), Few-shot (2-5 example, சிக்கலான task, துல்லியம் அதிகம்). எளிய task → Zero-shot, pattern தேவை → One-shot, சிக்கலான task → Few-shot. அதிக example = அதிக துல்லியம், ஆனால் அதிக token செலவு.',
      keyPoints: [
        'Zero-shot — example இல்லாமல் நேரடி task, எளிய task-க்கு ஏற்றது',
        'One-shot — ஒரு example, AI pattern புரிந்துகொள்ளும்',
        'Few-shot — 2-5 example, சிக்கலான task-க்கு ஏற்றது, துல்லியம் அதிகம்',
        'அதிக example = அதிக துல்லியம், அதிக token செலவு',
        'எளிய task → Zero-shot, சிக்கலான task → Few-shot',
      ],
    },
    {
      number: 4,
      title: 'Context & Instructions',
      titleEn: 'Context & Instructions',
      introduction:
        'AI-க்கு சரியான Context மற்றும் Instructions கொடுப்பது சிறந்த பதில் பெற முக்கியம். Role-based prompting மூலம் AI-ஐ ஒரு character-ஆக நியமிக்கலாம். இந்த பாடத்தில் Context மற்றும் role-based prompting கற்போம்.',
      objectives: [
        'Context மற்றும் Instructions முக்கியத்துவத்தை புரிந்துகொள்ள',
        'Role-based prompting கற்க',
        'Context கொடுத்து சிறந்த பதில் பெற கற்க',
      ],
      notes:
        'Context என்பது AI-க்கு கொடுக்கும் பின்னணி தகவல் — யாருக்கு, எதற்கு, எந்த சூழ்நிலையில் என்பது. Instructions என்பது AI என்ன செய்ய வேண்டும் என்பதற்கான கட்டளை. Context இல்லாமல் AI பொதுவான பதில் தரும். Context கொடுத்தால் AI specific பதில் தரும். உதாரணம்: Context இல்லாமல் "Python பற்றி எழுது" — AI பொதுவான Python விளக்கம் தரும். Context உடன்: "நான் ஒரு 10 வயது மாணவன், Python பற்றி எளிய வார்த்தையில் விளக்கு" — AI குழந்தைக்கு புரியும் வகையில் விளக்கும். Role-based Prompting: AI-க்கு ஒரு role (character) கொடுத்து பதில் பெறுதல். உதாரணம்: "நீ ஒரு experienced Python developer. list comprehension பற்றி விளக்கு" — AI developer போல technical ஆக விளக்கும். Role-based prompting-ன் நன்மை: AI அந்த role-க்கு ஏற்ற வகையில் பதில் தரும். உதாரண role-கள்: teacher, doctor, lawyer, developer, marketing expert, travel guide. Context கொடுக்கும் வழிகள்: 1) பார்வையாளர் (audience) — யாருக்கு என்பது. 2) நோக்கம் (purpose) — எதற்கு என்பது. 3) சூழ்நிலை (situation) — எந்த context. 4) கட்டுப்பாடுகள் (constraints) — என்ன வரம்பு. நல்ல prompt = Context + Instructions + Role. உதாரணம்: "நீ ஒரு science teacher. 8-ம் வகுப்பு மாணவர்களுக்கு photosynthesis-ஐ எளிய வார்த்தையில் 5 வரிகளில் விளக்கு" — இதில் role (teacher), audience (8-ம் வகுப்பு), instructions (எளிய வார்த்தை, 5 வரிகள்) எல்லாம் உள்ளது.',
      explanation: [
        'Context — AI-க்கு கொடுக்கும் பின்னணி தகவல் (யாருக்கு, எதற்கு, எந்த சூழ்நிலை).',
        'Instructions — AI என்ன செய்ய வேண்டும் என்பதற்கான கட்டளை.',
        'Role-based Prompting — AI-க்கு role (teacher, doctor, developer) கொடுத்து பதில் பெறுதல்.',
        'Context இல்லாமல் பொதுவான பதில். Context உடன் specific பதில்.',
        'Context வழிகள்: audience, purpose, situation, constraints.',
        'நல்ல prompt = Context + Instructions + Role.',
      ],
      examples: [
        { title: 'Role-based — Teacher', content: 'Prompt: "நீ ஒரு experienced math teacher. 10-ம் வகுப்பு மாணவர்களுக்கு quadratic equation-ஐ step-by-step விளக்கு, உதாரணங்களுடன்" — AI teacher போல step-by-step விளக்கும்.' },
        { title: 'Context — Audience', content: 'Prompt: "நான் ஒரு beginner. React hooks-ஐ எளிய வார்த்தையில் விளக்கு, முந்தைய React அறிவு இல்லை" — AI beginner-க்கு ஏற்ற வகையில் அடிப்படையில் இருந்து விளக்கும்.' },
      ],
      codeExamples: [],
      practice: [
        'ஒரு role (teacher, doctor, developer) கொடுத்து prompt எழுதி பதில் பார்க்கவும்.',
        'Context இல்லாமல் மற்றும் Context உடன் prompt எழுதி பதில் ஒப்பிடவும்.',
        'வெவ்வேறு audience (student, professional, child) க்கு வெவ்வேறு prompt எழுதவும்.',
      ],
      assignment: 'ஒரு தலைப்பை எடுத்துக்கொண்டு, 3 வெவ்வேறு role-ல் prompt எழுதி, பதில்களின் வேறுபாடு ஆராயவும்.',
      interviewQuestions: [
        'Context மற்றும் Instructions ஏன் முக்கியம்?',
        'Role-based prompting என்றால் என்ன? உதாரணம் தரவும்.',
        'Context இல்லாமல் எழுதுவது என்ன பிரச்சினை?',
      ],
      faqs: [
        { q: 'Role-based prompting ஏன் வேலை செய்கிறது?', a: 'AI-ன் training data-வில் பல role-களின் text உள்ளது. role கொடுத்தால் AI அந்த role-க்கு ஏற்ற style, tone, மற்றும் depth-ல் பதில் தரும்.' },
        { q: 'ஒரு prompt-ல் எவ்வளவு Context கொடுக்க வேண்டும்?', a: 'task-க்கு தேவையான அளவு Context கொடுக்கவும். அதிகப்படியான Context = அதிக token, AI குழப்பம். relevant Context மட்டும் கொடுக்கவும்.' },
        { q: 'Role மாற்றினால் பதில் மாறுமா?', a: 'ஆம். "நீ ஒரு doctor" எனில் medical பதில், "நீ ஒரு lawyer" எனில் legal பதில். role பதிலின் style மற்றும் content-ஐ மாற்றும்.' },
      ],
      summary:
        'Context என்பது AI-க்கு கொடுக்கும் பின்னணி தகவல் (audience, purpose, situation). Instructions என்பது AI-ன் கட்டளை. Role-based prompting-ல் AI-க்கு role (teacher, doctor) கொடுத்து பதில் பெறுவோம். Context இல்லாமல் பொதுவான பதில், Context உடன் specific பதில். நல்ல prompt = Context + Instructions + Role.',
      keyPoints: [
        'Context — AI-க்கு கொடுக்கும் பின்னணி தகவல் (audience, purpose, situation)',
        'Instructions — AI-ன் கட்டளை, என்ன செய்ய வேண்டும்',
        'Role-based Prompting — AI-க்கு role (teacher, doctor) கொடுத்து பதில் பெறுதல்',
        'Context இல்லாமல் பொதுவான பதில், Context உடன் specific பதில்',
        'நல்ல prompt = Context + Instructions + Role',
      ],
    },
    {
      number: 5,
      title: 'Few-shot Prompting',
      titleEn: 'Few-shot Prompting',
      introduction:
        'Few-shot Prompting என்பது AI-க்கு பல example கொடுத்து task செய்ய சொல்லும் முறை. இது சிக்கலான task-ல் துல்லியமான பதில் பெற உதவும். இந்த பாடத்தில் Few-shot Prompting-ஐ ஆழமாக கற்போம்.',
      objectives: [
        'Few-shot Prompting-ன் முழு விளக்கத்தை புரிந்துகொள்ள',
        'நல்ல example தேர்வு செய்யும் முறையை கற்க',
        'Few-shot Prompting-ன் நன்மை தீமை அறிய',
      ],
      notes:
        'Few-shot Prompting என்பது AI-க்கு 2-5 example கொடுத்து, அந்த example-ஐ வைத்து pattern கற்றுக்கொண்டு task செய்ய சொல்லும் முறை. AI example-களில் உள்ள input → output pattern-ஐ புரிந்துகொண்டு, புதிய input-க்கு அதே pattern-ல் output தரும். நல்ல example தேர்வு முக்கியம்: 1) Diverse example — வெவ்வேறு வகை input கொடுக்கவும். உதாரணம்: sentiment classification-ல் positive, negative, neutral மூன்றும் example கொடுக்கவும். 2) Balanced example — ஒவ்வொரு category-க்கும் சமமான example. 3) Clear example — input மற்றும் output தெளிவாக பிரிக்கவும். 4) Relevant example — task-க்கு தொடர்புடைய example. Few-shot Prompting format: "Input: ... Output: ... Input: ... Output: ... Input: [new] Output:" — AI புதிய input-க்கு output தரும். Few-shot-ன் நன்மை: துல்லியம் அதிகம், சிக்கலான task-க்கு ஏற்றது, pattern clear. தீமை: அதிக token (செலவு), நீண்ட prompt, example selection கடினம். உதாரணம் — Email Classification: "Classify email as work, personal, spam. Email: Team meeting at 3pm → work. Email: Happy birthday! → personal. Email: Buy now, 90% off → spam. Email: Project deadline extended → ?" — AI "work" என பதில் தரும். Few-shot-ல் example எண்ணிக்கை: 2-5 பொதுவானது. அதிகப்படியான example AI-ஐ குழப்பலாம். முக்கியம்: example-கள் consistent format-ல் இருக்க வேண்டும்.',
      explanation: [
        'Few-shot Prompting — AI-க்கு 2-5 example கொடுத்து pattern கற்றுக்கொண்டு task செய்ய சொல்லுதல்.',
        'AI example-களில் input → output pattern புரிந்துகொண்டு புதிய input-க்கு output தரும்.',
        'நல்ல example: Diverse (வெவ்வேறு வகை), Balanced (சமமான), Clear (தெளிவான), Relevant.',
        'Format: "Input: ... Output: ..." — consistent format முக்கியம்.',
        'நன்மை: துல்லியம் அதிகம், சிக்கலான task-க்கு ஏற்றது.',
        'தீமை: அதிக token (செலவு), நீண்ட prompt, example selection கடினம்.',
      ],
      examples: [
        { title: 'Few-shot — Email Classification', content: 'Prompt: "Classify email. Email: Team meeting at 3pm → work. Email: Happy birthday friend! → personal. Email: Win iPhone now, click here → spam. Email: Submit report by Friday → ?" AI "work" என classify செய்யும். மூன்று example pattern-ஐ AI புரிந்துகொண்டது.' },
        { title: 'Few-shot — Code Comment', content: 'Prompt: "Generate comment for code. Code: x = 5 → Comment: # variable x assign. Code: print(name) → Comment: # print name variable. Code: for i in range(10): → ?" AI "# loop 0 to 9" போன்ற comment தரும்.' },
      ],
      codeExamples: [],
      practice: [
        'Few-shot prompting-ஐ பயன்படுத்தி 3 category classification task செய்யவும்.',
        'வெவ்வேறு எண்ணிக்கை example (2, 3, 5) கொடுத்து துல்லியம் ஒப்பிடவும்.',
        'ஒரு translation task-க்கு Few-shot prompt எழுதவும்.',
      ],
      assignment: 'Few-shot prompting-ஐ பயன்படுத்தி ஒரு text summarization task செய்து, example selection-ன் முக்கியத்துவத்தை விளக்கவும்.',
      interviewQuestions: [
        'Few-shot Prompting என்றால் என்ன?',
        'நல்ல example தேர்வு செய்வது எப்படி?',
        'Few-shot Prompting-ன் நன்மை தீமை யாவை?',
      ],
      faqs: [
        { q: 'Few-shot-ல் example format ஏன் consistent ஆக இருக்க வேண்டும்?', a: 'AI pattern புரிந்துகொள்ள format தெளிவாக இருக்க வேண்டும். ஒரு example "Input: Output:" என்றால், மற்றவையும் அதே format-ல் இருக்க வேண்டும். இல்லையெனில் AI குழப்பமடையும்.' },
        { q: 'Few-shot-ல் example அதிகம் கொடுத்தல் என்ன?', a: 'அதிக example = அதிக துல்லியம், ஆனால் அதிக token (செலவு) மற்றும் AI குழப்பம். பொதுவாக 2-5 example போதுமானது. அதற்கு மேல் diminishing returns.' },
        { q: 'Few-shot vs Fine-tuning வேறுபாடு என்ன?', a: 'Few-shot — prompt-ல் example கொடுத்து task. Fine-tuning — model-ஐ புதிய data-வில் train செய்தல். Few-shot எளிது, ஆனால் Fine-tuning அதிக துல்லியம்.' },
      ],
      summary:
        'Few-shot Prompting என்பது AI-க்கு 2-5 example கொடுத்து pattern கற்றுக்கொண்டு task செய்ய சொல்லுதல். நல்ல example: Diverse, Balanced, Clear, Relevant. Format consistent ஆக இருக்க வேண்டும். நன்மை: துல்லியம் அதிகம், சிக்கலான task-க்கு ஏற்றது. தீமை: அதிக token, நீண்ட prompt. பொதுவாக 2-5 example போதுமானது.',
      keyPoints: [
        'Few-shot Prompting — 2-5 example கொடுத்து pattern கற்றுக்கொண்டு task செய்தல்',
        'AI example-களில் input → output pattern புரிந்துகொள்ளும்',
        'நல்ல example: Diverse, Balanced, Clear, Relevant',
        'Format consistent — "Input: ... Output: ..." ஒரே வடிவம்',
        'நன்மை: துல்லியம் அதிகம். தீமை: அதிக token, செலவு',
      ],
    },
    {
      number: 6,
      title: 'Chain of Thought',
      titleEn: 'Chain of Thought',
      introduction:
        'Chain of Thought (CoT) என்பது AI-ஐ step-by-step யோசிக்க செய்து பதில் பெறும் முறை. கணிதம், logic, reasoning பிரச்சினைகளுக்கு இது மிக உபயோகம். இந்த பாடத்தில் Chain of Thought prompting கற்போம்.',
      objectives: [
        'Chain of Thought prompting என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Step-by-step reasoning prompt எழுத கற்க',
        'CoT எப்போது பயன்படுத்துவது என்பதை அறிய',
      ],
      notes:
        'Chain of Thought (CoT) prompting என்பது AI-ஐ step-by-step யோசிக்க செய்து பதில் பெறும் முறை. சாதாரண prompt-ல் AI நேரடியாக பதில் தரும். CoT-ல் AI ஒவ்வொரு step-உம் யோசித்து, reasoning காட்டி, இறுதி பதில் தரும். இது கணிதம், logic puzzle, reasoning பிரச்சினைகளுக்கு மிக உபயோகம். CoT-ன் இரண்டு வகை: 1) Zero-shot CoT: prompt-ல் "Let us think step by step" என சேர்த்தால் AI தானாக step-by-step யோசிக்கும். உதாரணம்: "ஒரு கடையில் 50 apple உள்ளது. 20 விற்றது, 10 கெட்டுபோனது. எஞ்சியது எவ்வளவு? Let us think step by step." — AI: "Step 1: 50 apple. Step 2: 20 விற்றது → 50-20=30. Step 3: 10 கெட்டுபோனது → 30-10=20. பதில்: 20 apple." 2) Few-shot CoT: example-களில் step-by-step reasoning காட்டி, AI அதே pattern-ல் யோசிக்க செய்தல். உதாரணம்: "Problem: 5+3=? Step 1: 5+3=8. Answer: 8. Problem: 10-4=? Step 1: 10-4=6. Answer: 6. Problem: 7×2=? " — AI step-by-step யோசித்து "Step 1: 7×2=14. Answer: 14" தரும். CoT-ன் நன்மை: துல்லியம் அதிகம், reasoning புரியும், தவறு இருந்தால் எங்கு என்று தெரியும். தீமை: அதிக token (நீண்ட பதில்), நேரம் அதிகம். CoT எப்போது பயன்படுத்துவது? கணிதம், logic, multi-step reasoning, complex problem. எளிய question (translation, definition) — CoT தேவையில்லை. CoT phrase-கள்: "Let us think step by step", "Think through this carefully", "Break down the problem".',
      explanation: [
        'Chain of Thought (CoT) — AI-ஐ step-by-step யோசிக்க செய்து பதில் பெறுதல்.',
        'Zero-shot CoT — "Let us think step by step" என சேர்த்தால் AI தானாக step-by-step யோசிக்கும்.',
        'Few-shot CoT — example-களில் step-by-step reasoning காட்டி AI அதே pattern-ல் யோசிக்க செய்தல்.',
        'நன்மை: துல்லியம் அதிகம், reasoning புரியும், தவறு இடம் தெரியும்.',
        'தீமை: அதிக token (நீண்ட பதில்), நேரம் அதிகம்.',
        'CoT பயன்பாடு: கணிதம், logic, multi-step reasoning, complex problem.',
      ],
      examples: [
        { title: 'Zero-shot CoT — Math', content: 'Prompt: "ஒரு கடையில் 100 chocolate உள்ளது. காலையில் 30 விற்றது, மாலையில் 25 விற்றது. எஞ்சியது எவ்வளவு? Let us think step by step." AI: "Step 1: 100 chocolate. Step 2: காலை 30 விற்பனை → 100-30=70. Step 3: மாலை 25 விற்பனை → 70-25=45. பதில்: 45 chocolate."' },
        { title: 'Few-shot CoT — Logic', content: 'Prompt: "Q: ஒரு மனிதனுக்கு 3 மகன். ஒவ்வொரு மகனுக்கும் 2 சகோதரி. மொத்தம் எத்தனை பிள்ளை? A: Step 1: 3 மகன். Step 2: ஒவ்வொரு மகனுக்கும் 2 சகோதரி, ஆனால் அதே 2 சகோதரி அனைவருக்கும். Step 3: 3 மகன் + 2 மகள் = 5. பதில்: 5. Q: 5 பேருந்து, ஒவ்வொன்றில் 10 பயணி. 2 பேருந்து பழுது. மொத்த பயணி எத்தனை? A:" AI step-by-step யோசித்து "Step 1: 5 பேருந்து, 2 பழுது → 3 ஓடும். Step 2: 3×10=30. பதில்: 30" தரும்.' },
      ],
      codeExamples: [],
      practice: [
        'ஒரு கணித பிரச்சினைக்கு Zero-shot CoT prompt எழுதவும்.',
        'ஒரு logic puzzle-க்கு Few-shot CoT prompt எழுதவும்.',
        'CoT இல்லாமல் மற்றும் CoT உடன் பதில் ஒப்பிடவும்.',
      ],
      assignment: 'Chain of Thought prompting-ஐ பயன்படுத்தி 3 வெவ்வேறு reasoning பிரச்சினைகள் தீர்க்கவும். ஒவ்வொன்றிற்கும் step-by-step reasoning பதிவு செய்யவும்.',
      interviewQuestions: [
        'Chain of Thought prompting என்றால் என்ன?',
        'Zero-shot CoT மற்றும் Few-shot CoT வேறுபாடு என்ன?',
        'CoT எப்போது பயன்படுத்த வேண்டும், எப்போது தேவையில்லை?',
      ],
      faqs: [
        { q: '"Let us think step by step" ஏன் வேலை செய்கிறது?', a: 'AI-ன் training data-வில் step-by-step reasoning text உள்ளது. இந்த phrase AI-ஐ அந்த pattern-ஐ activate செய்து, reasoning step-கள் உருவாக்க தூண்டுகிறது.' },
        { q: 'CoT எல்லா task-க்கும் நல்லதா?', a: 'இல்லை. எளிய task (translation, definition, summary) — CoT தேவையில்லை, நேரம் வீண். கணிதம், logic, multi-step reasoning — CoT துல்லியம் அதிகரிக்கும்.' },
        { q: 'CoT-ல் AI தவறு செய்தால் எப்படி தெரியும்?', a: 'CoT-ல் reasoning step-கள் காட்டப்படும். ஒரு step தவறு எனில், அங்கு தவறு என்று பார்த்து திருத்தலாம். நேரடி பதில் இல்லை எனில் தவறு எங்கு என்று தெரியாது.' },
      ],
      summary:
        'Chain of Thought (CoT) prompting என்பது AI-ஐ step-by-step யோசிக்க செய்து பதில் பெறுதல். Zero-shot CoT — "Let us think step by step" சேர்த்தால் AI தானாக reasoning காட்டும். Few-shot CoT — example-களில் step-by-step reasoning காட்டி AI அதே pattern-ல் யோசிக்க செய்தல். நன்மை: துல்லியம், reasoning புரிதல். தீமை: அதிக token. கணிதம், logic, reasoning-க்கு CoT சிறந்தது.',
      keyPoints: [
        'Chain of Thought (CoT) — AI-ஐ step-by-step யோசிக்க செய்து பதில் பெறுதல்',
        'Zero-shot CoT — "Let us think step by step" என சேர்த்தால் AI தானாக reasoning காட்டும்',
        'Few-shot CoT — example-களில் step-by-step reasoning காட்டி AI அதே pattern-ல் யோசிக்க செய்தல்',
        'நன்மை: துல்லியம் அதிகம், reasoning புரியும், தவறு இடம் தெரியும்',
        'CoT பயன்பாடு: கணிதம், logic, multi-step reasoning, complex problem',
      ],
    },
    {
      number: 7,
      title: 'Prompt Templates',
      titleEn: 'Prompt Templates',
      introduction:
        'Prompt Template என்பது மீண்டும் மீண்டும் பயன்படுத்தக்கூடிய prompt வடிவம். Variables பயன்படுத்தி ஒரே template-ஐ வெவ்வேறு input-க்கு பயன்படுத்தலாம். இந்த பாடத்தில் Prompt Templates மற்றும் variables கற்போம்.',
      objectives: [
        'Prompt Template என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Variables பயன்படுத்தி reusable template உருவாக்க கற்க',
        'Template-ன் நன்மை மற்றும் பயன்பாடு அறிய',
      ],
      notes:
        'Prompt Template என்பது ஒரு fixed prompt structure-ல் variable part-ஐ placeholder ஆக வைத்து, அந்த placeholder-ஐ வெவ்வேறு value-ஆக மாற்றி பயன்படுத்தும் முறை. உதாரணம்: "ஒரு {topic} பற்றி {audience} க்கு {format} வடிவத்தில் எழுது" — இங்கு {topic}, {audience}, {format} எல்லாம் variables. topic="Python", audience="beginner", format="bullet points" என மாற்றினால்: "ஒரு Python பற்றி beginner க்கு bullet points வடிவத்தில் எழுது". Template-ன் நன்மை: 1) Reusable — ஒரே template பல task-க்கு. 2) Consistent — ஒரே format, ஒரே quality. 3) Time-saving — ஒவ்வொரு முறையும் prompt மறு எழுத வேண்டாம். 4) Scalable — API-ல் பல input automate செய்யலாம். Variable syntax: {variable}, {{variable}}, [variable], <variable> — framework பொறுத்து. LangChain framework-ல் {variable} பயன்படுத்தப்படுகிறது. Template design tips: 1) Fixed part — instructions, role, format (மாறாதது). 2) Variable part — topic, input data, audience (மாறும்). 3) Clear placeholder names — {topic} எனில் topic என்று புரியும். 4) Default value — variable இல்லை எனில் default. உதாரண Template — Email Generator: "நீ ஒரு professional email writer. {purpose} க்கான email எழுது. Recipient: {recipient}. Tone: {tone}. Length: {length} வார்த்தைகள்." purpose="meeting request", recipient="manager", tone="formal", length="100" என மாற்றலாம். API-ல் template: prompt = template.replace("{topic}", user_input). இது automation-க்கு முக்கியம்.',
      explanation: [
        'Prompt Template — fixed structure + variable placeholder கொண்ட reusable prompt.',
        'Variables — {topic}, {audience} போன்ற placeholder, வெவ்வேறு value-ஆக மாற்றலாம்.',
        'உதாரணம்: "ஒரு {topic} பற்றி {audience} க்கு {format} வடிவத்தில் எழுது".',
        'நன்மை: Reusable, Consistent, Time-saving, Scalable.',
        'Template design: Fixed part (instructions, role) + Variable part (topic, data).',
        'API-ல் template = prompt.replace("{variable}", value) — automation.',
      ],
      examples: [
        { title: 'Email Generator Template', content: 'Template: "நீ ஒரு professional email writer. {purpose} க்கான email எழுது. Recipient: {recipient}. Tone: {tone}. {length} வார்த்தைகள்." Values: purpose="leave request", recipient="manager", tone="formal", length="80". Result: "நீ ஒரு professional email writer. leave request க்கான email எழுது. Recipient: manager. Tone: formal. 80 வார்த்தைகள்."' },
        { title: 'Summary Template', content: 'Template: "பின்வரும் text-ஐ {length} வார்த்தையில் summarize செய்: {text}" Values: length="50", text="ஒரு நீண்ட article...". ஒரே template பல article-க்கு பயன்படுத்தலாம்.' },
      ],
      codeExamples: [],
      practice: [
        'ஒரு reusable prompt template 3 variables உடன் உருவாக்கவும்.',
        'Email generator template உருவாக்கி 3 வெவ்வேறு input test செய்யவும்.',
        'Summary template உருவாக்கி வெவ்வேறு text-க்கு பயன்படுத்தவும்.',
      ],
      assignment: 'ஒரு Prompt Template உருவாக்கி, அதனை 5 வெவ்வேறு input-க்கு பயன்படுத்தி, template-ன் reusable தன்மையை விளக்கவும்.',
      interviewQuestions: [
        'Prompt Template என்றால் என்ன?',
        'Variables பயன்படுத்துவது ஏன் முக்கியம்?',
        'Prompt Template-ன் நன்மைகள் யாவை?',
      ],
      faqs: [
        { q: 'Variable syntax எது?', a: 'Framework பொறுத்து. LangChain-ல் {variable}, Python f-string-ல் {variable}, சில template-ல் {{variable}} அல்லது [variable]. ஒரே project-ல் consistent syntax பயன்படுத்தவும்.' },
        { q: 'Template-ல் default value கொடுக்கலாமா?', a: 'ஆம். variable value இல்லை எனில் default value பயன்படுத்தலாம். உதாரணம்: tone={tone|formal} — tone இல்லை எனில் formal.' },
        { q: 'Template API-ல் எப்படி பயன்படுத்துவது?', a: 'prompt = template.replace("{variable}", user_input) என மாற்றி, API-க்கு அனுப்பவும். LangChain போன்ற framework-ல் PromptTemplate class உள்ளது.' },
      ],
      summary:
        'Prompt Template என்பது fixed structure + variable placeholder கொண்ட reusable prompt. Variables ({topic}, {audience}) பயன்படுத்தி ஒரே template வெவ்வேறு input-க்கு பயன்படுத்தலாம். நன்மை: Reusable, Consistent, Time-saving, Scalable. Template design: Fixed part (instructions, role) + Variable part (topic, data). API-ல் automation-க்கு template முக்கியம்.',
      keyPoints: [
        'Prompt Template — fixed structure + variable placeholder கொண்ட reusable prompt',
        'Variables ({topic}, {audience}) — வெவ்வேறு value-ஆக மாற்றலாம்',
        'நன்மை: Reusable, Consistent, Time-saving, Scalable',
        'Template design: Fixed part (instructions) + Variable part (topic, data)',
        'API-ல் template = prompt.replace("{variable}", value) — automation',
      ],
    },
    {
      number: 8,
      title: 'Prompt Optimization',
      titleEn: 'Prompt Optimization',
      introduction:
        'Prompt Optimization என்பது AI-ன் parameters (Temperature, top-p) மற்றும் prompt-ஐ சரிசெய்து சிறந்த பதில் பெறும் முறை. இந்த பாடத்தில் Temperature, top-p மற்றும் parameter tuning கற்போம்.',
      objectives: [
        'Temperature, top-p parameters புரிந்துகொள்ள',
        'Parameter tuning மூலம் பதில் கட்டுப்படுத்த கற்க',
        'Prompt optimization முறைகள் அறிய',
      ],
      notes:
        'AI model-களில் பல parameters உள்ளன, அவை பதிலின் தன்மையை மாற்றும். முக்கியமானவை: Temperature, top-p, max tokens, frequency penalty, presence penalty. Temperature (0-2): AI-ன் பதிலின் randomness கட்டுப்படுத்தும். Temperature 0 — deterministic, ஒரே prompt-க்கு ஒரே பதில். பக்குவமான, predictable பதில். உதாரணம்: math, coding, factual answer. Temperature 0.7 — balanced, சற்று creative. பொதுவான default. Temperature 1.0+ — creative, random, வெவ்வேறு பதில். உதாரணம்: story, poem, brainstorming. top-p (0-1): nucleus sampling. AI பதிலில் எவ்வளவு probability word எடுக்கும். top-p 0.1 — சில word, deterministic. top-p 1.0 — அனைத்து word, random. Temperature vs top-p: இரண்டும் randomness கட்டுப்படுத்தும், ஆனால் வேறுபட்ட வழி. பொதுவாக ஒன்றை மட்டும் மாற்றவும். max tokens: AI பதிலின் அதிகபட்ச நீளம். உதாரணம்: max_tokens=100 எனில் 100 token வரை பதில். frequency penalty (0-2): ஒரே word மீண்டும் வருவது குறைக்க. presence penalty (0-2): புதிய word அதிகம் பயன்படுத்த. Parameter tuning guide: Factual/coding → Temperature 0, top-p 0.1. Creative writing → Temperature 0.7-1.0, top-p 0.9. Balanced → Temperature 0.7, top-p 1.0. Prompt optimization: 1) Iterative — ஒரே prompt மீண்டும் மீண்டும் சரிசெய்தல். 2) A/B testing — இரண்டு prompt compare. 3) Parameter experiment — வெவ்வேறு Temperature test. 4) Output evaluation — பதில் quality check. API-ல் parameter: openai.ChatCompletion.create(model="gpt-4", temperature=0.7, max_tokens=100).',
      explanation: [
        'Temperature (0-2) — AI பதிலின் randomness கட்டுப்படுத்தும். 0=deterministic, 1+=creative.',
        'top-p (0-1) — nucleus sampling, எவ்வளவு probability word எடுக்கும்.',
        'max tokens — AI பதிலின் அதிகபட்ச நீளம்.',
        'Factual/coding → Temperature 0. Creative → Temperature 0.7-1.0.',
        'Prompt optimization: Iterative, A/B testing, Parameter experiment, Output evaluation.',
        'Temperature vs top-p — இரண்டும் randomness, ஒன்றை மட்டும் மாற்றவும்.',
      ],
      examples: [
        { title: 'Temperature 0 — Coding', content: 'Prompt: "Python list sort function எழுது." Temperature 0 — AI ஒரே சரியான function தரும்: "sorted_list = sorted(my_list)". ஒவ்வொரு முறையும் ஒரே பதில். Coding-க்கு Temperature 0 சிறந்தது.' },
        { title: 'Temperature 0.9 — Story', content: 'Prompt: "ஒரு குட்டி பூனை பற்றி சிறு கதை எழுது." Temperature 0.9 — AI ஒவ்வொரு முறையும் வெவ்வேறு creative கதை தரும். Creative writing-க்கு Temperature 0.7-1.0 ஏற்றது.' },
      ],
      codeExamples: [],
      practice: [
        'ஒரே prompt-க்கு Temperature 0, 0.7, 1.0 பயன்படுத்தி பதில் ஒப்பிடவும்.',
        'ஒரு coding task-க்கு Temperature 0 பயன்படுத்தி பதில் பார்க்கவும்.',
        'ஒரு creative writing task-க்கு Temperature 0.9 பயன்படுத்தி பதில் பார்க்கவும்.',
      ],
      assignment: 'ஒரே task-க்கு 3 வெவ்வேறு Temperature (0, 0.7, 1.0) பயன்படுத்தி, பதில்களின் வேறுபாடு ஆராய்ந்து, எந்த Temperature சிறந்தது என முடிவெடுக்கவும்.',
      interviewQuestions: [
        'Temperature parameter என்றால் என்ன?',
        'Temperature மற்றும் top-p வேறுபாடு என்ன?',
        'Prompt optimization முறைகள் யாவை?',
      ],
      faqs: [
        { q: 'Temperature 0 எப்போது பயன்படுத்துவது?', a: 'Factual answer, coding, math, data extraction — துல்லியம் முக்கியம். Temperature 0 = deterministic, ஒரே பதில். creative task-க்கு Temperature 0 பயன்படுத்த வேண்டாம்.' },
        { q: 'Temperature மற்றும் top-p இரண்டையும் மாற்றலாமா?', a: 'பொதுவாக ஒன்றை மட்டும் மாற்றவும். இரண்டையும் மாற்றினால் கட்டுப்பாடு கடினம். OpenAI பொதுவாக Temperature மாற்றி top-p 1.0 வைக்க பரிந்துரைக்கிறது.' },
        { q: 'max tokens எவ்வளவு கொடுக்க வேண்டும்?', a: 'task பொறுத்து. சிறிய பதில் — 100-200 tokens. கட்டுரை — 500-1000 tokens. அதிக max tokens = அதிக செலவு. தேவையான அளவு மட்டும்.' },
      ],
      summary:
        'Prompt Optimization என்பது AI parameters (Temperature, top-p) மற்றும் prompt சரிசெய்து சிறந்த பதில் பெறுதல். Temperature (0-2) — randomness கட்டுப்பாடு: 0=deterministic, 1+=creative. top-p — nucleus sampling. Factual/coding → Temperature 0. Creative → Temperature 0.7-1.0. Prompt optimization: Iterative, A/B testing, Parameter experiment. ஒன்றை மட்டும் மாற்றவும்.',
      keyPoints: [
        'Temperature (0-2) — randomness கட்டுப்பாடு: 0=deterministic, 1+=creative',
        'top-p (0-1) — nucleus sampling, எவ்வளவு probability word',
        'Factual/coding → Temperature 0. Creative → Temperature 0.7-1.0',
        'max tokens — பதிலின் அதிகபட்ச நீளம், செலவு கட்டுப்பாடு',
        'Prompt optimization: Iterative, A/B testing, Parameter experiment',
      ],
    },
    {
      number: 9,
      title: 'பொது தவறுகள்',
      titleEn: 'Common Mistakes',
      introduction:
        'Prompt Engineering-ல் பொதுவாக செய்யும் தவறுகள் உள்ளன. இவற்றை தவிர்ப்பது சிறந்த பதில் பெற உதவும். இந்த பாடத்தில் common mistakes மற்றும் அவற்றை தவிர்க்கும் முறை கற்போம்.',
      objectives: [
        'Prompt Engineering-ல் பொதுவான தவறுகள் அறிய',
        'ஒவ்வொரு தவறையும் எப்படி தவிர்ப்பது என்பதை கற்க',
        'சிறந்த prompt எழுதும் திறன் மேம்படுத்த',
      ],
      notes:
        'Prompt Engineering-ல் பொதுவாக 8 தவறுகள் செய்யப்படுகின்றன. 1) மிகவும் பொதுவான Prompt: "என்ன சொல்லு" போன்ற prompt. AI என்ன வேண்டும் என்று தெரியாமல் பொதுவான பதில் தரும். தீர்வு: specific, clear instructions கொடுக்கவும். 2) Ambiguous Instructions: "good" என்றால் என்ன? AI-க்கு unclear. தீர்வு: "good = rating above 4 stars" என define செய்யவும். 3) ஒரே prompt-ல் பல கேள்வி: AI குழப்பம், ஒன்றை விட்டுவிடலாம். தீர்வு: ஒரு prompt ஒரு கேள்வி. 4) Context இல்லாமல்: audience, purpose இல்லை. AI பொதுவான பதில். தீர்வு: role, audience, context கொடுக்கவும். 5) Format குறிப்பிடாமல்: AI random format-ல் பதில். தீர்வு: "bullet points", "table", "JSON" என format குறிப்பிடவும். 6) தவறான Temperature: creative task-க்கு Temperature 0, factual-க்கு Temperature 1.0. தீர்வு: task-க்கு ஏற்ற Temperature. 7) Hallucination உதற பார்க்காமல்: AI தவறான தகவல் தரலாம். தீர்வு: "I do not know" என்றால் அப்படியே ஏற்கவும், verify செய்யவும். 8) Iteration இல்லாமல்: ஒரே prompt-ல் perfect பதில் எதிர்பார்ப்பது. தீர்வு: மீண்டும் மீண்டும் prompt சரிசெய்யவும். Hallucination: AI தவறான, உண்மையில்லாத தகவல் தருவது. உதாரணம்: AI இல்லாத book reference தரலாம். தீர்வு: source verify, "If unsure, say I do not know" என prompt-ல் சேர்க்கவும். நல்ல prompt engineer = mistakes தெரிந்தவன், அவற்றை தவிர்ப்பவன்.',
      explanation: [
        'மிகவும் பொதுவான Prompt — specific, clear instructions கொடுக்கவும்.',
        'Ambiguous Instructions — "good" போன்ற வார்த்தை define செய்யவும்.',
        'ஒரே prompt-ல் பல கேள்வி — ஒரு prompt ஒரு கேள்வி.',
        'Context இல்லாமல் — role, audience, context கொடுக்கவும்.',
        'Format குறிப்பிடாமல் — "bullet points", "table" என format குறிப்பிடவும்.',
        'Hallucination — AI தவறான தகவல். verify செய்யவும், "If unsure, say I do not know" சேர்க்கவும்.',
      ],
      examples: [
        { title: 'Ambiguous — "Good" என்றால் என்ன?', content: 'தவறு: "good movies recommend செய்" — "good" என்றால் என்ன? rating, review, personal? தீர்வு: "IMDb rating 8+ உள்ள Tamil movies 5 recommend செய்" — "good" define செய்யப்பட்டது.' },
        { title: 'Hallucination — இல்லாத Reference', content: 'AI "Python Programming by John Smith, Chapter 5" என reference தரலாம். ஆனால் அந்த book இல்லை. தீர்வு: "Only use real, verifiable sources. If unsure, say I do not know" என prompt-ல் சேர்க்கவும். AI "I do not know" தரும்.' },
      ],
      codeExamples: [],
      practice: [
        'ஒரு தவறான prompt எடுத்துக்கொண்டு, அதன் தவறுகளை கண்டறிந்து சரிசெய்யவும்.',
        'Hallucination உதாரணம் ஒன்றை AI-ல் கண்டறிந்து, அதை தவிர்க்கும் prompt எழுதவும்.',
        '5 common mistakes பட்டியலிட்டு, ஒவ்வொன்றிற்கும் தீர்வு எழுதவும்.',
      ],
      assignment: 'ஒரு மோசமான prompt எடுத்துக்கொண்டு, அதில் உள்ள 3 தவறுகளை கண்டறிந்து, ஒவ்வொன்றையும் சரிசெய்து, மேம்படுத்திய prompt எழுதவும்.',
      interviewQuestions: [
        'Prompt Engineering-ல் பொதுவான தவறுகள் யாவை?',
        'Hallucination என்றால் என்ன? எப்படி தவிர்ப்பது?',
        'Ambiguous instructions பிரச்சினை என்ன? தீர்வு என்ன?',
      ],
      faqs: [
        { q: 'AI தவறான தகவல் (hallucination) ஏன் தருகிறது?', a: 'AI பதில் உருவாக்கும் model — உண்மை தெரியாவிட்டால் plausible பதில் உருவாக்கும். அதனால் இல்லாத reference, தவறான fact தரலாம். verify செய்ய வேண்டும்.' },
        { q: 'ஒரு prompt-ல் பல கேள்வி ஏன் பிரச்சினை?', a: 'AI ஒரே நேரத்தில் பல task handle கடினம். ஒன்றை விட்டுவிடலாம், அல்லது குழப்பமான பதில். ஒவ்வொரு கேள்வியாக தனித்தனியாக கேட்கவும்.' },
        { q: 'Format குறிப்பிடாவிட்டால் என்ன?', a: 'AI random format-ல் பதில் தரும் — paragraph, list, கலவையாக. "bullet points", "JSON", "table" என format குறிப்பிட்டால் AI அதே format-ல் பதில் தரும்.' },
      ],
      summary:
        'Prompt Engineering-ல் பொதுவான தவறுகள்: மிகவும் பொதுவான prompt, ambiguous instructions, ஒரே prompt-ல் பல கேள்வி, context இல்லாமல், format குறிப்பிடாமல், தவறான Temperature, hallucination, iteration இல்லாமல். தீர்வு: specific prompt, define terms, ஒரு prompt ஒரு கேள்வி, context + role, format குறிப்பிடு, verify, iterate. நல்ல prompt engineer = mistakes தெரிந்தவன்.',
      keyPoints: [
        'மிகவும் பொதுவான prompt — specific, clear instructions கொடுக்கவும்',
        'Ambiguous instructions — terms define செய்யவும்',
        'ஒரு prompt ஒரு கேள்வி, context + role + format குறிப்பிடவும்',
        'Hallucination — AI தவறான தகவல், verify செய்யவும்',
        'Iteration — மீண்டும் மீண்டும் prompt சரிசெய்யவும்',
      ],
    },
    {
      number: 10,
      title: 'Prompt சிறந்த முறைகள்',
      titleEn: 'Best Practices',
      introduction:
        'Prompt Engineering-ல் சிறந்த முறைகள் (best practices) மற்றும் advanced techniques கற்போம். இவை professional level prompt எழுத உதவும். இந்த பாடத்தில் best practices மற்றும் advanced techniques கற்போம்.',
      objectives: [
        'Prompt Engineering best practices கற்க',
        'Advanced techniques (Self-Consistency, Tree of Thoughts) அறிய',
        'Professional level prompt எழுதும் திறன் மேம்படுத்த',
      ],
      notes:
        'Prompt Engineering-ல் சிறந்த முறைகள் (best practices) மற்றும் advanced techniques. Best Practices: 1) Be Specific — என்ன, எவ்வளவு, எப்படி எல்லாம் clear. 2) Provide Context — role, audience, purpose. 3) Use Examples — Few-shot example கொடுக்கவும். 4) Specify Format — bullet, table, JSON, paragraph. 5) Iterate — மீண்டும் மீண்டும் சரிசெய்யவும். 6) Test & Evaluate — பல prompt compare, best தேர்வு. 7) Use Delimiters — """ அல்லது --- ஆல் input separate. 8) Break Complex Tasks — பெரிய task-ஐ சிறிய step-ஆக பிரிக்கவும். 9) Ask for Reasoning — "think step by step" Chain of Thought. 10) Set Constraints — word limit, tone, style. Advanced Techniques: 1) Self-Consistency — ஒரே prompt-ஐ பல முறை run செய்து, majority answer எடுக்கவும். கணித, logic-ல் துல்லியம் அதிகரிக்கும். 2) Tree of Thoughts (ToT) — பல reasoning path explore செய்து, best path தேர்வு. சிக்கலான problem-க்கு ஏற்றது. 3) ReAct (Reasoning + Acting) — AI reasoning செய்து, tool use செய்து, observe செய்து பதில். 4) Prompt Chaining — ஒரு prompt-ன் output அடுத்த prompt-ன் input. பெரிய workflow-க்கு ஏற்றது. உதாரணம்: Prompt 1: summarize → Prompt 2: translate → Prompt 3: format. 5) Meta-prompting — AI-க்கு prompt எழுத சொல்லுதல். "இந்த task-க்கு சிறந்த prompt எழுது" என கேட்கலாம். 6) Negative Prompting — "இதை செய்யாதே" என குறிப்பிடவும். உதாரணம்: "Do not use jargon, do not exceed 100 words". Professional tips: Version control — prompt-ஐ track செய்யவும். Documentation — prompt purpose, parameters document. Testing suite — prompt test automate. Monitoring — production-ல் prompt performance track.',
      explanation: [
        'Best Practices: Specific, Context, Examples, Format, Iterate, Test, Delimiters, Break tasks, Reasoning, Constraints.',
        'Self-Consistency — ஒரே prompt பல முறை run, majority answer. கணித, logic துல்லியம்.',
        'Tree of Thoughts (ToT) — பல reasoning path explore, best path தேர்வு.',
        'ReAct — Reasoning + Acting + Observing, tool use உடன் பதில்.',
        'Prompt Chaining — ஒரு prompt output → அடுத்த prompt input. பெரிய workflow.',
        'Meta-prompting — AI-க்கு prompt எழுத சொல்லுதல். Negative prompting — "இதை செய்யாதே".',
      ],
      examples: [
        { title: 'Prompt Chaining — Translate Workflow', content: 'Step 1: "இந்த Tamil text-ஐ English-ல் translate செய்: {text}". Step 2: "இந்த English text-ஐ formal tone-ல் rewrite செய்: {translated}". Step 3: "இந்த text-ஐ email format-ல் மாற்று: {rewritten}". ஒவ்வொரு step-ன் output அடுத்த step-ன் input.' },
        { title: 'Self-Consistency — Math', content: 'Prompt: "15×12=? Let us think step by step." இந்த prompt-ஐ 5 முறை run செய்யவும். 4 முறை "180" என பதில், 1 முறை "175". Majority answer = 180. Self-consistency துல்லியம் அதிகரிக்கும்.' },
      ],
      codeExamples: [],
      practice: [
        'Prompt Chaining-ஐ பயன்படுத்தி 3-step workflow உருவாக்கவும்.',
        'Self-Consistency technique-ஐ ஒரு கணித பிரச்சினைக்கு பயன்படுத்தவும்.',
        'Meta-prompting — AI-க்கு ஒரு task-க்கு prompt எழுத சொல்லி பார்க்கவும்.',
      ],
      assignment: 'ஒரு complex task எடுத்துக்கொண்டு, Prompt Chaining அல்லது Self-Consistency advanced technique பயன்படுத்தி தீர்க்கவும். ஒவ்வொரு step-உம் document செய்யவும்.',
      interviewQuestions: [
        'Prompt Engineering best practices யாவை?',
        'Self-Consistency மற்றும் Tree of Thoughts வேறுபாடு என்ன?',
        'Prompt Chaining எப்படி வேலை செய்கிறது?',
      ],
      faqs: [
        { q: 'Self-Consistency ஏன் துல்லியம் அதிகரிக்கிறது?', a: 'AI ஒவ்வொரு முறையும் சற்று வெவ்வேறு reasoning path எடுக்கும். பல முறை run செய்து majority answer எடுத்தால், தவறான path ஒன்று ஒன்று மட்டும் இருந்தால் அது புறக்கணிக்கப்படும்.' },
        { q: 'Prompt Chaining எப்போது பயன்படுத்துவது?', a: 'பெரிய, multi-step task — translate + summarize + format போன்ற. ஒரே prompt-ல் செய்தால் AI குழப்பம். ஒவ்வொரு step-ஆக பிரித்தால் துல்லியம் அதிகம்.' },
        { q: 'Meta-prompting என்றால் என்ன?', a: 'AI-க்கே prompt எழுத சொல்லுதல். "இந்த task-க்கு சிறந்த prompt எழுது" என கேட்டால், AI ஒரு நல்ல prompt தரும். அதை பயன்படுத்தலாம் அல்லது refine செய்யலாம்.' },
      ],
      summary:
        'Prompt Engineering best practices: Specific, Context, Examples, Format, Iterate, Test, Delimiters, Break tasks, Reasoning, Constraints. Advanced techniques: Self-Consistency (majority answer), Tree of Thoughts (best path), ReAct (reasoning + tool), Prompt Chaining (step-by-step workflow), Meta-prompting (AI writes prompt), Negative prompting (avoid). Professional tips: version control, documentation, testing, monitoring. இவை professional level prompt எழுத உதவும்.',
      keyPoints: [
        'Best Practices: Specific, Context, Examples, Format, Iterate, Test, Delimiters',
        'Self-Consistency — ஒரே prompt பல முறை run, majority answer',
        'Tree of Thoughts — பல reasoning path explore, best path தேர்வு',
        'Prompt Chaining — ஒரு prompt output → அடுத்த prompt input',
        'Meta-prompting — AI-க்கு prompt எழுத சொல்லுதல்',
      ],
    },
  ],
};

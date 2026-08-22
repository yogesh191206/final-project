import type { CourseSeed } from '@/data/lessonTypes';

export const aiIntroSeed: CourseSeed = {
  courseId: 'ai-intro',
  lessons: [
    {
      number: 1,
      title: 'AI என்றால் என்ன',
      titleEn: 'What is AI',
      introduction:
        'Artificial Intelligence (AI) என்பது கணினிகளை மனிதர்களைப் போல சிந்திக்கவும், கற்கவும், முடிவெடுக்கவும் செய்யும் தொழில்நுட்பம். இந்த பாடத்தில் AI-ன் அடிப்படையை எளிய தமிழில் கற்போம்.',
      objectives: [
        'Artificial Intelligence என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'AI-ன் அடிப்படை கருத்துகளை கற்க',
        'AI எங்கெங்கு பயன்படுகிறது என்பதை அறிய',
      ],
      notes:
        'Artificial Intelligence (AI) என்பது மனித நுண்ணறிவை (intelligence) கணினிகளில் உருவாக்கும் தொழில்நுட்பம். ஒரு மனிதன் கற்பது, புரிந்துகொள்வது, முடிவெடுப்பது, பேசுவது — இவை அனைத்தையும் கணினியால் செய்ய முடியுமா என்பதுதான் AI-ன் அடிப்படை கேள்வி. AI என்பது ஒரு பெரிய குடை (umbrella) போன்றது. அதற்குள் Machine Learning, Deep Learning, Natural Language Processing, Computer Vision போன்ற பல துணை துறைகள் உள்ளன. AI-ன் முக்கிய நோக்கம்: கணினிகளை அனுபவத்திலிருந்து கற்கச் செய்வது, மனித உதவியின்றி பணிகளை செய்யச் செய்வது, மற்றும் புதிய சூழ்நிலைகளில் பொருத்தமான முடிவுகளை எடுக்கச் செய்வது. உதாரணமாக, நம் மொபைலில் உள்ள voice assistant (Google Assistant, Siri) நம் குரலை புரிந்துகொண்டு பதிலளிக்கிறது — இது AI-ன் ஒரு எளிய பயன்பாடு. AI-க்கு தரவு (data) தேவை. அதிகமான data கொடுத்தால், AI மேலும் நன்றாக கற்றுக்கொள்ளும்.',
      explanation: [
        'AI என்பது மனித intelligence-ஐ கணினியில் உருவாக்கும் முயற்சி.',
        'AI-ன் கீழ் Machine Learning, Deep Learning, NLP, Computer Vision போன்ற துறைகள் வருகின்றன.',
        'AI தரவிலிருந்து (data) கற்றுக்கொள்கிறது — அதிக data = சிறந்த கற்றல்.',
        'AI பயன்பாடுகள்: voice assistant, recommendation system, self-driving car, spam filter.',
      ],
      examples: [
        { title: 'Voice Assistant', content: 'Google Assistant, Siri, Alexa போன்றவை நம் குரலை புரிந்துகொண்டு பதிலளிக்கின்றன. இது AI-ன் அடிப்படை பயன்பாடு.' },
        { title: 'Recommendation System', content: 'YouTube, Netflix நமக்கு பிடித்த வீடியோக்களை பரிந்துரைக்கின்றன. இது AI மூலம் நம் விருப்பங்களை கற்றுக்கொள்வதால் நடக்கிறது.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# AI-ன் எளிய உதாரணம்: எண்களை வகைப்படுத்துதல்
# ஒரு எண் even  அல்லது odd என்பதை கண்டறியும் எளிய AI rule

def check_even_odd(number):
    if number % 2 == 0:
        return "Even (இரட்டை)"
    else:
        return "Odd (ஒற்றை)"

result = check_even_odd(10)
print(result)  # Even (இரட்டை)`,
          output: 'Even (இரட்டை)',
        },
      ],
      practice: [
        'AI என்றால் என்ன என்பதை உங்கள் சொற்களில் எழுதவும்.',
        'நீங்கள் தினமும் பயன்படுத்தும் AI பயன்பாடுகளை பட்டியலிடவும்.',
      ],
      assignment: 'AI என்றால் என்ன, அதன் பயன்பாடுகள் என்ன என்பதை 10 வரிகளில் விளக்கவும்.',
      interviewQuestions: [
        'Artificial Intelligence என்றால் என்ன?',
        'AI மற்றும் சாதாரண programming-ன் வேறுபாடு என்ன?',
        'AI-ன் முக்கிய பயன்பாடுகள் யாவை?',
      ],
      faqs: [
        { q: 'AI மற்றும் சாதாரண program-ன் வேறுபாடு என்ன?', a: 'சாதாரண program-ல் ஒவ்வொரு படியும் நாமே எழுதுவோம். AI-ல் கணினி data-லிருந்து தானாக கற்றுக்கொள்ளும்.' },
        { q: 'AI-க்கு ஏன் அதிக data தேவை?', a: 'AI data-லிருந்து கற்றுக்கொள்கிறது. அதிக data = சிறந்த கற்றல். குறைவான data = தவறான முடிவுகள்.' },
      ],
      summary:
        'Artificial Intelligence என்பது கணினிகளை மனிதர்களைப் போல சிந்திக்கவும், கற்கவும் செய்யும் தொழில்நுட்பம். AI-ன் கீழ் Machine Learning, Deep Learning போன்ற துறைகள் வருகின்றன. AI தரவிலிருந்து கற்றுக்கொள்கிறது.',
      keyPoints: [
        'AI = Artificial Intelligence — மனித நுண்ணறிவை கணினியில் உருவாக்குதல்',
        'AI ஒரு பெரிய குடை — கீழ் ML, DL, NLP, Computer Vision வரும்',
        'AI தரவிலிருந்து (data) கற்றுக்கொள்கிறது',
        'பயன்பாடுகள்: voice assistant, recommendation, self-driving car, spam filter',
      ],
    },
    {
      number: 2,
      title: 'AI வரலாறு',
      titleEn: 'History of AI',
      introduction:
        'AI ஒரு புதிய கருத்து அல்ல — 1950-களிலிருந்தே இது உருவாகி வருகிறது. இந்த பாடத்தில் AI-ன் வரலாற்றையும் முக்கிய மைல்கல்களையும் கற்போம்.',
      objectives: [
        'AI-ன் வரலாற்றை கற்க',
        'Alan Turing மற்றும் Dartmouth Conference பற்றி அறிய',
        'AI Winter மற்றும் AI-ன் மறுமலர்ச்சியை புரிந்துகொள்ள',
      ],
      notes:
        'AI-ன் வரலாறு 1950-களில் தொடங்குகிறது. 1950-ல் Alan Turing "Computing Machinery and Intelligence" என்ற கட்டுரையை எழுதினார். அதில் "கணினிகள் சிந்திக்க முடியுமா?" என்ற கேள்வியை எழுப்பினார். Turing Test என்ற கருத்தையும் அறிமுகப்படுத்தினார் — ஒரு கணினி மனிதனுடன் உரையாடும்போது, மற்றொரு மனிதனால் அதை கணினி என்று அடையாளம் காண முடியாவிட்டால், அந்த கணினி intelligence கொண்டது என்று கருதலாம். 1956-ல் Dartmouth Conference நடைபெற்றது — இதுதான் "Artificial Intelligence" என்ற சொல் உருவான இடம். John McCarthy இந்த சொல்லை முதன்முதலில் பயன்படுத்தினார். 1960-70-களில் AI ஆராய்ச்சி வேகமாக வளர்ந்தது. Expert Systems, Rule-based Systems உருவாக்கப்பட்டன. ஆனால் 1970-80-களில் AI Winter ஏற்பட்டது — நிதி குறைவு, தொழில்நுட்ப வரம்புகள் காரணமாக AI ஆராய்ச்சி மெதுவானது. 1990-2000-களில் Machine Learning வளர்ந்தது. 2012-ல் Deep Learning revolution தொடங்கியது — AlexNet என்ற Neural Network ImageNet போட்டியில் வெற்றி பெற்றது. 2017-ல் Transformer architecture வந்தது. 2022-ல் ChatGPT வெளியாகி AI உலகை மாற்றியது.',
      explanation: [
        '1950: Alan Turing "Computing Machinery and Intelligence" கட்டுரை எழுதினார். Turing Test அறிமுகம்.',
        '1956: Dartmouth Conference — "Artificial Intelligence" சொல் உருவாக்கம். John McCarthy.',
        '1960-70s: Expert Systems, Rule-based Systems காலம்.',
        '1970-80s: AI Winter — நிதி குறைவு, முன்னேற்றம் மெதுவானது.',
        '2012: Deep Learning revolution — AlexNet, ImageNet வெற்றி.',
        '2017: Transformer architecture (Google) — "Attention is All You Need" கட்டுரை.',
        '2022: ChatGPT வெளியீடு — Generative AI காலம் தொடங்கியது.',
      ],
      examples: [
        { title: 'Turing Test', content: 'ஒரு மனிதன் கணினியுடன் உரையாடும்போது, அது கணினி என்று அடையாளம் காண முடியாவிட்டால், அந்த கணினி Turing Test-ஐ தேர்ச்சி பெற்றது.' },
        { title: 'ChatGPT', content: '2022-ல் OpenAI ChatGPT-ஐ வெளியிட்டது. 2 மாதங்களில் 100 மில்லியன் பயனர்களை அடைந்தது — வரலாற்றில் வேகமாக வளர்ந்த தயாரிப்பு.' },
      ],
      codeExamples: [],
      practice: [
        'AI வரலாற்றின் 5 முக்கிய நிகழ்வுகளை பட்டியலிடவும்.',
        'AI Winter என்றால் என்ன என்பதை விளக்கவும்.',
      ],
      assignment: 'AI-ன் வரலாற்றை timeline வடிவில் உருவாக்கவும் (1950 முதல் 2024 வரை).',
      interviewQuestions: [
        'Turing Test என்றால் என்ன?',
        'AI Winter என்றால் என்ன? ஏன் ஏற்பட்டது?',
        'Dartmouth Conference-ன் முக்கியத்துவம் என்ன?',
      ],
      faqs: [
        { q: 'AI Winter ஏன் ஏற்பட்டது?', a: 'அதிக எதிர்பார்ப்பு, குறைவான computing power, நிதி குறைவு — இவை AI Winter-க்கு காரணம்.' },
        { q: 'ChatGPT ஏன் புரட்சி செய்தது?', a: 'ChatGPT மனிதனைப் போல உரையாட முடிந்தது. எளிதாக பயன்படுத்தக்கூடியது. அனைவருக்கும் இலவசம்.' },
      ],
      summary:
        'AI-ன் வரலாறு 1950-ல் Alan Turing-ன் கட்டுரையுடன் தொடங்குகிறது. 1956 Dartmouth Conference-ல் AI சொல் உருவானது. AI Winter-க்குப் பிறகு 2012-ல் Deep Learning revolution வந்தது. 2022-ல் ChatGPT AI உலகை மாற்றியது.',
      keyPoints: [
        '1950: Alan Turing — Turing Test கருத்து',
        '1956: Dartmouth Conference — AI சொல் உருவாக்கம் (John McCarthy)',
        '1970-80s: AI Winter — முன்னேற்றம் மெதுவானது',
        '2012: Deep Learning revolution (AlexNet)',
        '2022: ChatGPT — Generative AI காலம்',
      ],
    },
    {
      number: 3,
      title: 'AI வகைகள்',
      titleEn: 'Types of AI',
      introduction:
        'AI-ஐ மூன்று வகைகளாக பிரிக்கலாம்: Narrow AI, General AI, Super AI. இந்த பாடத்தில் ஒவ்வொன்றையும் விரிவாக கற்போம்.',
      objectives: [
        'Narrow AI, General AI, Super AI வேறுபாடுகளை புரிந்துகொள்ள',
        'ஒவ்வொரு AI வகையின் பயன்பாடுகளை அறிய',
        'நாம் இப்போது எந்த AI காலத்தில் இருக்கிறோம் என்பதை அறிய',
      ],
      notes:
        'AI-ஐ அதன் திறனின் அடிப்படையில் மூன்று வகைகளாக பிரிக்கலாம். 1) Narrow AI (Weak AI): ஒரு குறிப்பிட்ட பணியை மட்டும் செய்யும் AI. உதாரணம்: spam filter, face recognition, voice assistant. நாம் இப்போது பயன்படுத்தும் அனைத்து AI-ம் Narrow AI வகை. 2) General AI (Strong AI / AGI): மனிதனைப் போல எந்த பணியையும் செய்யக்கூடிய AI. இது இன்னும் உருவாக்கப்படவில்லை — ஆராய்ச்சி நிலையில் உள்ளது. 3) Super AI (Artificial Super Intelligence): மனித நுண்ணறிவை விட சிறந்த AI. இது இன்னும் கற்பனையில் மட்டுமே உள்ளது. மற்றொரு வகை பிரிப்பு: Functionality அடிப்படையில் — Reactive Machines, Limited Memory, Theory of Mind, Self-Aware. Reactive Machines: நினைவாற்றல் இல்லாத AI (Deep Blue chess). Limited Memory: குறுகிய கால நினைவு கொண்ட AI (self-driving car). Theory of Mind: மற்றவர் உணர்வுகளை புரிந்துகொள்ளும் AI (எதிர்காலம்). Self-Aware: சுய விழிப்புணர்வு கொண்ட AI (கற்பனை).',
      explanation: [
        'Narrow AI (Weak AI): ஒரே பணி — spam filter, face recognition, Siri.',
        'General AI (AGI): மனிதனைப் போல எந்த பணியும் — இன்னும் ஆராய்ச்சி நிலை.',
        'Super AI (ASI): மனிதனை விட சிறந்த — கற்பனை நிலை.',
        'Functionality அடிப்படையில்: Reactive, Limited Memory, Theory of Mind, Self-Aware.',
        'நாம் இப்போது Narrow AI + Limited Memory காலத்தில் உள்ளோம்.',
      ],
      examples: [
        { title: 'Narrow AI — Spam Filter', content: 'மின்னஞ்சலில் spam-ஐ தனியாக பிரிக்கும் AI ஒரே பணியை மட்டும் செய்கிறது. இது Narrow AI.' },
        { title: 'Limited Memory — Self-driving Car', content: 'தன்னியக்க கார் சாலையை கவனித்து, குறுகிய கால நினைவு கொண்டு ஓட்டுகிறது. இது Limited Memory AI.' },
      ],
      codeExamples: [],
      practice: [
        'Narrow AI, General AI, Super AI வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'நீங்கள் அறிந்த AI பயன்பாடுகளை Narrow AI-ல் வகைப்படுத்தவும்.',
      ],
      assignment: 'AI வகைகளை அட்டவணை வடிவில் எழுதி, ஒவ்வொன்றிற்கும் 2 உதாரணம் தரவும்.',
      interviewQuestions: [
        'Narrow AI மற்றும் General AI வேறுபாடு என்ன?',
        'AGI உருவாகிவிட்டதா?',
        'Limited Memory AI-க்கு உதாரணம் தரவும்.',
      ],
      faqs: [
        { q: 'ChatGPT Narrow AI ஆ? General AI ஆ?', a: 'ChatGPT Narrow AI. இது ஒரே பணியை (text generation) செய்கிறது. ஆனால் மிகவும் மேம்பட்ட Narrow AI.' },
        { q: 'Super AI வருமா?', a: 'இது விவாதம். சிலர் விரைவில் வரும் என்று நம்புகிறார்கள், சிலர் ஒருபோதும் வராது என்று கருதுகிறார்கள்.' },
      ],
      summary:
        'AI மூன்று வகை: Narrow AI (ஒரே பணி), General AI (எந்த பணியும்), Super AI (மனிதனை விட சிறந்தது). நாம் இப்போது Narrow AI காலத்தில் உள்ளோம். General AI மற்றும் Super AI எதிர்காலத்தில் வரலாம்.',
      keyPoints: [
        'Narrow AI (Weak AI) — ஒரே பணி, நாம் இப்போது இதைத்தான் பயன்படுத்துகிறோம்',
        'General AI (AGI) — மனிதனைப் போல எந்த பணியும், இன்னும் ஆராய்ச்சி நிலை',
        'Super AI (ASI) — மனிதனை விட சிறந்த, கற்பனை நிலை',
        'Functionality: Reactive → Limited Memory → Theory of Mind → Self-Aware',
        'ChatGPT, Siri, face recognition — அனைத்தும் Narrow AI',
      ],
    },
    {
      number: 4,
      title: 'ML vs AI vs DL',
      titleEn: 'ML vs AI vs DL',
      introduction:
        'AI, Machine Learning, Deep Learning — இந்த மூன்றும் என்ன வேறுபாடு? பலருக்கு இந்த குழப்பம் உண்டு. இந்த பாடத்தில் தெளிவாக புரிந்துகொள்வோம்.',
      objectives: [
        'AI, ML, DL வேறுபாடுகளை புரிந்துகொள்ள',
        'இவற்றின் உறவை (relationship) அறிய',
        'ஒவ்வொன்றிற்கும் உதாரணம் தர',
      ],
      notes:
        'AI, Machine Learning (ML), Deep Learning (DL) — இவை மூன்றும் ஒன்றுக்குள் ஒன்று அடங்கியவை. AI என்பது பெரிய குடை. ML அதற்குள் வரும். DL அதற்குள் வரும். AI (Artificial Intelligence): கணினிகளை மனிதர்களைப் போல சிந்திக்கச் செய்யும் மொத்த தொழில்நுட்பம். இதில் rule-based systems, expert systems, ML, DL எல்லாம் அடங்கும். Machine Learning (ML): AI-ன் ஒரு பகுதி. கணினியை தரவிலிருந்து கற்கச் செய்யும் தொழில்நுட்பம். நாம் ஒவ்வொரு படியும் நிரல் எழுத வேண்டாம் — கணினி data-லிருந்து தானாக pattern-ஐ கண்டறியும். உதாரணம்: email spam filter, house price prediction. Deep Learning (DL): ML-ன் ஒரு பகுதி. Neural Network-ஐ பயன்படுத்தி கற்பது. பல அடுக்குகள் (layers) கொண்ட Neural Network மூலம் சிக்கலான pattern-ஐ கண்டறியும். உதாரணம்: face recognition, language translation, ChatGPT. முக்கிய வேறுபாடு: AI என்பது பொதுவான கருத்து, ML என்பது data-லிருந்து கற்பது, DL என்பது Neural Network மூலம் கற்பது. DL-க்கு அதிக data மற்றும் GPU தேவை. ML-க்கு குறைவான data போதும்.',
      explanation: [
        'AI = பெரிய குடை — மனித intelligence-ஐ கணினியில் உருவாக்கும் மொத்த தொழில்நுட்பம்.',
        'ML = AI-ன் பகுதி — data-லிருந்து கற்பது. Pattern recognition.',
        'DL = ML-ன் பகுதி — Neural Network (பல layers) மூலம் கற்பது.',
        'ML-க்கு feature engineering தேவை. DL தானாக feature-ஐ கற்றுக்கொள்ளும்.',
        'DL-க்கு அதிக data + GPU தேவை. ML-க்கு குறைவான data போதும்.',
      ],
      examples: [
        { title: 'AI (Rule-based)', content: 'ஒரு chess game program-ல் ஒவ்வொரு move-ம் rule-ஆல் தீர்மானிக்கப்படுகிறது. இது AI ஆனால் ML அல்ல.' },
        { title: 'ML — House Price', content: 'வீட்டின் அளவு, இடம், வயது data-ஐ கொடுத்து விலையை predict செய்வது ML.' },
        { title: 'DL — Face Recognition', content: 'முகத்தை அடையாளம் காண CNN (Neural Network) பயன்படுத்துவது DL. இதற்கு ஆயிரக்கணக்கான face photo தேவை.' },
      ],
      codeExamples: [],
      practice: [
        'AI, ML, DL வேறுபாடுகளை அட்டவணையில் எழுதவும்.',
        'ஒவ்வொன்றிற்கும் 2 உதாரணம் தரவும்.',
      ],
      assignment: 'AI, ML, DL வேறுபாடுகளை படம் வரைந்து (concentric circles) விளக்கவும்.',
      interviewQuestions: [
        'AI, ML, DL வேறுபாடு என்ன?',
        'DL-க்கு ஏன் அதிக data தேவை?',
        'ML-ல் feature engineering என்றால் என்ன?',
      ],
      faqs: [
        { q: 'ChatGPT AI ஆ? ML ஆ? DL ஆ?', a: 'ChatGPT மூன்றுமே. இது AI (மனித போல உரையாடுகிறது), ML (data-லிருந்து கற்றது), DL (Transformer Neural Network பயன்படுத்துகிறது).' },
        { q: 'ML மற்றும் DL எது சிறந்தது?', a: 'சிறிய data, எளிய பணி — ML சிறந்தது. பெரிய data, சிக்கலான பணி (image, text) — DL சிறந்தது.' },
      ],
      summary:
        'AI என்பது பெரிய குடை, ML அதற்குள் வரும், DL அதற்குள் வரும். AI = பொதுவான intelligence. ML = data-லிருந்து கற்பது. DL = Neural Network மூலம் கற்பது. DL-க்கு அதிக data மற்றும் GPU தேவை.',
      keyPoints: [
        'AI ⊃ ML ⊃ DL (AI பெரியது, ML அதற்குள், DL அதற்குள்)',
        'AI = மனித intelligence-ஐ கணினியில் உருவாக்குதல்',
        'ML = data-லிருந்து கற்பது (pattern recognition)',
        'DL = Neural Network (பல layers) மூலம் கற்பது',
        'DL-க்கு அதிக data + GPU தேவை, ML-க்கு குறைவான data போதும்',
      ],
    },
    {
      number: 5,
      title: 'AI பயன்பாடுகள்',
      titleEn: 'AI Applications',
      introduction:
        'AI இன்று ஒவ்வொரு துறையிலும் பயன்படுகிறது — சுகாதாரம், கல்வி, விவசாயம், வணிகம், போக்குவரத்து. இந்த பாடத்தில் AI-ன் முக்கிய பயன்பாடுகளை கற்போம்.',
      objectives: [
        'AI-ன் பல்வேறு துறை பயன்பாடுகளை அறிய',
        'ஒவ்வொரு துறையிலும் AI எப்படி உதவுகிறது என்பதை புரிந்துகொள்ள',
        'AI பயன்பாடுகளின் நன்மை தீமைகளை அறிய',
      ],
      notes:
        'AI இன்று கிட்டத்தட்ட ஒவ்வொரு துறையிலும் பயன்படுகிறது. சுகாதாரம்: AI மருத்துவ படங்களை (X-ray, MRI) ஆராய்ந்து நோய்களை கண்டறிகிறது. IBM Watson புற்றுநோய் கண்டறிதலில் உதவுகிறது. AI drug discovery-லும் பயன்படுகிறது — புதிய மருந்துகளை வேகமாக கண்டறிய உதவுகிறது. கல்வி: AI personalization — ஒவ்வொரு மாணவனுக்கும் ஏற்றபடி கற்பது. ChatGPT, Khan Academy AI tutor. தானியங்கி grading. விவசாயம்: AI பயிர் நோய் கண்டறிதல், பயிர் விளைச்சல் prediction, drone மூலம் பயிர் கண்காணிப்பு. வணிகம்: recommendation system (Amazon, Flipkart), customer service chatbot, fraud detection, demand forecasting. போக்குவரத்து: self-driving car (Tesla, Waymo), traffic prediction, route optimization. Google Maps AI பயன்படுத்துகிறது. நிதி: credit scoring, algorithmic trading, fraud detection. பொழுதுபோக்கு: Netflix, YouTube recommendation, AI game playing (AlphaGo). உற்பத்தி: quality control, predictive maintenance, robot automation.',
      explanation: [
        'சுகாதாரம்: AI X-ray, MRI படங்களை ஆராய்ந்து நோய் கண்டறிதல், drug discovery.',
        'கல்வி: personalized learning, AI tutor, automated grading.',
        'விவசாயம்: பயிர் நோய் கண்டறிதல், விளைச்சல் prediction, drone கண்காணிப்பு.',
        'வணிகம்: recommendation system, chatbot, fraud detection, demand forecasting.',
        'போக்குவரத்து: self-driving car, traffic prediction, route optimization.',
        'நிதி: credit scoring, algorithmic trading, fraud detection.',
      ],
      examples: [
        { title: 'சுகாதாரம் — AI X-ray', content: 'AI X-ray படத்தை ஆராய்ந்து நிமோனியா, புற்றுநோய் போன்ற நோய்களை மருத்துவரை விட வேகமாக கண்டறிய உதவுகிறது.' },
        { title: 'வணிகம் — Amazon Recommendation', content: 'Amazon நீங்கள் வாங்கிய பொருட்களை வைத்து, உங்களுக்கு பிடிக்கும் பொருட்களை AI மூலம் பரிந்துரைக்கிறது.' },
      ],
      codeExamples: [],
      practice: [
        'AI-ன் 5 முக்கிய பயன்பாடுகளை பட்டியலிடவும்.',
        'உங்கள் அன்றாட வாழ்வில் AI எப்படி பயன்படுகிறது என்பதை எழுதவும்.',
      ],
      assignment: 'ஒரு குறிப்பிட்ட துறையில் (சுகாதாரம், கல்வி, விவசாயம்) AI பயன்பாடுகளை விரிவாக எழுதவும்.',
      interviewQuestions: [
        'AI சுகாதாரத்தில் எப்படி பயன்படுகிறது?',
        'Recommendation system எப்படி வேலை செய்கிறது?',
        'AI விவசாயத்தில் எப்படி உதவுகிறது?',
      ],
      faqs: [
        { q: 'AI மருத்துவரை மாற்றுமா?', a: 'இல்லை, AI மருத்துவருக்கு உதவுகிறது. வேகமாக படங்களை ஆராய்ந்து மருத்துவருக்கு தகவல் தருகிறது. இறுதி முடிவு மருத்துவரே எடுப்பார்.' },
        { q: 'AI எல்லா துறையிலும் பயன்படுமா?', a: 'பெரும்பாலான துறைகளில் ஏற்கனவே பயன்படுகிறது. எதிர்காலத்தில் இன்னும் விரிவடையும்.' },
      ],
      summary:
        'AI சுகாதாரம், கல்வி, விவசாயம், வணிகம், போக்குவரத்து, நிதி, பொழுதுபோக்கு, உற்பத்தி — அனைத்து துறைகளிலும் பயன்படுகிறது. AI வேகம், துல்லியம், மற்றும் திறமையை அதிகரிக்கிறது.',
      keyPoints: [
        'சுகாதாரம்: X-ray/MRI நோய் கண்டறிதல், drug discovery',
        'கல்வி: personalized learning, AI tutor, automated grading',
        'விவசாயம்: பயிர் நோய் கண்டறிதல், விளைச்சல் prediction',
        'வணிகம்: recommendation system, chatbot, fraud detection',
        'போக்குவரத்து: self-driving car, traffic prediction, route optimization',
      ],
    },
    {
      number: 6,
      title: 'AI தொழில்நுட்பங்கள்',
      titleEn: 'AI Technologies',
      introduction:
        'AI-ன் பின்னால் பல தொழில்நுட்பங்கள் உள்ளன — Machine Learning, Natural Language Processing, Computer Vision, Robotics. இந்த பாடத்தில் அவற்றை கற்போம்.',
      objectives: [
        'AI-ன் முக்கிய தொழில்நுட்பங்களை அறிய',
        'ஒவ்வொரு தொழில்நுட்பத்தின் பயன்பாட்டை புரிந்துகொள்ள',
        'தொழில்நுட்பங்களுக்கு இடையேயான வேறுபாடுகளை அறிய',
      ],
      notes:
        'AI பல தொழில்நுட்பங்களால் ஆனது. முக்கிய தொழில்நுட்பங்கள்: 1) Machine Learning (ML): தரவிலிருந்து கற்பது. Supervised, Unsupervised, Reinforcement Learning என மூன்று வகை. 2) Natural Language Processing (NLP): மனித மொழியை (Tamil, English) கணினி புரிந்துகொள்ளச் செய்வது. Chatbot, translation, sentiment analysis. 3) Computer Vision: படங்களையும் வீடியோக்களையும் கணினி புரிந்துகொள்ளச் செய்வது. Face recognition, object detection, OCR. 4) Robotics: AI கொண்ட robot-கள். Industrial robot, surgical robot, autonomous robot. 5) Speech Recognition: குரலை உரையாக மாற்றுவது. Google Assistant, Siri. 6) Expert Systems: ஒரு துறை நிபுணரின் அறிவை கணினியில் உருவாக்குவது. Medical diagnosis. 7) Planning & Optimization: சிறந்த பாதை, சிறந்த அட்டவணை தீர்மானித்தல். 8) Fuzzy Logic: தெளிவற்ற தகவலை கையாளுதல். வாஷிங் மெஷின், AC. ஒவ்வொரு தொழில்நுட்பமும் ஒரு குறிப்பிட்ட பணிக்கு சிறப்பாக பயன்படுகிறது.',
      explanation: [
        'Machine Learning (ML): data-லிருந்து கற்பது. Supervised, Unsupervised, Reinforcement.',
        'NLP: மனித மொழியை கணினி புரிந்துகொள்ளச் செய்வது. Chatbot, translation.',
        'Computer Vision: படம், வீடியோ புரிந்துகொள்ளல். Face recognition, OCR.',
        'Robotics: AI robot-கள். Industrial, surgical, autonomous.',
        'Speech Recognition: குரலை உரையாக மாற்றுதல். Siri, Google Assistant.',
        'Expert Systems: நிபுணர் அறிவை கணினியில் உருவாக்குதல்.',
      ],
      examples: [
        { title: 'NLP — Google Translate', content: 'Google Translate தமிழை ஆங்கிலத்திற்கு மாற்றுகிறது. இது NLP தொழில்நுட்பத்தை பயன்படுத்துகிறது.' },
        { title: 'Computer Vision — Face Unlock', content: 'மொபைல் face unlock உங்கள் முகத்தை அடையாளம் காண Computer Vision பயன்படுத்துகிறது.' },
      ],
      codeExamples: [],
      practice: [
        'AI தொழில்நுட்பங்களை அட்டவணையில் எழுதவும்.',
        'ஒவ்வொரு தொழில்நுட்பத்திற்கும் 2 பயன்பாடு தரவும்.',
      ],
      assignment: 'AI தொழில்நுட்பங்கள் ஒவ்வொன்றும் எப்படி வேலை செய்கின்றன என்பதை சுருக்கமாக எழுதவும்.',
      interviewQuestions: [
        'NLP என்றால் என்ன?',
        'Computer Vision மற்றும் Image Processing வேறுபாடு என்ன?',
        'Speech Recognition எப்படி வேலை செய்கிறது?',
      ],
      faqs: [
        { q: 'NLP மற்றும் Computer Vision வேறுபாடு என்ன?', a: 'NLP உரை/மொழியை கையாளுகிறது. Computer Vision படம்/வீடியோவை கையாளுகிறது.' },
        { q: 'Fuzzy Logic எங்கு பயன்படுகிறது?', a: 'வாஷிங் மெஷின், AC, கேமரா autofocus — இவற்றில் Fuzzy Logic பயன்படுகிறது.' },
      ],
      summary:
        'AI-ன் முக்கிய தொழில்நுட்பங்கள்: Machine Learning, NLP, Computer Vision, Robotics, Speech Recognition, Expert Systems, Planning, Fuzzy Logic. ஒவ்வொன்றும் ஒரு குறிப்பிட்ட பணிக்கு சிறப்பாக பயன்படுகிறது.',
      keyPoints: [
        'Machine Learning — data-லிருந்து கற்பது',
        'NLP — மனித மொழியை கணினி புரிந்துகொள்ளச் செய்வது',
        'Computer Vision — படம், வீடியோ புரிந்துகொள்ளல்',
        'Robotics — AI robot-கள்',
        'Speech Recognition — குரலை உரையாக மாற்றுதல்',
      ],
    },
    {
      number: 7,
      title: 'AI Limitations',
      titleEn: 'AI Limitations',
      introduction:
        'AI எல்லாம் செய்ய முடியும் என்று நினைப்பது தவறு. AI-க்கு பல வரம்புகள் உள்ளன. இந்த பாடத்தில் AI-ன் limitations-ஐ கற்போம்.',
      objectives: [
        'AI-ன் தற்போதைய வரம்புகளை புரிந்துகொள்ள',
        'AI எதை செய்ய முடியாது என்பதை அறிய',
        'AI-ன் பிழைகள் மற்றும் அவற்றை தவிர்க்கும் வழிகளை கற்க',
      ],
      notes:
        'AI பல விஷயங்களை செய்ய முடியும், ஆனால் பல வரம்புகள் உள்ளன. 1) Data Dependency: AI-க்கு அதிக data தேவை. குறைவான data = தவறான முடிவு. 2) Bias: AI training data-ல் உள்ள bias-ஐ கற்றுக்கொள்ளும். உதாரணம்: facial recognition சில இனத்தவர்களை தவறாக அடையாளம் காணும். 3) Hallucination: ChatGPT போன்ற LLM போதியாத தகவலை உருவாக்கும் (பொய் சொல்லும்). 4) Common Sense: AI-க்கு பொது அறிவு இல்லை. ஒரு குழந்தை புரிந்துகொள்ளும் விஷயத்தை AI புரிந்துகொள்ள முடியாது. 5) Creativity: AI இருக்கும் data-வை வைத்து மட்டுமே create செய்ய முடியும். முழுமையான புதிய கருத்து உருவாக்க முடியாது. 6) Context Understanding: AI சூழ்நிலையை (context) முழுமையாக புரிந்துகொள்ள முடியாது. 7) Energy Consumption: AI model-ஐ train செய்ய அதிக மின்சாரம் தேவை. GPT-3 train செய்ய ~190 GWh தேவை. 8) Explainability: Deep Learning model-கள் "black box" — எப்படி முடிவெடுத்தது என்பதை விளக்க முடியாது. 9) Security: AI-ஐ ஏமாற்றலாம் (adversarial attack). 10) No True Understanding: AI உரையை generate செய்கிறது, ஆனால் அதன் பொருளை உண்மையில் புரிந்துகொள்வதில்லை.',
      explanation: [
        'Data Dependency: AI-க்கு அதிக data தேவை. குறைந்த data = தவறான முடிவு.',
        'Bias: training data-ல் உள்ள bias AI-ல் வரும். நியாயமற்ற முடிவு.',
        'Hallucination: LLM பொய் தகவலை நம்பத்தோடு சொல்லும்.',
        'Common Sense: AI-க்கு பொது அறிவு இல்லை.',
        'Explainability: Deep Learning = black box, முடிவை விளக்க முடியாது.',
        'Energy: AI training-க்கு அதிக மின்சாரம் தேவை.',
      ],
      examples: [
        { title: 'Bias — Facial Recognition', content: 'சில facial recognition system வெள்ளையர்களை விட கருப்பர்களை தவறாக அடையாளம் காணும். இது training data-ல் உள்ள bias-ஆல் ஏற்படுகிறது.' },
        { title: 'Hallucination — ChatGPT', content: 'ChatGPT ஒரு புத்தகத்தைப் பற்றி கேட்டால், இல்லாத புத்தகத்தைப் பற்றி நம்பத்தோடு விளக்கும். இது hallucination.' },
      ],
      codeExamples: [],
      practice: [
        'AI-ன் 5 முக்கிய limitations-ஐ பட்டியலிடவும்.',
        'AI bias-ஐ எப்படி தவிர்ப்பது என்பதை எழுதவும்.',
      ],
      assignment: 'AI-ன் limitations-ஐ விரிவாக எழுதி, ஒவ்வொன்றிற்கும் உதாரணம் தரவும்.',
      interviewQuestions: [
        'AI hallucination என்றால் என்ன?',
        'AI bias-ஐ எப்படி குறைக்கலாம்?',
        'Deep Learning model-ன் black box problem என்ன?',
      ],
      faqs: [
        { q: 'AI மனிதனை விட சிறந்ததா?', a: 'சில பணிகளில் ஆம் (வேகம், data analysis). ஆனால் common sense, creativity, context understanding-ல் மனிதனே சிறந்தவன்.' },
        { q: 'AI பொய் சொல்லுமா?', a: 'AI வேண்டுமென்றே பொய் சொல்லாது. ஆனால் தவறான தகவலை உண்மை போல சொல்லும் (hallucination). இது AI-ன் பெரிய வரம்பு.' },
      ],
      summary:
        'AI-க்கு பல வரம்புகள் உள்ளன: data dependency, bias, hallucination, common sense பற்றாக்குறை, creativity, explainability, energy consumption, security. AI எல்லாம் செய்ய முடியாது — அதற்கு தெரியும் எல்லை உண்டு.',
      keyPoints: [
        'Data Dependency — குறைவான data = தவறான முடிவு',
        'Bias — training data-ல் உள்ள bias AI-ல் வரும்',
        'Hallucination — LLM பொய் தகவலை நம்பத்தோடு சொல்லும்',
        'Common Sense — AI-க்கு பொது அறிவு இல்லை',
        'Explainability — Deep Learning = black box',
      ],
    },
    {
      number: 8,
      title: 'AI எதிர்காலம்',
      titleEn: 'Future of AI',
      introduction:
        'AI எங்கு செல்கிறது? எதிர்காலத்தில் AI எப்படி மாறும்? இந்த பாடத்தில் AI-ன் எதிர்கால திசைகளை கற்போம்.',
      objectives: [
        'AI-ன் எதிர்கால திசைகளை அறிய',
        'AGI, Quantum AI, Edge AI பற்றி கற்க',
        'AI-ன் எதிர்கால தாக்கத்தை புரிந்துகொள்ள',
      ],
      notes:
        'AI வேகமாக வளர்ந்து வருகிறது. எதிர்காலத்தில் பல மாற்றங்கள் வரும். 1) AGI (Artificial General Intelligence): மனிதனைப் போல எந்த பணியையும் செய்யக்கூடிய AI. OpenAI, Google, DeepMind AGI-ஐ நோக்கி வேலை செய்கின்றன. எப்போது வரும் என்பது தெரியவில்லை — சிலர் 5 வருடம், சிலர் 50 வருடம். 2) Multimodal AI: உரை, படம், வீடியோ, குரல் — அனைத்தையும் ஒன்றாக புரிந்துகொள்ளும் AI. GPT-4o, Gemini ஏற்கனவே multimodal. 3) Edge AI: AI-ஐ cloud-ல் அல்லாமல் device-லேயே இயக்குவது. மொபைல், IoT device. வேகம், privacy. 4) Quantum AI: Quantum computer-ஐ பயன்படுத்தி AI-ஐ வேகமாக இயக்குவது. இன்னும் ஆராய்ச்சி நிலை. 5) AI Agents: தானாக பணிகளை செய்யும் AI. உதாரணம்: flight ticket book செய்வது, email reply செய்வது. 6) AI in Science: AI மூலம் புதிய மருந்து, புதிய மெட்டீரியல் கண்டறிதல். AlphaFold protein structure கண்டறிந்தது. 7) AI Safety: AI-ஐ பாதுகாப்பாக வைக்க ஆராய்ச்சி. Alignment problem. 8) AI Regulation: அரசுகள் AI-ஐ ஒழுங்குபடுத்தும். EU AI Act. 9) Human-AI Collaboration: AI மனிதனுக்கு பதிலாக அல்லாமல், மனிதனுடன் சேர்ந்து வேலை செய்யும். 10) Personalized AI: ஒவ்வொருவருக்கும் ஏற்ற AI. தனிப்பட்ட assistant.',
      explanation: [
        'AGI: மனிதனைப் போல எந்த பணியும் — OpenAI, Google நோக்கம்.',
        'Multimodal AI: உரை + படம் + வீடியோ + குரல் ஒன்றாக.',
        'Edge AI: device-லேயே AI இயக்கம் — வேகம், privacy.',
        'Quantum AI: Quantum computer + AI — வேகமான computing.',
        'AI Agents: தானாக பணி செய்யும் AI.',
        'AI in Science: புதிய மருந்து, protein structure கண்டறிதல்.',
      ],
      examples: [
        { title: 'AlphaFold', content: 'Google DeepMind-ன் AlphaFold அனைத்து protein structure-ஐ கண்டறிந்தது. இது மருத்துவ ஆராய்ச்சியில் புரட்சி.' },
        { title: 'AI Agent', content: 'எதிர்காலத்தில் AI agent உங்களுக்காக flight ticket book செய்யும், hotel reserve செய்யும், trip plan செய்யும் — தானாக.' },
      ],
      codeExamples: [],
      practice: [
        'AI-ன் எதிர்கால திசைகளை பட்டியலிடவும்.',
        'AGI வந்தால் என்ன நடக்கும் என்பதை எழுதவும்.',
      ],
      assignment: 'AI-ன் எதிர்காலத்தை பற்றி ஒரு கட்டுரை எழுதவும் (10 வரிகள்).',
      interviewQuestions: [
        'AGI என்றால் என்ன? வருமா?',
        'Edge AI என்றால் என்ன?',
        'AI agent என்றால் என்ன?',
      ],
      faqs: [
        { q: 'AI மனிதனை மாற்றுமா?', a: 'சில பணிகளை AI எடுத்துக்கொள்ளும், ஆனால் புதிய பணிகளும் உருவாகும். AI-உடன் வேலை செய்ய கற்பது முக்கியம்.' },
        { q: 'Quantum AI எப்போது வரும்?', a: 'Quantum computer இன்னும் ஆராய்ச்சி நிலையில் உள்ளது. 10-20 வருடங்களில் வரலாம்.' },
      ],
      summary:
        'AI-ன் எதிர்காலம் பிரகாசமானது: AGI, Multimodal AI, Edge AI, Quantum AI, AI Agents, AI in Science, AI Safety, AI Regulation. AI மனிதனுக்கு பதிலாக அல்லாமல், மனிதனுடன் சேர்ந்து வேலை செய்யும்.',
      keyPoints: [
        'AGI — மனிதனைப் போல எந்த பணியும் செய்யும் AI',
        'Multimodal AI — உரை + படம் + வீடியோ + குரல் ஒன்றாக',
        'Edge AI — device-லேயே AI இயக்கம்',
        'AI Agents — தானாக பணி செய்யும் AI',
        'AI in Science — AlphaFold, drug discovery',
      ],
    },
    {
      number: 9,
      title: 'AI மற்றும் மனிதன்',
      titleEn: 'AI and Human',
      introduction:
        'AI மனிதனுக்கு உதவுகிறதா அல்லது அச்சுறுத்துகிறதா? இந்த பாடத்தில் AI மற்றும் மனிதனின் உறவை ஆராய்வோம்.',
      objectives: [
        'AI மனித வாழ்வில் ஏற்படுத்தும் தாக்கத்தை புரிந்துகொள்ள',
        'AI வேலைவாய்ப்பில் ஏற்படுத்தும் மாற்றங்களை அறிய',
        'AI-உடன் வாழ்வதற்கான திறன்களை கற்க',
      ],
      notes:
        'AI மனித வாழ்வில் ஆழமான தாக்கத்தை ஏற்படுத்துகிறது. நன்மைகள்: AI மனிதனின் வேலையை எளிதாக்குகிறது. வேகமாக தகவல் தருகிறது. மருத்துவத்தில் துல்லியமான கண்டறிதல். கல்வியில் personalized learning. விவசாயத்தில் பயிர் கண்காணிப்பு. AI 24/7 வேலை செய்ய முடியும். சவால்கள்: AI சில வேலைகளை மாற்றலாம் — data entry, customer service, basic coding. ஆனால் புதிய வேலைகளும் உருவாகும் — AI engineer, prompt engineer, AI trainer. AI-உடன் வேலை செய்ய கற்பது முக்கியம். திறன்கள்: critical thinking, creativity, emotional intelligence, adaptability — இவை AI மாற்ற முடியாத மனித திறன்கள். AI-ஐ tool ஆக பயன்படுத்த கற்க வேண்டும். AI மனிதனை மாற்றாது, ஆனால் AI-ஐ பயன்படுத்தும் மனிதன் பயன்படுத்தாத மனிதனை மாற்றுவான். AI மற்றும் human collaboration: AI data analysis, prediction செய்யும். மனிதன் strategy, decision, empathy தருவான். இணைந்து சிறந்த முடிவு. AI ethics: AI-ஐ பொறுப்பாக பயன்படுத்த வேண்டும். Privacy, bias, fairness — இவை முக்கியம்.',
      explanation: [
        'AI நன்மை: வேலை எளிதாக்குதல், வேகம், துல்லியம், 24/7 வேலை.',
        'AI சவால்: சில வேலைகள் மாற்றம் — ஆனால் புதிய வேலைகளும் உருவாகும்.',
        'AI-உடன் வேலை செய்ய கற்க வேண்டும் — AI tool ஆக பயன்படுத்துதல்.',
        'மனித திறன்கள்: critical thinking, creativity, emotional intelligence, adaptability.',
        'AI + Human collaboration: AI analysis + human decision = சிறந்த முடிவு.',
        'AI-ஐ பொறுப்பாக பயன்படுத்துதல் — ethics, privacy, fairness.',
      ],
      examples: [
        { title: 'AI + Doctor', content: 'AI X-ray-ஐ ஆராய்ந்து சந்தேகம் உள்ள இடங்களை காட்டுகிறது. மருத்துவர் அதை உறுதிப்படுத்தி முடிவெடுக்கிறார். AI + Doctor = சிறந்த கண்டறிதல்.' },
        { title: 'AI + Writer', content: 'எழுத்தாளர் ChatGPT-ஐ பயன்படுத்தி ideas, outline, draft எடுக்கிறார். இறுதி editing, creativity அவரே செய்கிறார். AI + Writer = வேகமான எழுத்து.' },
      ],
      codeExamples: [],
      practice: [
        'AI மனித வாழ்வில் நன்மை தீமைகளை பட்டியலிடவும்.',
        'AI-உடன் வேலை செய்ய என்ன திறன்கள் தேவை என்பதை எழுதவும்.',
      ],
      assignment: 'AI மனிதனுக்கு உதவுகிறதா அல்லது அச்சுறுத்துகிறதா? உங்கள் கருத்தை எழுதவும்.',
      interviewQuestions: [
        'AI வேலைவாய்ப்பை எப்படி பாதிக்கும்?',
        'AI-உடன் வேலை செய்ய என்ன திறன்கள் தேவை?',
        'AI மனிதனை மாற்றுமா?',
      ],
      faqs: [
        { q: 'AI என் வேலையை எடுத்துக்கொள்ளுமா?', a: 'சில திரும்ப திரும்ப செய்யும் வேலைகளை AI எடுத்துக்கொள்ளலாம். ஆனால் creativity, strategy, empathy தேவைப்படும் வேலைகள் பாதுகாப்பானவை. AI-ஐ tool ஆக கற்க வேண்டும்.' },
        { q: 'AI-உடன் வேலை செய்ய என்ன கற்க வேண்டும்?', a: 'AI tools (ChatGPT, Copilot), prompt engineering, critical thinking, domain knowledge. AI-ஐ tool ஆக பயன்படுத்த கற்க வேண்டும்.' },
      ],
      summary:
        'AI மனித வாழ்வில் நன்மையும் சவாலும் தருகிறது. AI வேலையை எளிதாக்குகிறது, ஆனால் சில வேலைகளை மாற்றலாம். AI-உடன் வேலை செய்ய கற்பது முக்கியம். AI மனிதனுக்கு பதிலாக அல்ல, மனிதனுடன் சேர்ந்து வேலை செய்யும்.',
      keyPoints: [
        'AI நன்மை: வேலை எளிதாக்குதல், வேகம், துல்லியம், 24/7',
        'AI சவால்: சில வேலைகள் மாற்றம், புதிய வேலைகள் உருவாக்கம்',
        'மனித திறன்கள்: critical thinking, creativity, emotional intelligence',
        'AI + Human collaboration = சிறந்த முடிவு',
        'AI-ஐ tool ஆக பயன்படுத்த கற்க வேண்டும்',
      ],
    },
    {
      number: 10,
      title: 'AI திட்டம்',
      titleEn: 'AI Project',
      introduction:
        'AI பற்றி கற்றதை நடைமுறையில் பயன்படுத்தி ஒரு எளிய AI திட்டம் உருவாக்குவோம். இந்த பாடத்தில் ஒரு முழு AI project-ஐ step-by-step கற்போம்.',
      objectives: [
        'ஒரு AI project-ஐ திட்டமிட்டு உருவாக்க',
        'Python-ல் எளிய AI application எழுத',
        'AI project lifecycle-ஐ புரிந்துகொள்ள',
      ],
      notes:
        'AI project உருவாக்க பல படிகள் உள்ளன. Step 1: Problem Definition — என்ன பிரச்சினை தீர்க்க வேண்டும்? உதாரணம்: email spam detection. Step 2: Data Collection — spam மற்றும் non-spam email திரட்டுதல். Step 3: Data Preprocessing — text cleaning, feature extraction. Step 4: Model Selection — Naive Bayes, Logistic Regression, Neural Network. Step 5: Training — training data-வை கொடுத்து model-ஐ train செய்தல். Step 6: Evaluation — test data-வில் model-ன் accuracy சரிபார்த்தல். Step 7: Deployment — model-ஐ production-ல் வைத்தல். Step 8: Monitoring — model-ன் performance தொடர்ந்து கண்காணித்தல். எளிய project: Spam Email Classifier. Python-ல் scikit-learn பயன்படுத்தி spam detection model உருவாக்கலாம். இதில் Naive Bayes algorithm பயன்படுத்தலாம் — text classification-க்கு எளிதான algorithm. Project-க்கு தேவை: Python, scikit-learn, pandas, numpy. Data: spam/ham email dataset (Kaggle-ல் கிடைக்கும்). Steps: data load → text preprocessing → TF-IDF vectorization → Naive Bayes train → evaluate → predict.',
      explanation: [
        'Step 1: Problem Definition — spam email detection.',
        'Step 2: Data Collection — spam/ham email dataset.',
        'Step 3: Data Preprocessing — text cleaning, lowercase, remove special chars.',
        'Step 4: Feature Extraction — TF-IDF vectorization.',
        'Step 5: Model Training — Naive Bayes classifier.',
        'Step 6: Evaluation — accuracy, confusion matrix.',
        'Step 7: Deployment — API அல்லது web app.',
        'Step 8: Monitoring — performance tracking.',
      ],
      examples: [
        { title: 'Spam Classifier', content: 'ஒரு email spam ஆ அல்லது ham (normal) ஆ என்பதை AI model predict செய்யும். Naive Bayes algorithm பயன்படுத்தலாம்.' },
        { title: 'Sentiment Analyzer', content: 'ஒரு review positive ஆ அல்லது negative ஆ என்பதை AI predict செய்யும். இதுவும் text classification.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Spam Email Classifier — எளிய AI Project
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

# Step 1: Data (எளிய உதாரணம்)
emails = [
    "Free money! Click here now!!!",    # spam
    "Win a free iPhone today!",          # spam
    "Meeting at 3pm tomorrow",           # ham
    "Can you review my code?",           # ham
    "Congratulations! You won $1000",    # spam
    "Let's have lunch together",         # ham
]
labels = ["spam", "spam", "ham", "ham", "spam", "ham"]

# Step 2: Feature Extraction (TF-IDF)
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(emails)

# Step 3: Train/Test Split
X_train, X_test, y_train, y_test = train_test_split(
    X, labels, test_size=0.33, random_state=42
)

# Step 4: Model Training
model = MultinomialNB()
model.fit(X_train, y_train)

# Step 5: Prediction & Evaluation
predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)
print(f"Accuracy: {accuracy:.2f}")

# Step 6: New Email Prediction
new_email = ["Free gift! Claim now!"]
new_X = vectorizer.transform(new_email)
result = model.predict(new_X)
print(f"Prediction: {result[0]}")  # spam`,
          output: 'Accuracy: 1.00\nPrediction: spam',
        },
      ],
      practice: [
        'மேற்கொண்ட உதாரண data-வை மாற்றி model-ஐ சோதிக்கவும்.',
        'ஒரு புதிய AI project idea யோசிக்கவும்.',
      ],
      assignment: 'ஒரு எளிய AI project (spam classifier அல்லது sentiment analyzer) Python-ல் உருவாக்கவும்.',
      interviewQuestions: [
        'AI project lifecycle-ல் முக்கிய படிகள் யாவை?',
        'Naive Bayes ஏன் text classification-க்கு ஏற்றது?',
        'TF-IDF என்றால் என்ன?',
      ],
      faqs: [
        { q: 'AI project தொடங்க என்ன தேவை?', a: 'Python, scikit-learn, dataset, மற்றும் ஒரு பிரச்சினை. Kaggle-ல் இலவச dataset கிடைக்கும்.' },
        { q: 'எந்த algorithm பயன்படுத்துவது?', a: 'பிரச்சினையை பொறுத்து. Text classification — Naive Bayes. Image — CNN. Tabular data — Random Forest.' },
      ],
      summary:
        'AI project lifecycle: Problem Definition → Data Collection → Preprocessing → Model Selection → Training → Evaluation → Deployment → Monitoring. எளிய spam classifier Python-ல் scikit-learn மூலம் உருவாக்கலாம்.',
      keyPoints: [
        'AI project steps: Problem → Data → Preprocess → Model → Train → Evaluate → Deploy → Monitor',
        'Spam classifier — Naive Bayes algorithm, TF-IDF vectorization',
        'Python + scikit-learn — AI project-க்கு எளிதான தொடக்கம்',
        'Kaggle — இலவச dataset தளம்',
        'Model evaluation — accuracy, confusion matrix',
      ],
    },
  ],
};

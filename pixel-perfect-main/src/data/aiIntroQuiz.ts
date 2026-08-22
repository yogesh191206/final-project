import type { QuizQuestion } from '@/types';

export const aiIntroQuizQuestions: QuizQuestion[] = [
  {
    "id": "ai-l1-q1",
    "type": "mcq",
    "question": "Artificial Intelligence (AI) என்றால் என்ன?",
    "options": [
      "மனித நுண்ணறிவை கணினியில் உருவாக்கும் தொழில்நுட்பம்",
      "ஒரு புதிய கம்ப்யூட்டர் மாடல்",
      "இணையதள வடிவமைப்பு முறை",
      "ஒரு database மேலாண்மை மொழி"
    ],
    "correctAnswer": "மனித நுண்ணறிவை கணினியில் உருவாக்கும் தொழில்நுட்பம்",
    "explanation": "AI என்பது மனிதன் கற்பது, முடிவெடுப்பது போன்ற திறன்களை கணினியில் உருவாக்கும் தொழில்நுட்பம்."
  },
  {
    "id": "ai-l1-q2",
    "type": "mcq",
    "question": "AI-ஐ 'பெரிய குடை' (umbrella) என்று ஏன் அழைக்கிறார்கள்?",
    "options": [
      "ML, DL, NLP, Computer Vision போன்ற துணை துறைகள் அதற்குள் அடங்குவதால்",
      "அது மழையில் பயன்படுவதால்",
      "AI ஒரு hardware device ஆனதால்",
      "AI-க்கு வேறு பெயர் இல்லாததால்"
    ],
    "correctAnswer": "ML, DL, NLP, Computer Vision போன்ற துணை துறைகள் அதற்குள் அடங்குவதால்",
    "explanation": "AI ஒரு பெரிய கருத்தாகும், அதற்குள் Machine Learning, Deep Learning போன்ற பல துணை துறைகள் உள்ளன."
  },
  {
    "id": "ai-l1-q3",
    "type": "mcq",
    "question": "AI-ன் முக்கிய நோக்கம் பின்வருவனவற்றுள் எது அல்ல?",
    "options": [
      "கணினிகளை physical ஆக பெரிதாக்குவது",
      "அனுபவத்திலிருந்து கற்கச் செய்வது",
      "மனித உதவியின்றி பணிகளை செய்யச் செய்வது",
      "புதிய சூழ்நிலைகளில் முடிவெடுக்கச் செய்வது"
    ],
    "correctAnswer": "கணினிகளை physical ஆக பெரிதாக்குவது",
    "explanation": "AI-ன் நோக்கம் கணினியின் அளவை பெரிதாக்குவது அல்ல, மாறாக கற்றல் மற்றும் முடிவெடுத்தல் திறனை மேம்படுத்துவதே."
  },
  {
    "id": "ai-l1-q4",
    "type": "mcq",
    "question": "Google Assistant, Siri போன்றவை எந்த வகை AI பயன்பாட்டிற்கு உதாரணம்?",
    "options": [
      "Voice Assistant",
      "Self-driving car",
      "Spam filter",
      "Recommendation system"
    ],
    "correctAnswer": "Voice Assistant",
    "explanation": "Google Assistant, Siri, Alexa போன்றவை நம் குரலை புரிந்துகொண்டு பதிலளிக்கும் voice assistant பயன்பாடுகள்."
  },
  {
    "id": "ai-l1-q5",
    "type": "mcq",
    "question": "YouTube, Netflix நமக்கு பிடித்த வீடியோக்களை பரிந்துரைப்பது எதற்கு உதாரணம்?",
    "options": [
      "Recommendation System",
      "Voice Assistant",
      "Turing Test",
      "Expert System"
    ],
    "correctAnswer": "Recommendation System",
    "explanation": "YouTube, Netflix நம் விருப்பங்களை AI மூலம் கற்றுக்கொண்டு பரிந்துரைகளை தருகின்றன."
  },
  {
    "id": "ai-l1-q6",
    "type": "mcq",
    "question": "AI-க்கு அதிக data கொடுத்தால் என்ன நடக்கும்?",
    "options": [
      "AI மேலும் நன்றாக கற்றுக்கொள்ளும்",
      "AI மெதுவாக இயங்கும்",
      "AI செயல்படாது",
      "AI-ன் அளவு குறையும்"
    ],
    "correctAnswer": "AI மேலும் நன்றாக கற்றுக்கொள்ளும்",
    "explanation": "AI data-லிருந்து கற்றுக்கொள்கிறது, எனவே அதிக data இருந்தால் அதன் கற்றல் மேம்படும்."
  },
  {
    "id": "ai-l1-q7",
    "type": "mcq",
    "question": "சாதாரண programming மற்றும் AI-க்கு இடையேயான முக்கிய வேறுபாடு என்ன?",
    "options": [
      "சாதாரண program-ல் நாமே ஒவ்வொரு படியும் எழுதுவோம், AI-ல் கணினி தானாக கற்கும்",
      "AI எப்போதும் வேகமாக இயங்கும்",
      "சாதாரண program-க்கு internet தேவை",
      "AI-க்கு எந்த code-ம் தேவையில்லை"
    ],
    "correctAnswer": "சாதாரண program-ல் நாமே ஒவ்வொரு படியும் எழுதுவோம், AI-ல் கணினி தானாக கற்கும்",
    "explanation": "சாதாரண programming-ல் logic-ஐ மனிதன் எழுதுவான், AI-ல் கணினி data-லிருந்து தானாக கற்றுக்கொள்ளும்."
  },
  {
    "id": "ai-l1-q8",
    "type": "mcq",
    "question": "கீழ்க்கண்டவற்றுள் எது AI-ன் பயன்பாடு அல்ல?",
    "options": [
      "ஒரு simple calculator-ல் கூட்டல் செய்தல்",
      "Spam filter",
      "Self-driving car",
      "Recommendation system"
    ],
    "correctAnswer": "ஒரு simple calculator-ல் கூட்டல் செய்தல்",
    "explanation": "Calculator ஒரு fixed rule அடிப்படையில் இயங்குகிறது, அது தரவிலிருந்து கற்கவில்லை, எனவே அது AI அல்ல."
  },
  {
    "id": "ai-l1-q9",
    "type": "mcq",
    "question": "கீழ்க்கண்ட Python code என்ன செய்கிறது?\ndef check_even_odd(number):\n    if number % 2 == 0:\n        return 'Even'\n    else:\n        return 'Odd'",
    "options": [
      "ஒரு எண் even அல்லது odd என கண்டறிதல்",
      "ஒரு எண்ணை பெருக்குதல்",
      "ஒரு எண்ணை negative ஆக மாற்றுதல்",
      "ஒரு string-ஐ reverse செய்தல்"
    ],
    "correctAnswer": "ஒரு எண் even அல்லது odd என கண்டறிதல்",
    "explanation": "இந்த function எண்ணை 2-ஆல் வகுத்து மீதம் 0 எனில் Even, இல்லையெனில் Odd என தெரிவிக்கும் எளிய rule அடிப்படையிலான logic ஆகும்."
  },
  {
    "id": "ai-l1-q10",
    "type": "mcq",
    "question": "Machine Learning, Deep Learning, NLP ஆகியவை எதன் துணை துறைகளாகும்?",
    "options": [
      "Artificial Intelligence",
      "Database Management",
      "Web Development",
      "Networking"
    ],
    "correctAnswer": "Artificial Intelligence",
    "explanation": "AI ஒரு பெரிய குடை போன்றது, அதற்குள் ML, DL, NLP போன்ற துணை துறைகள் அடங்கும்."
  },
  {
    "id": "ai-l2-q1",
    "type": "mcq",
    "question": "1950-ல் Alan Turing எழுதிய கட்டுரையின் பெயர் என்ன?",
    "options": [
      "Computing Machinery and Intelligence",
      "Attention is All You Need",
      "A Theory of AI",
      "The Rise of Machines"
    ],
    "correctAnswer": "Computing Machinery and Intelligence",
    "explanation": "Alan Turing 1950-ல் 'Computing Machinery and Intelligence' என்ற கட்டுரையில் 'கணினிகள் சிந்திக்க முடியுமா?' என்ற கேள்வியை எழுப்பினார்."
  },
  {
    "id": "ai-l2-q2",
    "type": "mcq",
    "question": "Turing Test என்பது என்ன?",
    "options": [
      "ஒரு கணினியை மனிதனிடமிருந்து வேறுபடுத்தி அறியமுடியாத அளவிற்கு பேசுகிறதா என சோதிப்பது",
      "கணினியின் வேகத்தை அளவிடும் சோதனை",
      "ஒரு நிரலின் bugs-ஐ கண்டறியும் சோதனை",
      "கணினியின் memory திறனை அளவிடும் சோதனை"
    ],
    "correctAnswer": "ஒரு கணினியை மனிதனிடமிருந்து வேறுபடுத்தி அறியமுடியாத அளவிற்கு பேசுகிறதா என சோதிப்பது",
    "explanation": "Turing Test மூலம், ஒரு மனிதனால் கணினியை மனிதன் என்று தவறாக நினைக்கும் அளவிற்கு பதிலளித்தால், அந்த கணினி intelligence கொண்டதாக கருதப்படும்."
  },
  {
    "id": "ai-l2-q3",
    "type": "mcq",
    "question": "'Artificial Intelligence' என்ற சொல் முதன்முதலில் பயன்படுத்தப்பட்ட நிகழ்வு எது?",
    "options": [
      "1956 Dartmouth Conference",
      "1950 Turing கட்டுரை",
      "2012 AlexNet வெற்றி",
      "2022 ChatGPT வெளியீடு"
    ],
    "correctAnswer": "1956 Dartmouth Conference",
    "explanation": "1956-ல் நடந்த Dartmouth Conference-ல் John McCarthy 'Artificial Intelligence' என்ற சொல்லை முதன்முதலில் பயன்படுத்தினார்."
  },
  {
    "id": "ai-l2-q4",
    "type": "mcq",
    "question": "'Artificial Intelligence' என்ற சொல்லை முதன்முதலில் பயன்படுத்தியவர் யார்?",
    "options": [
      "John McCarthy",
      "Alan Turing",
      "Geoffrey Hinton",
      "Sam Altman"
    ],
    "correctAnswer": "John McCarthy",
    "explanation": "John McCarthy 1956 Dartmouth Conference-ல் 'Artificial Intelligence' என்ற சொல்லை உருவாக்கினார்."
  },
  {
    "id": "ai-l2-q5",
    "type": "mcq",
    "question": "AI Winter ஏற்பட காரணம் என்ன?",
    "options": [
      "நிதி குறைவு மற்றும் தொழில்நுட்ப வரம்புகள்",
      "அதிக data கிடைத்தது",
      "ChatGPT வெளியானது",
      "AlexNet வெற்றி பெற்றது"
    ],
    "correctAnswer": "நிதி குறைவு மற்றும் தொழில்நுட்ப வரம்புகள்",
    "explanation": "1970-80-களில் அதிக எதிர்பார்ப்பு, குறைவான computing power, நிதி குறைவு ஆகியவற்றால் AI ஆராய்ச்சி மெதுவானது — இதை AI Winter என்பர்."
  },
  {
    "id": "ai-l2-q6",
    "type": "mcq",
    "question": "2012-ல் Deep Learning revolution தொடங்க காரணமான நிகழ்வு எது?",
    "options": [
      "AlexNet ImageNet போட்டியில் வெற்றி பெற்றது",
      "Dartmouth Conference நடந்தது",
      "ChatGPT வெளியானது",
      "Turing Test அறிமுகமானது"
    ],
    "correctAnswer": "AlexNet ImageNet போட்டியில் வெற்றி பெற்றது",
    "explanation": "2012-ல் AlexNet என்ற Neural Network ImageNet போட்டியில் வெற்றி பெற்று Deep Learning revolution-ஐ தொடங்கியது."
  },
  {
    "id": "ai-l2-q7",
    "type": "mcq",
    "question": "2017-ல் அறிமுகமான, இன்றைய Generative AI-ன் அடிப்படையாக விளங்கும் architecture எது?",
    "options": [
      "Transformer",
      "Expert System",
      "Rule-based System",
      "Fuzzy Logic"
    ],
    "correctAnswer": "Transformer",
    "explanation": "2017-ல் Google வெளியிட்ட 'Attention is All You Need' கட்டுரை மூலம் Transformer architecture அறிமுகமானது."
  },
  {
    "id": "ai-l2-q8",
    "type": "mcq",
    "question": "2022-ல் AI உலகை மாற்றிய நிகழ்வு எது?",
    "options": [
      "ChatGPT வெளியீடு",
      "Dartmouth Conference",
      "Turing Test அறிமுகம்",
      "AlexNet வெற்றி"
    ],
    "correctAnswer": "ChatGPT வெளியீடு",
    "explanation": "2022-ல் OpenAI ChatGPT-ஐ வெளியிட்டது, இது Generative AI காலத்தை தொடங்கி வைத்தது."
  },
  {
    "id": "ai-l2-q9",
    "type": "mcq",
    "question": "ChatGPT ஏன் வரலாற்றில் வேகமாக வளர்ந்த தயாரிப்பாக கருதப்படுகிறது?",
    "options": [
      "2 மாதங்களில் 100 மில்லியன் பயனர்களை அடைந்தது",
      "அது முதல் AI நிரல்",
      "அது Turing Test-ஐ உருவாக்கியது",
      "அது 1956-ல் வெளியானது"
    ],
    "correctAnswer": "2 மாதங்களில் 100 மில்லியன் பயனர்களை அடைந்தது",
    "explanation": "ChatGPT எளிதாக பயன்படுத்தக்கூடியது என்பதால் வெறும் 2 மாதங்களில் 100 மில்லியன் பயனர்களை அடைந்தது."
  },
  {
    "id": "ai-l2-q10",
    "type": "mcq",
    "question": "1960-70-களில் AI ஆராய்ச்சியில் முக்கியமாக உருவாக்கப்பட்டவை எவை?",
    "options": [
      "Expert Systems, Rule-based Systems",
      "Transformer Networks",
      "ChatGPT போன்ற Generative Models",
      "Deep Neural Networks"
    ],
    "correctAnswer": "Expert Systems, Rule-based Systems",
    "explanation": "1960-70-களில் AI ஆராய்ச்சி வேகமாக வளர்ந்து Expert Systems மற்றும் Rule-based Systems உருவாக்கப்பட்டன."
  },
  {
    "id": "ai-l3-q1",
    "type": "mcq",
    "question": "AI-ஐ திறனின் அடிப்படையில் எத்தனை முக்கிய வகைகளாக பிரிக்கலாம்?",
    "options": [
      "மூன்று",
      "இரண்டு",
      "நான்கு",
      "ஐந்து"
    ],
    "correctAnswer": "மூன்று",
    "explanation": "AI-ஐ Narrow AI, General AI, Super AI என மூன்று வகைகளாக திறனின் அடிப்படையில் பிரிக்கலாம்."
  },
  {
    "id": "ai-l3-q2",
    "type": "mcq",
    "question": "Narrow AI (Weak AI) என்றால் என்ன?",
    "options": [
      "ஒரு குறிப்பிட்ட பணியை மட்டும் செய்யும் AI",
      "மனிதனை விட சிறந்த AI",
      "எந்த பணியையும் செய்யக்கூடிய AI",
      "உணர்வுகள் கொண்ட AI"
    ],
    "correctAnswer": "ஒரு குறிப்பிட்ட பணியை மட்டும் செய்யும் AI",
    "explanation": "Narrow AI ஒரே ஒரு பணியை மட்டும் சிறப்பாக செய்யும் AI, உதாரணமாக spam filter, face recognition."
  },
  {
    "id": "ai-l3-q3",
    "type": "mcq",
    "question": "நாம் இன்று பயன்படுத்தும் அனைத்து AI-ம் பொதுவாக எந்த வகையை சேர்ந்தது?",
    "options": [
      "Narrow AI",
      "General AI",
      "Super AI",
      "Self-Aware AI"
    ],
    "correctAnswer": "Narrow AI",
    "explanation": "தற்போதைய AI அமைப்புகள் அனைத்தும் ஒரு குறிப்பிட்ட பணியை மட்டும் செய்யும் Narrow AI வகையை சேர்ந்தவை."
  },
  {
    "id": "ai-l3-q4",
    "type": "mcq",
    "question": "General AI (AGI) குறித்த சரியான கூற்று எது?",
    "options": [
      "மனிதனைப் போல எந்த பணியையும் செய்யக்கூடிய AI, இன்னும் உருவாக்கப்படவில்லை",
      "இது spam filter-ல் பயன்படுகிறது",
      "இது இப்போது எல்லா மொபைலிலும் உள்ளது",
      "இது Reactive Machine வகையை சேர்ந்தது"
    ],
    "correctAnswer": "மனிதனைப் போல எந்த பணியையும் செய்யக்கூடிய AI, இன்னும் உருவாக்கப்படவில்லை",
    "explanation": "General AI (Strong AI/AGI) மனிதனைப் போல பல்வேறு பணிகளை செய்யக்கூடியது, ஆனால் இது இன்னும் ஆராய்ச்சி நிலையில் உள்ளது."
  },
  {
    "id": "ai-l3-q5",
    "type": "mcq",
    "question": "Super AI (ASI) பற்றிய சரியான விளக்கம் எது?",
    "options": [
      "மனித நுண்ணறிவை விட சிறந்த AI, இன்னும் கற்பனையில் மட்டுமே உள்ளது",
      "spam filter போன்ற எளிய AI",
      "இப்போது பரவலாக பயன்பாட்டில் உள்ளது",
      "Reactive Machine-ன் இன்னொரு பெயர்"
    ],
    "correctAnswer": "மனித நுண்ணறிவை விட சிறந்த AI, இன்னும் கற்பனையில் மட்டுமே உள்ளது",
    "explanation": "Super AI மனித நுண்ணறிவை மிஞ்சும் AI, இது தற்போது கற்பனை நிலையில் மட்டுமே உள்ளது."
  },
  {
    "id": "ai-l3-q6",
    "type": "mcq",
    "question": "Functionality அடிப்படையில் AI-ஐ பிரிக்கும் வகைகளில் நினைவாற்றல் இல்லாத AI எது?",
    "options": [
      "Reactive Machines",
      "Limited Memory",
      "Theory of Mind",
      "Self-Aware"
    ],
    "correctAnswer": "Reactive Machines",
    "explanation": "Reactive Machines-க்கு நினைவாற்றல் இல்லை; Deep Blue chess engine இதற்கு உதாரணம்."
  },
  {
    "id": "ai-l3-q7",
    "type": "mcq",
    "question": "Self-driving car எந்த Functionality வகை AI-க்கு உதாரணம்?",
    "options": [
      "Limited Memory",
      "Reactive Machines",
      "Theory of Mind",
      "Self-Aware"
    ],
    "correctAnswer": "Limited Memory",
    "explanation": "தன்னியக்க கார் சாலையை கவனித்து குறுகிய கால நினைவு கொண்டு ஓட்டுகிறது, இது Limited Memory AI ஆகும்."
  },
  {
    "id": "ai-l3-q8",
    "type": "mcq",
    "question": "ChatGPT எந்த வகை AI ஆகும்?",
    "options": [
      "Narrow AI, ஆனால் மிகவும் மேம்பட்டது",
      "General AI (AGI)",
      "Super AI (ASI)",
      "Self-Aware AI"
    ],
    "correctAnswer": "Narrow AI, ஆனால் மிகவும் மேம்பட்டது",
    "explanation": "ChatGPT ஒரே ஒரு பணியை (text generation) செய்கிறது, எனவே இது மிகவும் மேம்பட்ட Narrow AI ஆகும்."
  },
  {
    "id": "ai-l3-q9",
    "type": "mcq",
    "question": "மற்றவர் உணர்வுகளை புரிந்துகொள்ளும் திறன் கொண்ட AI வகை எது?",
    "options": [
      "Theory of Mind",
      "Reactive Machines",
      "Narrow AI",
      "Weak AI"
    ],
    "correctAnswer": "Theory of Mind",
    "explanation": "Theory of Mind AI மற்றவர் உணர்வுகள், எண்ணங்களை புரிந்துகொள்ளும் திறன் கொண்டது, இது இன்னும் எதிர்காலத் திட்டமாக உள்ளது."
  },
  {
    "id": "ai-l3-q10",
    "type": "mcq",
    "question": "Deep Blue chess engine எந்த வகை AI-க்கு உதாரணம்?",
    "options": [
      "Reactive Machines",
      "Limited Memory",
      "Theory of Mind",
      "Self-Aware"
    ],
    "correctAnswer": "Reactive Machines",
    "explanation": "Deep Blue நினைவாற்றல் இல்லாமல் நேரடியாக தற்போதைய நிலைக்கு மட்டும் பதிலளிக்கும் Reactive Machine வகை AI ஆகும்."
  },
  {
    "id": "ai-l4-q1",
    "type": "mcq",
    "question": "AI, ML, DL ஆகியவற்றின் உறவை எப்படி விவரிக்கலாம்?",
    "options": [
      "AI ⊃ ML ⊃ DL — AI பெரியது, அதற்குள் ML, அதற்குள் DL",
      "DL ⊃ ML ⊃ AI",
      "AI, ML, DL மூன்றும் தனித்தனியானவை, உறவு இல்லை",
      "ML ⊃ AI ⊃ DL"
    ],
    "correctAnswer": "AI ⊃ ML ⊃ DL — AI பெரியது, அதற்குள் ML, அதற்குள் DL",
    "explanation": "AI என்பது பெரிய குடை, அதற்குள் ML வரும், ML-க்குள் DL வரும் என்ற concentric உறவு உள்ளது."
  },
  {
    "id": "ai-l4-q2",
    "type": "mcq",
    "question": "Machine Learning (ML) என்றால் என்ன?",
    "options": [
      "கணினியை தரவிலிருந்து கற்கச் செய்யும் தொழில்நுட்பம்",
      "கணினியின் hardware-ஐ மேம்படுத்தும் முறை",
      "ஒரு web design மொழி",
      "எல்லா பணிக்கும் rule எழுதும் முறை"
    ],
    "correctAnswer": "கணினியை தரவிலிருந்து கற்கச் செய்யும் தொழில்நுட்பம்",
    "explanation": "ML என்பது AI-ன் ஒரு பகுதி, இதில் கணினி ஒவ்வொரு படியையும் நாம் எழுதாமல் data-லிருந்து pattern-ஐ தானாக கண்டறியும்."
  },
  {
    "id": "ai-l4-q3",
    "type": "mcq",
    "question": "Deep Learning (DL) எதை பயன்படுத்தி கற்கிறது?",
    "options": [
      "Neural Network (பல layers)",
      "Rule-based logic மட்டும்",
      "Fuzzy Logic மட்டும்",
      "Database queries"
    ],
    "correctAnswer": "Neural Network (பல layers)",
    "explanation": "DL பல அடுக்குகள் (layers) கொண்ட Neural Network மூலம் சிக்கலான pattern-களை கண்டறிகிறது."
  },
  {
    "id": "ai-l4-q4",
    "type": "mcq",
    "question": "ML மற்றும் DL-க்கு இடையேயான முக்கிய வேறுபாடு என்ன?",
    "options": [
      "DL Neural Network பயன்படுத்துகிறது, ML-க்கு feature engineering தேவை",
      "ML-க்கு மட்டும் data தேவை, DL-க்கு தேவையில்லை",
      "DL மட்டும் AI-ன் பகுதி, ML அல்ல",
      "ML எப்போதும் DL-ஐ விட வேகமானது"
    ],
    "correctAnswer": "DL Neural Network பயன்படுத்துகிறது, ML-க்கு feature engineering தேவை",
    "explanation": "ML-ல் feature engineering தேவை, ஆனால் DL தானாகவே feature-களை Neural Network மூலம் கற்றுக்கொள்ளும்."
  },
  {
    "id": "ai-l4-q5",
    "type": "mcq",
    "question": "DL-க்கு பொதுவாக என்ன அதிகமாக தேவைப்படுகிறது?",
    "options": [
      "அதிக data மற்றும் GPU",
      "குறைந்த data மட்டும்",
      "மட்டும் rule-கள்",
      "internet connection மட்டும்"
    ],
    "correctAnswer": "அதிக data மற்றும் GPU",
    "explanation": "DL சிக்கலான Neural Network-களை பயிற்சி செய்ய அதிக data மற்றும் அதிக கணக்கீட்டு திறன் (GPU) தேவைப்படுகிறது."
  },
  {
    "id": "ai-l4-q6",
    "type": "mcq",
    "question": "ஒரு chess program-ல் ஒவ்வொரு move-ம் rule-ஆல் தீர்மானிக்கப்பட்டால், அது எதற்கு உதாரணம்?",
    "options": [
      "AI (Rule-based), ஆனால் ML அல்ல",
      "ML மட்டும்",
      "DL மட்டும்",
      "Machine Learning-ன் ஒரு வகை"
    ],
    "correctAnswer": "AI (Rule-based), ஆனால் ML அல்ல",
    "explanation": "Rule-based அமைப்புகள் AI-ன் ஒரு பகுதி, ஆனால் அவை தரவிலிருந்து கற்காததால் ML அல்ல."
  },
  {
    "id": "ai-l4-q7",
    "type": "mcq",
    "question": "வீட்டின் அளவு, இடம், வயது ஆகிய data-ஐ கொண்டு விலையை predict செய்வது எதற்கு உதாரணம்?",
    "options": [
      "Machine Learning",
      "Rule-based System",
      "Fuzzy Logic",
      "Expert System மட்டும்"
    ],
    "correctAnswer": "Machine Learning",
    "explanation": "House price prediction data-லிருந்து pattern-ஐ கற்று predict செய்வதால் இது ML-க்கு நல்ல உதாரணம்."
  },
  {
    "id": "ai-l4-q8",
    "type": "mcq",
    "question": "முகத்தை அடையாளம் காண CNN (Neural Network) பயன்படுத்துவது எதற்கு உதாரணம்?",
    "options": [
      "Deep Learning",
      "Rule-based AI",
      "Fuzzy Logic",
      "Expert System"
    ],
    "correctAnswer": "Deep Learning",
    "explanation": "Face recognition-க்கு CNN போன்ற Neural Network பயன்படுத்துவது Deep Learning-க்கு உதாரணம்."
  },
  {
    "id": "ai-l4-q9",
    "type": "mcq",
    "question": "ChatGPT-ஐ பற்றி பின்வரும் கூற்றுகளில் சரியானது எது?",
    "options": [
      "ChatGPT AI, ML, DL மூன்றுமே ஆகும்",
      "ChatGPT AI மட்டும், ML அல்ல",
      "ChatGPT ML மட்டும், DL அல்ல",
      "ChatGPT-க்கு AI, ML, DL தொடர்பே இல்லை"
    ],
    "correctAnswer": "ChatGPT AI, ML, DL மூன்றுமே ஆகும்",
    "explanation": "ChatGPT மனித போல உரையாடும் AI, data-லிருந்து கற்ற ML, Transformer Neural Network பயன்படுத்தும் DL — மூன்றுமே ஆகும்."
  },
  {
    "id": "ai-l4-q10",
    "type": "mcq",
    "question": "சிறிய data மற்றும் எளிய பணிக்கு பொதுவாக எது சிறந்தது?",
    "options": [
      "ML",
      "DL",
      "Super AI",
      "Theory of Mind AI"
    ],
    "correctAnswer": "ML",
    "explanation": "சிறிய data, எளிய பணிக்கு ML போதுமானது; பெரிய data, சிக்கலான பணிக்கு DL சிறந்தது."
  },
  {
    "id": "ai-l5-q1",
    "type": "mcq",
    "question": "சுகாதாரத் துறையில் AI எதற்கு பயன்படுகிறது?",
    "options": [
      "X-ray, MRI படங்களை ஆராய்ந்து நோய் கண்டறிதல்",
      "மட்டும் மருந்து விற்பனை செய்தல்",
      "மருத்துவமனை கட்டிடம் கட்டுதல்",
      "நோயாளிகளுக்கு உணவு தயாரித்தல்"
    ],
    "correctAnswer": "X-ray, MRI படங்களை ஆராய்ந்து நோய் கண்டறிதல்",
    "explanation": "AI மருத்துவ படங்களை ஆராய்ந்து நோய்களை வேகமாக கண்டறிய உதவுகிறது, IBM Watson புற்றுநோய் கண்டறிதலில் பயன்படுகிறது."
  },
  {
    "id": "ai-l5-q2",
    "type": "mcq",
    "question": "கல்வித் துறையில் AI-ன் பயன்பாடு எது?",
    "options": [
      "Personalized learning மற்றும் AI tutor",
      "மட்டும் தேர்வு நடத்துதல்",
      "பள்ளி கட்டிடம் கட்டுதல்",
      "மாணவர் சீருடை தயாரித்தல்"
    ],
    "correctAnswer": "Personalized learning மற்றும் AI tutor",
    "explanation": "AI ஒவ்வொரு மாணவனுக்கும் ஏற்றபடி கற்பிக்க உதவுகிறது, Khan Academy AI tutor இதற்கு உதாரணம்."
  },
  {
    "id": "ai-l5-q3",
    "type": "mcq",
    "question": "விவசாயத்தில் AI எப்படி பயன்படுகிறது?",
    "options": [
      "பயிர் நோய் கண்டறிதல் மற்றும் விளைச்சல் prediction",
      "மட்டும் நிலம் அளத்தல்",
      "விதைகளை கையால் விதைத்தல்",
      "மண் வண்ணத்தை மாற்றுதல்"
    ],
    "correctAnswer": "பயிர் நோய் கண்டறிதல் மற்றும் விளைச்சல் prediction",
    "explanation": "AI drone மூலம் பயிர் கண்காணிப்பு, நோய் கண்டறிதல், விளைச்சல் prediction ஆகியவற்றில் உதவுகிறது."
  },
  {
    "id": "ai-l5-q4",
    "type": "mcq",
    "question": "Amazon, Flipkart போன்ற வணிக நிறுவனங்கள் AI-ஐ எதற்கு பயன்படுத்துகின்றன?",
    "options": [
      "Recommendation system, fraud detection",
      "மட்டும் பொருட்களை பேக் செய்தல்",
      "கடை கட்டிடம் கட்டுதல்",
      "ஊழியர்களுக்கு சம்பளம் வழங்குதல்"
    ],
    "correctAnswer": "Recommendation system, fraud detection",
    "explanation": "வணிக நிறுவனங்கள் AI-ஐ recommendation system, chatbot, fraud detection, demand forecasting ஆகியவற்றில் பயன்படுத்துகின்றன."
  },
  {
    "id": "ai-l5-q5",
    "type": "mcq",
    "question": "போக்குவரத்துத் துறையில் AI-ன் முக்கிய பயன்பாடு எது?",
    "options": [
      "Self-driving car மற்றும் traffic prediction",
      "மட்டும் பேருந்து டிக்கெட் விற்பனை",
      "சாலை கட்டுதல்",
      "எரிபொருள் நிரப்புதல்"
    ],
    "correctAnswer": "Self-driving car மற்றும் traffic prediction",
    "explanation": "Tesla, Waymo போன்ற self-driving car மற்றும் Google Maps traffic prediction AI பயன்படுத்துகின்றன."
  },
  {
    "id": "ai-l5-q6",
    "type": "mcq",
    "question": "IBM Watson எந்தத் துறையில் நோய் கண்டறிதலில் உதவுகிறது?",
    "options": [
      "புற்றுநோய் கண்டறிதல்",
      "விவசாய பயிர் கண்காணிப்பு",
      "traffic prediction",
      "credit scoring"
    ],
    "correctAnswer": "புற்றுநோய் கண்டறிதல்",
    "explanation": "IBM Watson மருத்துவ தரவை பகுப்பாய்வு செய்து புற்றுநோய் கண்டறிதலில் மருத்துவர்களுக்கு உதவுகிறது."
  },
  {
    "id": "ai-l5-q7",
    "type": "mcq",
    "question": "நிதித் துறையில் AI எதற்கு பயன்படுத்தப்படுகிறது?",
    "options": [
      "Credit scoring, algorithmic trading, fraud detection",
      "மட்டும் ATM இயங்குதல்",
      "வங்கி கட்டிடம் வடிவமைத்தல்",
      "பணத்தை அச்சிடுதல்"
    ],
    "correctAnswer": "Credit scoring, algorithmic trading, fraud detection",
    "explanation": "நிதித் துறையில் AI credit scoring, algorithmic trading மற்றும் மோசடி கண்டறிதலில் பயன்படுகிறது."
  },
  {
    "id": "ai-l5-q8",
    "type": "mcq",
    "question": "AlphaGo எந்தத் துறையில் AI பயன்பாட்டிற்கு உதாரணம்?",
    "options": [
      "பொழுதுபோக்கு / game playing",
      "சுகாதாரம்",
      "விவசாயம்",
      "போக்குவரத்து"
    ],
    "correctAnswer": "பொழுதுபோக்கு / game playing",
    "explanation": "AlphaGo ஒரு AI game playing அமைப்பு, இது Go விளையாட்டில் மனிதர்களை வென்றது."
  },
  {
    "id": "ai-l5-q9",
    "type": "mcq",
    "question": "'AI மருத்துவரை மாற்றுமா?' என்ற கேள்விக்கு பாடத்தின்படி சரியான பதில் எது?",
    "options": [
      "இல்லை, AI மருத்துவருக்கு உதவுகிறது, இறுதி முடிவு மருத்துவரே எடுப்பார்",
      "ஆம், AI முழுவதுமாக மருத்துவரை மாற்றிவிடும்",
      "AI மருத்துவத் துறையில் பயன்படுவதே இல்லை",
      "AI மருத்துவமனையை நடத்தும்"
    ],
    "correctAnswer": "இல்லை, AI மருத்துவருக்கு உதவுகிறது, இறுதி முடிவு மருத்துவரே எடுப்பார்",
    "explanation": "AI வேகமாக படங்களை ஆராய்ந்து தகவல் தருகிறது, ஆனால் இறுதி மருத்துவ முடிவை மருத்துவரே எடுக்கிறார்."
  },
  {
    "id": "ai-l5-q10",
    "type": "mcq",
    "question": "உற்பத்தித் துறையில் (manufacturing) AI-ன் பயன்பாடு எது?",
    "options": [
      "Quality control மற்றும் predictive maintenance",
      "மட்டும் தொழிலாளர் ஆட்சேர்ப்பு",
      "கட்டிடங்கள் கட்டுதல்",
      "சம்பள கணக்கீடு மட்டும்"
    ],
    "correctAnswer": "Quality control மற்றும் predictive maintenance",
    "explanation": "உற்பத்தித் துறையில் AI quality control, predictive maintenance மற்றும் robot automation-ல் பயன்படுகிறது."
  },
  {
    "id": "ai-l6-q1",
    "type": "mcq",
    "question": "AI-ன் கீழ் வரும் தொழில்நுட்பங்களில் மனித மொழியை கணினி புரிந்துகொள்ளச் செய்வது எது?",
    "options": [
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Robotics",
      "Fuzzy Logic"
    ],
    "correctAnswer": "Natural Language Processing (NLP)",
    "explanation": "NLP என்பது Tamil, English போன்ற மனித மொழிகளை கணினி புரிந்துகொள்ளச் செய்யும் தொழில்நுட்பம். Chatbot, translation இதற்கு உதாரணம்."
  },
  {
    "id": "ai-l6-q2",
    "type": "mcq",
    "question": "படங்களையும் வீடியோக்களையும் கணினி புரிந்துகொள்ளச் செய்யும் தொழில்நுட்பம் எது?",
    "options": [
      "Computer Vision",
      "Speech Recognition",
      "NLP",
      "Expert Systems"
    ],
    "correctAnswer": "Computer Vision",
    "explanation": "Computer Vision மூலம் face recognition, object detection, OCR போன்ற பணிகள் செய்யப்படுகின்றன."
  },
  {
    "id": "ai-l6-q3",
    "type": "mcq",
    "question": "Google Translate எந்த AI தொழில்நுட்பத்தை பயன்படுத்துகிறது?",
    "options": [
      "NLP",
      "Robotics",
      "Computer Vision",
      "Fuzzy Logic"
    ],
    "correctAnswer": "NLP",
    "explanation": "Google Translate தமிழை ஆங்கிலத்திற்கு மாற்ற Natural Language Processing தொழில்நுட்பத்தை பயன்படுத்துகிறது."
  },
  {
    "id": "ai-l6-q4",
    "type": "mcq",
    "question": "மொபைல் face unlock எந்த தொழில்நுட்பத்தை பயன்படுத்துகிறது?",
    "options": [
      "Computer Vision",
      "NLP",
      "Speech Recognition",
      "Planning & Optimization"
    ],
    "correctAnswer": "Computer Vision",
    "explanation": "முகத்தை அடையாளம் காண Computer Vision தொழில்நுட்பம் பயன்படுத்தப்படுகிறது."
  },
  {
    "id": "ai-l6-q5",
    "type": "mcq",
    "question": "குரலை உரையாக மாற்றும் தொழில்நுட்பம் எது?",
    "options": [
      "Speech Recognition",
      "Computer Vision",
      "Expert Systems",
      "Robotics"
    ],
    "correctAnswer": "Speech Recognition",
    "explanation": "Google Assistant, Siri போன்றவை Speech Recognition தொழில்நுட்பத்தை பயன்படுத்தி குரலை உரையாக மாற்றுகின்றன."
  },
  {
    "id": "ai-l6-q6",
    "type": "mcq",
    "question": "ஒரு துறை நிபுணரின் அறிவை கணினியில் உருவாக்கும் தொழில்நுட்பம் எது?",
    "options": [
      "Expert Systems",
      "Fuzzy Logic",
      "Robotics",
      "NLP"
    ],
    "correctAnswer": "Expert Systems",
    "explanation": "Expert Systems மருத்துவ நோய் கண்டறிதல் போன்ற பணிகளுக்கு நிபுணரின் அறிவை கணினியில் பயன்படுத்துகிறது."
  },
  {
    "id": "ai-l6-q7",
    "type": "mcq",
    "question": "வாஷிங் மெஷின், AC போன்றவற்றில் தெளிவற்ற தகவலை கையாள பயன்படும் தொழில்நுட்பம் எது?",
    "options": [
      "Fuzzy Logic",
      "Deep Learning",
      "NLP",
      "Computer Vision"
    ],
    "correctAnswer": "Fuzzy Logic",
    "explanation": "Fuzzy Logic தெளிவற்ற (fuzzy) தகவலை கையாள்வதற்காக வாஷிங் மெஷின், AC போன்றவற்றில் பயன்படுகிறது."
  },
  {
    "id": "ai-l6-q8",
    "type": "mcq",
    "question": "Machine Learning-ன் மூன்று முக்கிய வகைகள் எவை?",
    "options": [
      "Supervised, Unsupervised, Reinforcement Learning",
      "Narrow, General, Super AI",
      "Robotics, NLP, Vision",
      "Data, Model, Output"
    ],
    "correctAnswer": "Supervised, Unsupervised, Reinforcement Learning",
    "explanation": "Machine Learning-ஐ Supervised, Unsupervised, Reinforcement Learning என மூன்று வகையாக பிரிக்கலாம்."
  },
  {
    "id": "ai-l6-q9",
    "type": "mcq",
    "question": "Industrial robot, surgical robot ஆகியவை எந்த AI தொழில்நுட்பத்தின் கீழ் வருகின்றன?",
    "options": [
      "Robotics",
      "NLP",
      "Speech Recognition",
      "Fuzzy Logic"
    ],
    "correctAnswer": "Robotics",
    "explanation": "AI கொண்ட robot-கள் Robotics தொழில்நுட்பத்தின் கீழ் வருகின்றன."
  },
  {
    "id": "ai-l6-q10",
    "type": "mcq",
    "question": "NLP மற்றும் Computer Vision-ன் முக்கிய வேறுபாடு என்ன?",
    "options": [
      "NLP உரை/மொழியை கையாளுகிறது, Computer Vision படம்/வீடியோவை கையாளுகிறது",
      "இரண்டும் ஒன்றுதான்",
      "NLP படங்களை கையாளுகிறது",
      "Computer Vision குரலை மட்டும் கையாளுகிறது"
    ],
    "correctAnswer": "NLP உரை/மொழியை கையாளுகிறது, Computer Vision படம்/வீடியோவை கையாளுகிறது",
    "explanation": "NLP மொழி சார்ந்த தரவை, Computer Vision படம்/வீடியோ சார்ந்த தரவை கையாள்கிறது."
  },
  {
    "id": "ai-l7-q1",
    "type": "mcq",
    "question": "AI-க்கு அதிகமான தரவு தேவை என்பது எந்த limitation-ஐ குறிக்கிறது?",
    "options": [
      "Data Dependency",
      "Hallucination",
      "Bias",
      "Explainability"
    ],
    "correctAnswer": "Data Dependency",
    "explanation": "AI data-லிருந்து கற்றுக்கொள்வதால் அதிக data தேவை. குறைவான data தவறான முடிவுகளுக்கு வழிவகுக்கும்."
  },
  {
    "id": "ai-l7-q2",
    "type": "mcq",
    "question": "ChatGPT இல்லாத தகவலை நம்பத்தோடு உருவாக்கும் பிரச்சினை எது?",
    "options": [
      "Hallucination",
      "Bias",
      "Overfitting",
      "Explainability"
    ],
    "correctAnswer": "Hallucination",
    "explanation": "LLM போன்ற AI models சரியில்லாத தகவலை நம்பகமான தோற்றத்தில் உருவாக்குவதை Hallucination என்கிறோம்."
  },
  {
    "id": "ai-l7-q3",
    "type": "mcq",
    "question": "Facial recognition system சில இனத்தவரை தவறாக அடையாளம் காண்பது எதனால்?",
    "options": [
      "Bias",
      "Hallucination",
      "Energy Consumption",
      "Common Sense"
    ],
    "correctAnswer": "Bias",
    "explanation": "Training data-ல் உள்ள bias காரணமாக facial recognition சில இனத்தவரை தவறாக அடையாளம் காணலாம்."
  },
  {
    "id": "ai-l7-q4",
    "type": "mcq",
    "question": "Deep Learning model-கள் 'black box' என அழைக்கப்படுவதற்கு காரணம் என்ன?",
    "options": [
      "எப்படி முடிவெடுத்தது என்பதை விளக்க முடியாது",
      "அதிக மின்சாரம் தேவை",
      "பொது அறிவு இல்லை",
      "தரவு தேவை"
    ],
    "correctAnswer": "எப்படி முடிவெடுத்தது என்பதை விளக்க முடியாது",
    "explanation": "Deep Learning model-கள் தங்கள் முடிவை எளிதில் விளக்க முடியாததால் black box எனப்படுகின்றன — இதுவே Explainability பிரச்சினை."
  },
  {
    "id": "ai-l7-q5",
    "type": "mcq",
    "question": "ஒரு குழந்தை புரிந்துகொள்ளும் விஷயத்தை AI புரிந்துகொள்ள முடியாதது எந்த limitation?",
    "options": [
      "Common Sense",
      "Bias",
      "Energy Consumption",
      "Security"
    ],
    "correctAnswer": "Common Sense",
    "explanation": "AI-க்கு பொது அறிவு (Common Sense) இல்லாததால் எளிய விஷயங்களை புரிந்துகொள்ள முடியாது."
  },
  {
    "id": "ai-l7-q6",
    "type": "mcq",
    "question": "GPT-3 போன்ற model-ஐ train செய்ய அதிக மின்சாரம் தேவை என்பது எந்த limitation?",
    "options": [
      "Energy Consumption",
      "Data Dependency",
      "Creativity",
      "Common Sense"
    ],
    "correctAnswer": "Energy Consumption",
    "explanation": "பெரிய AI model-களை train செய்ய அதிக மின்சாரம் (~190 GWh போன்று) தேவைப்படுகிறது."
  },
  {
    "id": "ai-l7-q7",
    "type": "mcq",
    "question": "AI-ஐ ஏமாற்றி தவறான முடிவு எடுக்க வைக்கும் தாக்குதல் எது?",
    "options": [
      "Adversarial Attack",
      "Data Dependency",
      "Hallucination",
      "Explainability"
    ],
    "correctAnswer": "Adversarial Attack",
    "explanation": "AI-ஐ வேண்டுமென்றே தவறாக செயல்பட வைக்கும் தாக்குதல் Adversarial Attack எனப்படும் — இது Security பிரச்சினை."
  },
  {
    "id": "ai-l7-q8",
    "type": "mcq",
    "question": "AI முழுமையான புதிய கருத்தை உருவாக்க முடியாமல் இருக்கும் limitation எது?",
    "options": [
      "Creativity",
      "Bias",
      "Security",
      "Energy Consumption"
    ],
    "correctAnswer": "Creativity",
    "explanation": "AI இருக்கும் data-வை வைத்து மட்டுமே உருவாக்க முடியும், முழுமையான புதிய கருத்தை உருவாக்க முடியாது."
  },
  {
    "id": "ai-l7-q9",
    "type": "mcq",
    "question": "AI உரையை generate செய்தாலும் அதன் பொருளை உண்மையில் புரிந்துகொள்ளாதது எது?",
    "options": [
      "No True Understanding",
      "Hallucination",
      "Bias",
      "Data Dependency"
    ],
    "correctAnswer": "No True Understanding",
    "explanation": "AI உரையை உருவாக்கினாலும், அதன் உண்மையான பொருளை மனிதனைப் போல புரிந்துகொள்வதில்லை."
  },
  {
    "id": "ai-l7-q10",
    "type": "mcq",
    "question": "பொது அறிவு, creativity, context understanding-ல் யார் சிறந்தவர்?",
    "options": [
      "மனிதன்",
      "AI",
      "இருவரும் சமம்",
      "Robot"
    ],
    "correctAnswer": "மனிதன்",
    "explanation": "வேகம், data analysis-ல் AI சிறந்தாலும், common sense, creativity, context understanding-ல் மனிதனே சிறந்தவன்."
  },
  {
    "id": "ai-l8-q1",
    "type": "mcq",
    "question": "மனிதனைப் போல எந்த பணியையும் செய்யக்கூடிய AI-ன் எதிர்கால இலக்கு எது?",
    "options": [
      "AGI (Artificial General Intelligence)",
      "Narrow AI",
      "Fuzzy Logic",
      "Expert Systems"
    ],
    "correctAnswer": "AGI (Artificial General Intelligence)",
    "explanation": "AGI என்பது மனிதனைப் போல எந்த பணியையும் செய்யக்கூடிய AI, இதை OpenAI, Google போன்ற நிறுவனங்கள் நோக்கமாக கொண்டு வேலை செய்கின்றன."
  },
  {
    "id": "ai-l8-q2",
    "type": "mcq",
    "question": "உரை, படம், வீடியோ, குரல் அனைத்தையும் ஒன்றாக புரிந்துகொள்ளும் AI எது?",
    "options": [
      "Multimodal AI",
      "Edge AI",
      "Quantum AI",
      "Narrow AI"
    ],
    "correctAnswer": "Multimodal AI",
    "explanation": "GPT-4o, Gemini போன்றவை Multimodal AI-க்கு உதாரணம் — இவை பல வகை தரவை ஒன்றாக புரிந்துகொள்கின்றன."
  },
  {
    "id": "ai-l8-q3",
    "type": "mcq",
    "question": "AI-ஐ cloud-ல் அல்லாமல் device-லேயே இயக்குவது எது?",
    "options": [
      "Edge AI",
      "Quantum AI",
      "Multimodal AI",
      "AGI"
    ],
    "correctAnswer": "Edge AI",
    "explanation": "Edge AI மொபைல், IoT device-லேயே இயங்குவதால் வேகம் அதிகரிக்கும் மற்றும் privacy பாதுகாக்கப்படும்."
  },
  {
    "id": "ai-l8-q4",
    "type": "mcq",
    "question": "Quantum computer-ஐ பயன்படுத்தி AI-ஐ வேகமாக இயக்கும் ஆய்வுத் துறை எது?",
    "options": [
      "Quantum AI",
      "Edge AI",
      "Fuzzy Logic",
      "Multimodal AI"
    ],
    "correctAnswer": "Quantum AI",
    "explanation": "Quantum AI இன்னும் ஆராய்ச்சி நிலையில் உள்ளது, இது Quantum computing-ஐ AI-உடன் இணைக்கிறது."
  },
  {
    "id": "ai-l8-q5",
    "type": "mcq",
    "question": "தானாக flight ticket book செய்வது, email reply செய்வது போன்ற பணிகளை செய்யும் AI எது?",
    "options": [
      "AI Agents",
      "Fuzzy Logic",
      "Expert Systems",
      "AGI மட்டும்"
    ],
    "correctAnswer": "AI Agents",
    "explanation": "AI Agents மனிதனுக்கு பதிலாக தானாக பணிகளை செய்யும் எதிர்கால தொழில்நுட்பம்."
  },
  {
    "id": "ai-l8-q6",
    "type": "mcq",
    "question": "Google DeepMind-ன் AlphaFold எதற்காக பயன்படுத்தப்பட்டது?",
    "options": [
      "Protein structure கண்டறிதல்",
      "Chess விளையாடுதல்",
      "Voice recognition",
      "Image generation"
    ],
    "correctAnswer": "Protein structure கண்டறிதல்",
    "explanation": "AlphaFold அனைத்து protein structure-ஐ கண்டறிந்து மருத்துவ ஆராய்ச்சியில் புரட்சி ஏற்படுத்தியது."
  },
  {
    "id": "ai-l8-q7",
    "type": "mcq",
    "question": "AI-ஐ பாதுகாப்பாக வைக்க ஆராய்ச்சி செய்யும் துறை எது?",
    "options": [
      "AI Safety",
      "AI Regulation",
      "Edge AI",
      "Quantum AI"
    ],
    "correctAnswer": "AI Safety",
    "explanation": "AI Safety என்பது AI-ன் alignment problem போன்றவற்றை தீர்த்து AI-ஐ பாதுகாப்பாக வைக்கும் ஆராய்ச்சி."
  },
  {
    "id": "ai-l8-q8",
    "type": "mcq",
    "question": "அரசுகள் AI-ஐ ஒழுங்குபடுத்த கொண்டு வரும் சட்டத்திற்கு உதாரணம் எது?",
    "options": [
      "EU AI Act",
      "Turing Test",
      "AlphaFold",
      "GPT-4"
    ],
    "correctAnswer": "EU AI Act",
    "explanation": "EU AI Act என்பது AI-ஐ ஒழுங்குபடுத்த ஐரோப்பிய ஒன்றியம் கொண்டுவந்த சட்டம்."
  },
  {
    "id": "ai-l8-q9",
    "type": "mcq",
    "question": "எதிர்காலத்தில் AI மனிதனை முழுமையாக மாற்றுமா என்ற கேள்விக்கு சரியான பதில் எது?",
    "options": [
      "சில பணிகளை எடுத்துக்கொள்ளும், ஆனால் புதிய பணிகளும் உருவாகும்",
      "முழுமையாக மாற்றிவிடும்",
      "எந்த பணியையும் மாற்றாது",
      "AI ஒருபோதும் வளராது"
    ],
    "correctAnswer": "சில பணிகளை எடுத்துக்கொள்ளும், ஆனால் புதிய பணிகளும் உருவாகும்",
    "explanation": "AI சில வேலைகளை எடுத்துக்கொண்டாலும், AI-உடன் வேலை செய்வதற்கான புதிய வாய்ப்புகளும் உருவாகும்."
  },
  {
    "id": "ai-l8-q10",
    "type": "mcq",
    "question": "AI-ன் எதிர்காலத்தில் மனிதனுடன் AI எப்படி செயல்படும் என எதிர்பார்க்கப்படுகிறது?",
    "options": [
      "Human-AI Collaboration வடிவில் இணைந்து வேலை செய்யும்",
      "மனிதனை முழுமையாக மாற்றும்",
      "தனியாக இயங்கும்",
      "மனிதனுக்கு எதிராக செயல்படும்"
    ],
    "correctAnswer": "Human-AI Collaboration வடிவில் இணைந்து வேலை செய்யும்",
    "explanation": "எதிர்காலத்தில் AI மனிதனுக்கு பதிலாக அல்லாமல், மனிதனுடன் சேர்ந்து வேலை செய்யும் என்று எதிர்பார்க்கப்படுகிறது."
  },
  {
    "id": "ai-l9-q1",
    "type": "mcq",
    "question": "AI மனித வாழ்வில் ஏற்படுத்தும் நன்மைகளில் ஒன்று எது?",
    "options": [
      "வேகமாக தகவல் தருதல்",
      "வேலைவாய்ப்பை முழுமையாக அழித்தல்",
      "தரவை அழித்தல்",
      "மனித சிந்தனையை அழித்தல்"
    ],
    "correctAnswer": "வேகமாக தகவல் தருதல்",
    "explanation": "AI மனிதனின் வேலையை எளிதாக்கி, வேகமாக தகவல் தருகிறது என்பது ஒரு முக்கிய நன்மை."
  },
  {
    "id": "ai-l9-q2",
    "type": "mcq",
    "question": "AI காரணமாக மாறக்கூடிய வேலைகளுக்கு உதாரணம் எது?",
    "options": [
      "Data entry, customer service",
      "Doctor decision making",
      "Strategy planning",
      "Emotional counseling"
    ],
    "correctAnswer": "Data entry, customer service",
    "explanation": "AI திரும்ப திரும்ப செய்யப்படும் data entry, basic customer service போன்ற வேலைகளை எடுத்துக்கொள்ளக்கூடும்."
  },
  {
    "id": "ai-l9-q3",
    "type": "mcq",
    "question": "AI மாற்ற முடியாத மனித திறன்கள் எவை?",
    "options": [
      "Critical thinking, creativity, emotional intelligence",
      "Data entry",
      "Repetitive calculation",
      "Basic coding"
    ],
    "correctAnswer": "Critical thinking, creativity, emotional intelligence",
    "explanation": "Critical thinking, creativity, emotional intelligence, adaptability போன்றவை AI மாற்ற முடியாத மனித திறன்கள்."
  },
  {
    "id": "ai-l9-q4",
    "type": "mcq",
    "question": "AI காரணமாக உருவாகக்கூடிய புதிய வேலைவாய்ப்புகளுக்கு உதாரணம் எது?",
    "options": [
      "AI engineer, prompt engineer",
      "Traditional data entry clerk",
      "Manual calculator operator",
      "Typewriter repair"
    ],
    "correctAnswer": "AI engineer, prompt engineer",
    "explanation": "AI வளர்ச்சியால் AI engineer, prompt engineer, AI trainer போன்ற புதிய வேலைவாய்ப்புகள் உருவாகின்றன."
  },
  {
    "id": "ai-l9-q5",
    "type": "mcq",
    "question": "AI + Doctor collaboration-ல் இறுதி முடிவை யார் எடுக்கிறார்?",
    "options": [
      "மருத்துவர்",
      "AI",
      "நோயாளி",
      "Nurse"
    ],
    "correctAnswer": "மருத்துவர்",
    "explanation": "AI X-ray-ஐ ஆராய்ந்து சந்தேகம் உள்ள இடங்களை காட்டும், ஆனால் இறுதி முடிவை மருத்துவரே எடுப்பார்."
  },
  {
    "id": "ai-l9-q6",
    "type": "mcq",
    "question": "AI + Writer உதாரணத்தில் இறுதி editing மற்றும் creativity-ஐ யார் செய்கிறார்?",
    "options": [
      "எழுத்தாளர்",
      "AI",
      "Publisher",
      "Reader"
    ],
    "correctAnswer": "எழுத்தாளர்",
    "explanation": "AI ideas, draft தருகிறது, ஆனால் இறுதி editing மற்றும் creativity-ஐ எழுத்தாளரே செய்கிறார்."
  },
  {
    "id": "ai-l9-q7",
    "type": "mcq",
    "question": "AI-ஐ பொறுப்பாக பயன்படுத்த முக்கியமான கருத்துகள் எவை?",
    "options": [
      "Privacy, bias, fairness",
      "Speed மட்டும்",
      "Cost குறைப்பு மட்டும்",
      "Marketing"
    ],
    "correctAnswer": "Privacy, bias, fairness",
    "explanation": "AI ethics-ன் கீழ் privacy, bias, fairness ஆகியவை பொறுப்பான பயன்பாட்டிற்கு முக்கியம்."
  },
  {
    "id": "ai-l9-q8",
    "type": "mcq",
    "question": "'AI மனிதனை மாற்றாது, ஆனால் AI-ஐ பயன்படுத்தும் மனிதன் பயன்படுத்தாத மனிதனை மாற்றுவான்' — இதன் பொருள் என்ன?",
    "options": [
      "AI கற்றுக்கொள்பவர்களுக்கு வேலை வாய்ப்பு அதிகரிக்கும்",
      "AI அனைவரையும் வேலையில்லாமல் ஆக்கிவிடும்",
      "AI பயன்பாடு அவசியமில்லை",
      "AI மனிதனை முழுமையாக மாற்றிவிடும்"
    ],
    "correctAnswer": "AI கற்றுக்கொள்பவர்களுக்கு வேலை வாய்ப்பு அதிகரிக்கும்",
    "explanation": "AI-ஐ tool ஆக பயன்படுத்த கற்றவர்கள் எதிர்காலத்தில் சிறந்த வாய்ப்புகளை பெறுவார்கள்."
  },
  {
    "id": "ai-l9-q9",
    "type": "mcq",
    "question": "AI-உடன் வேலை செய்ய எந்த திறன்கள் பயன்படும்?",
    "options": [
      "AI tools, prompt engineering, critical thinking",
      "மட்டும் typing speed",
      "மட்டும் physical strength",
      "பழைய தொழில்நுட்பங்கள் மட்டும்"
    ],
    "correctAnswer": "AI tools, prompt engineering, critical thinking",
    "explanation": "AI tools (ChatGPT, Copilot), prompt engineering, critical thinking, domain knowledge இவை AI-உடன் வேலை செய்ய தேவை."
  },
  {
    "id": "ai-l9-q10",
    "type": "mcq",
    "question": "AI + Human collaboration-ல் AI எதை செய்யும், மனிதன் எதை செய்வான்?",
    "options": [
      "AI data analysis செய்யும், மனிதன் strategy மற்றும் empathy தருவான்",
      "AI அனைத்தையும் செய்யும், மனிதன் ஒன்றும் செய்யமாட்டான்",
      "மனிதன் அனைத்தையும் செய்வான், AI ஒன்றும் செய்யாது",
      "இருவரும் ஒரே பணியை மட்டும் செய்வர்"
    ],
    "correctAnswer": "AI data analysis செய்யும், மனிதன் strategy மற்றும் empathy தருவான்",
    "explanation": "AI data analysis, prediction செய்யும். மனிதன் strategy, decision, empathy தருவான் — இணைந்து சிறந்த முடிவு கிடைக்கும்."
  },
  {
    "id": "ai-l10-q1",
    "type": "mcq",
    "question": "AI project lifecycle-ன் முதல் படி எது?",
    "options": [
      "Problem Definition",
      "Model Training",
      "Deployment",
      "Data Collection"
    ],
    "correctAnswer": "Problem Definition",
    "explanation": "AI project-ஐ தொடங்குவதற்கு முன் என்ன பிரச்சினையை தீர்க்க வேண்டும் என்பதை தெளிவாக வரையறுக்க வேண்டும்."
  },
  {
    "id": "ai-l10-q2",
    "type": "mcq",
    "question": "spam மற்றும் non-spam email திரட்டுவது எந்த step-ல் வரும்?",
    "options": [
      "Data Collection",
      "Model Selection",
      "Deployment",
      "Monitoring"
    ],
    "correctAnswer": "Data Collection",
    "explanation": "Problem Definition-க்கு பிறகு தேவையான தரவை திரட்டும் Data Collection step வருகிறது."
  },
  {
    "id": "ai-l10-q3",
    "type": "mcq",
    "question": "text cleaning, feature extraction ஆகியவை எந்த step-ல் நடைபெறும்?",
    "options": [
      "Data Preprocessing",
      "Model Selection",
      "Deployment",
      "Problem Definition"
    ],
    "correctAnswer": "Data Preprocessing",
    "explanation": "Data Preprocessing step-ல் தரவை சுத்தம் செய்து model-க்கு தயார்படுத்துவார்கள்."
  },
  {
    "id": "ai-l10-q4",
    "type": "mcq",
    "question": "Text classification-க்கு எளிதான algorithm எது என code example-ல் காட்டப்பட்டுள்ளது?",
    "options": [
      "Naive Bayes",
      "CNN",
      "Random Forest",
      "K-Means"
    ],
    "correctAnswer": "Naive Bayes",
    "explanation": "Naive Bayes algorithm text classification-க்கு எளிதாகவும் சிறப்பாகவும் பயன்படுகிறது."
  },
  {
    "id": "ai-l10-q5",
    "type": "mcq",
    "question": "TF-IDF vectorization எதற்காக பயன்படுத்தப்படுகிறது?",
    "options": [
      "Feature Extraction",
      "Model Deployment",
      "Data Collection",
      "Monitoring"
    ],
    "correctAnswer": "Feature Extraction",
    "explanation": "TF-IDF உரையை எண்களாக மாற்றி model பயிற்சிக்கு feature extraction செய்கிறது."
  },
  {
    "id": "ai-l10-q6",
    "type": "mcq",
    "question": "model-ன் performance-ஐ தொடர்ந்து கண்காணிக்கும் step எது?",
    "options": [
      "Monitoring",
      "Data Collection",
      "Problem Definition",
      "Preprocessing"
    ],
    "correctAnswer": "Monitoring",
    "explanation": "Deployment-க்கு பிறகு model-ன் performance-ஐ தொடர்ந்து கண்காணிப்பதே Monitoring step."
  },
  {
    "id": "ai-l10-q7",
    "type": "mcq",
    "question": "model-ஐ production-ல் வைப்பது எந்த step?",
    "options": [
      "Deployment",
      "Training",
      "Evaluation",
      "Preprocessing"
    ],
    "correctAnswer": "Deployment",
    "explanation": "Model train மற்றும் evaluate செய்த பிறகு அதை production-ல் பயன்பாட்டிற்கு வைப்பது Deployment."
  },
  {
    "id": "ai-l10-q8",
    "type": "mcq",
    "question": "code example-ல் spam classifier-ன் accuracy எவ்வளவு கிடைத்தது?",
    "options": [
      "1.00",
      "0.50",
      "0.75",
      "0.25"
    ],
    "correctAnswer": "1.00",
    "explanation": "கொடுக்கப்பட்ட எளிய dataset-ல் model 1.00 (100%) accuracy பெற்றது."
  },
  {
    "id": "ai-l10-q9",
    "type": "mcq",
    "question": "Image classification பணிக்கு பொதுவாக பயன்படும் algorithm எது?",
    "options": [
      "CNN",
      "Naive Bayes",
      "TF-IDF",
      "Fuzzy Logic"
    ],
    "correctAnswer": "CNN",
    "explanation": "FAQ-ல் குறிப்பிட்டபடி, Image data-க்கு CNN, Text classification-க்கு Naive Bayes பொருத்தமானது."
  },
  {
    "id": "ai-l10-q10",
    "type": "mcq",
    "question": "AI project-க்கு இலவச dataset பெற பயன்படும் தளம் எது?",
    "options": [
      "Kaggle",
      "GitHub Actions",
      "Docker Hub",
      "npm registry"
    ],
    "correctAnswer": "Kaggle",
    "explanation": "Kaggle என்பது AI/ML projects-க்கு இலவச dataset கிடைக்கும் பிரபலமான தளம்."
  }
];

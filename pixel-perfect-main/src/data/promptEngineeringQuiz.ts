import type { QuizQuestion } from '@/types';

export const promptEngineeringQuizQuestions: QuizQuestion[] = [
  {
    "id": "pe-l1-q1",
    "type": "mcq",
    "question": "Prompt Engineering என்றால் என்ன?",
    "options": [
      "புதிய AI மாடலை உருவாக்குவது",
      "AI-யிடம் இருந்து சிறந்த பதில்களைப் பெற சரியான prompt-ஐ எழுதும் கலை",
      "கம்ப்யூட்டர் ஹார்டுவேர் சரிசெய்தல்",
      "மென்பொருள்களை நிறுவுதல்"
    ],
    "correctAnswer": "AI-யிடம் இருந்து சிறந்த பதில்களைப் பெற சரியான prompt-ஐ எழுதும் கலை",
    "explanation": "AI மாடல்களிடம் (ChatGPT போன்றவை) நாம் விரும்பும் துல்லியமான பதிலை பெற, சரியான முறையில் உள்ளீடுகளை (prompts) வழங்கும் கலை இது."
  },
  {
    "id": "pe-l1-q2",
    "type": "mcq",
    "question": "LLM என்பதன் விரிவாக்கம் என்ன?",
    "options": [
      "Low Level Model",
      "Large Language Model",
      "Long Logic Member",
      "List Language Machine"
    ],
    "correctAnswer": "Large Language Model",
    "explanation": "LLM என்பது பெரிய அளவிலான உரைத் தரவுகளில் (text data) பயிற்றுவிக்கப்பட்ட AI மாடல் ஆகும்."
  },
  {
    "id": "pe-l1-q3",
    "type": "mcq",
    "question": "Text-ன் சிறிய அலகு எது?",
    "options": [
      "Sentence",
      "Paragraph",
      "Token",
      "Bit"
    ],
    "correctAnswer": "Token",
    "explanation": "Token என்பது AI மாடல்கள் மொழியைப் புரிந்துகொள்ளப் பயன்படுத்தும் உரையின் மிகச்சிறிய அலகு ஆகும்."
  },
  {
    "id": "pe-l1-q4",
    "type": "mcq",
    "question": "ஒரு சொல் சராசரியாக எத்தனை token-களைக் கொண்டது?",
    "options": [
      "1-2 tokens",
      "10-20 tokens",
      "50 tokens",
      "100 tokens"
    ],
    "correctAnswer": "1-2 tokens",
    "explanation": "சாதாரணமாக ஒரு ஆங்கிலச் சொல் 1 அல்லது 2 டோக்கன்களாகப் பிரிக்கப்படும்."
  },
  {
    "id": "pe-l1-q5",
    "type": "mcq",
    "question": "Prompt Engineering-ல் 'Context' என்பது எதைக் குறிக்கிறது?",
    "options": [
      "அடுத்த பாடத்தின் தலைப்பு",
      "AI மாடலின் விலை",
      "AI நினைவில் வைத்திருக்கும் முந்தைய உரையாடல் பகுதி",
      "AI பயன்படுத்தும் மின்சாரம்"
    ],
    "correctAnswer": "AI நினைவில் வைத்திருக்கும் முந்தைய உரையாடல் பகுதி",
    "explanation": "உரையாடலின் தொடர்ச்சி அல்லது பின்னணித் தகவலையே Context என்று அழைக்கிறோம்."
  },
  {
    "id": "pe-l1-q6",
    "type": "mcq",
    "question": "ChatGPT என்பது எதன் அடிப்படையில் உருவாக்கப்பட்ட chatbot?",
    "options": [
      "LLM",
      "Excel",
      "SQL Database",
      "Operating System"
    ],
    "correctAnswer": "LLM",
    "explanation": "OpenAI நிறுவனத்தின் LLM தொழில்நுட்பத்தைப் பயன்படுத்தியே ChatGPT உருவாக்கப்பட்டுள்ளது."
  },
  {
    "id": "pe-l1-q7",
    "type": "mcq",
    "question": "AI-க்கு நாம் வழங்கும் உள்ளீடு (input) எவ்வாறு அழைக்கப்படுகிறது?",
    "options": [
      "Reaction",
      "Prompt",
      "Result",
      "Output"
    ],
    "correctAnswer": "Prompt",
    "explanation": "நாம் AI-க்கு அளிக்கும் கட்டளைகள் அல்லது கேள்விகள் 'Prompt' எனப்படும்."
  },
  {
    "id": "pe-l1-q8",
    "type": "mcq",
    "question": "AI வழங்கும் வெளியீடு (output) எவ்வாறு அழைக்கப்படுகிறது?",
    "options": [
      "Source",
      "Input",
      "Response",
      "Code"
    ],
    "correctAnswer": "Response",
    "explanation": "நாம் கொடுத்த பிராம்ட்டிற்கு AI தரும் பதில் 'Response' எனப்படும்."
  },
  {
    "id": "pe-l1-q9",
    "type": "mcq",
    "question": "நல்ல Prompt Engineer ஆக எதைப் புரிந்துகொள்வது அவசியம்?",
    "options": [
      "AI-ன் விலை",
      "Internet வேகம்",
      "AI வேலை செய்யும் முறை, Token மற்றும் Context",
      "Keyboard-ன் அமைப்பு"
    ],
    "correctAnswer": "AI வேலை செய்யும் முறை, Token மற்றும் Context",
    "explanation": "AI எவ்வாறு செயல்படுகிறது, டோக்கன் மற்றும் கான்டெக்ஸ்ட் ஆகியவற்றின் வரம்புகள் என்ன என்பதை அறிவது அவசியம்."
  },
  {
    "id": "pe-l1-q10",
    "type": "mcq",
    "question": "சரியான prompt வழங்கினால் கிடைக்கும் பலன் என்ன?",
    "options": [
      "நேரம் வீணாகும்",
      "குழப்பமான பதில் வரும்",
      "துல்லியமான மற்றும் சிறந்த பதில் கிடைக்கும்",
      "கணினி பழுதாகும்"
    ],
    "correctAnswer": "துல்லியமான மற்றும் சிறந்த பதில் கிடைக்கும்",
    "explanation": "சரியான பிராம்ட் கொடுத்தால் AI-யிடம் இருந்து மிகச் சரியான பதிலை நாம் பெற முடியும்."
  },
  {
    "id": "pe-l2-q1",
    "type": "mcq",
    "question": "சரியான prompt எழுதுவதற்கான இரு முக்கிய கொள்கைகள் யாவை?",
    "options": [
      "வேகம் மற்றும் நீளம்",
      "Clarity (தெளிவு) மற்றும் Specificity (குறிப்பிட்ட தன்மை)",
      "நிறம் மற்றும் வடிவம்",
      "ஆங்கிலம் மற்றும் தமிழ்"
    ],
    "correctAnswer": "Clarity (தெளிவு) மற்றும் Specificity (குறிப்பிட்ட தன்மை)",
    "explanation": "பிராம்ட் தெளிவாகவும், குறிப்பாகவும் இருப்பது மிக முக்கியம்."
  },
  {
    "id": "pe-l2-q2",
    "type": "mcq",
    "question": "'Clarity' என்றால் என்ன?",
    "options": [
      "AI-க்கு என்ன வேண்டும் என்பது தெளிவாகப் புரிதல்",
      "அதிக வார்த்தைகளைப் பயன்படுத்துதல்",
      "ரகசியமாகப் பேசுதல்",
      "ஒரே கேள்வியைத் திரும்பக் கேட்டல்"
    ],
    "correctAnswer": "AI-க்கு என்ன வேண்டும் என்பது தெளிவாகப் புரிதல்",
    "explanation": "குழப்பமான வார்த்தைகளைத் தவிர்த்து, என்ன தேவை என்பதைத் தெளிவாகக் கூறுவதே தெளிவு (Clarity)."
  },
  {
    "id": "pe-l2-q3",
    "type": "mcq",
    "question": "'Specificity' என்பது எதைக் குறிக்கிறது?",
    "options": [
      "பொதுவான கேள்விகளைக் கேட்டல்",
      "தலைப்பு, அளவு, வடிவம் போன்றவற்றைத் துல்லியமாகக் குறிப்பிடுதல்",
      "அமைதியாக இருத்தல்",
      "எல்லாவற்றையும் பொதுவாகக் கூறுதல்"
    ],
    "correctAnswer": "தலைப்பு, அளவு, வடிவம் போன்றவற்றைத் துல்லியமாகக் குறிப்பிடுதல்",
    "explanation": "குறிப்பிட்ட தகவல், வடிவம் மற்றும் வரம்புகளைக் கொடுப்பதே Specificity."
  },
  {
    "id": "pe-l2-q4",
    "type": "mcq",
    "question": "நல்ல prompt-ன் அடிப்படை அமைப்பு எது?",
    "options": [
      "Task + Context + Format + Tone",
      "Name + Age + Date",
      "Login + Password",
      "Search + Click"
    ],
    "correctAnswer": "Task + Context + Format + Tone",
    "explanation": "செய்ய வேண்டிய பணி, பின்னணி, வடிவம் மற்றும் பேச்சு முறை ஆகியவை சேர்ந்ததே ஒரு முழுமையான பிராம்ட்."
  },
  {
    "id": "pe-l2-q5",
    "type": "mcq",
    "question": "ஒரு prompt-ல் எத்தனை கேள்விகள் கேட்பது சிறந்தது?",
    "options": [
      "10 கேள்விகள்",
      "ஒரே ஒரு கேள்வி மட்டும்",
      "ஐந்துக்கும் மேற்பட்டவை",
      "எதுவும் கேட்கக் கூடாது"
    ],
    "correctAnswer": "ஒரே ஒரு கேள்வி மட்டும்",
    "explanation": "பல கேள்விகள் கேட்டால் AI குழப்பமடைந்து சிலவற்றைத் தவிர்க்கலாம். ஒவ்வொன்றாகக் கேட்பது சிறப்பு."
  },
  {
    "id": "pe-l2-q6",
    "type": "mcq",
    "question": "'Concise prompt' என்பது எத்தகையது?",
    "options": [
      "மிக நீண்ட பிராம்ட்",
      "குறைவான வார்த்தைகளில் அதிக தகவலைத் தருவது",
      "பொருள் இல்லாத சொற்கள்",
      "எந்தத் தகவலும் இல்லாதது"
    ],
    "correctAnswer": "குறைவான வார்த்தைகளில் அதிக தகவலைத் தருவது",
    "explanation": "தேவையற்ற நீட்டல் இல்லாமல் சுருக்கமாகவும் தெளிவாகவும் இருப்பதே கன்சைஸ் பிராம்ட்."
  },
  {
    "id": "pe-l2-q7",
    "type": "mcq",
    "question": "AI-ன் பேச்சு வகையைக் (எ.கா. formal, casual) குறிக்கும் சொல் எது?",
    "options": [
      "Volume",
      "Tone",
      "Speed",
      "Color"
    ],
    "correctAnswer": "Tone",
    "explanation": "Tone என்பது AI ஒரு தகவலைத் தெரிவிக்கும் விதத்தைக் (நண்பர் போலவா அல்லது அதிகாரி போலவா) குறிக்கிறது."
  },
  {
    "id": "pe-l2-q8",
    "type": "mcq",
    "question": "\"Python பற்றி எழுது\" என்பது எத்தகைய prompt?",
    "options": [
      "Specific prompt",
      "பொதுவான (Generic) prompt",
      "Perfect prompt",
      "Advanced prompt"
    ],
    "correctAnswer": "பொதுவான (Generic) prompt",
    "explanation": "இதில் என்ன வடிவம், யாருக்காக போன்ற விவரங்கள் இல்லாததால் இது ஒரு பொதுவான பிராம்ட்."
  },
  {
    "id": "pe-l2-q9",
    "type": "mcq",
    "question": "Format குறிப்பிடுதல் என்பதன் உதாரணம் எது?",
    "options": [
      "அட்டவணை வடிவில் தா",
      "நேரமாக எழுது",
      "சத்தமாகப் பேசு",
      "வேகமாகச் செய்"
    ],
    "correctAnswer": "அட்டவணை வடிவில் தா",
    "explanation": "பதில் எந்த வடிவில் (Table, List, JSON) இருக்க வேண்டும் என்று சொல்வது Format குறிப்பிடுதல் ஆகும்."
  },
  {
    "id": "pe-l2-q10",
    "type": "mcq",
    "question": "AI-ஐ ஒரு நண்பரைப் போல விளக்கச் சொன்னால் அது எதை மாற்றுகிறது?",
    "options": [
      "மொழி",
      "வேகம்",
      "Tone (தொனி)",
      "உள்ளடக்கம்"
    ],
    "correctAnswer": "Tone (தொனி)",
    "explanation": "பயன்படுத்தப்படும் வார்த்தைகளின் பாணியை (Casual tone) இது மாற்றுகிறது."
  },
  {
    "id": "pe-l3-q1",
    "type": "mcq",
    "question": "எந்த உதாரணமும் இல்லாமல் நேரடியாகப் பணி (task) கொடுப்பது எது?",
    "options": [
      "Few-shot",
      "One-shot",
      "Zero-shot Prompting",
      "Multi-shot"
    ],
    "correctAnswer": "Zero-shot Prompting",
    "explanation": "AI-க்கு முன்னுதாரணங்கள் வழங்காமல் நேரடியாகச் செய்ய வேண்டியதைக் கூறுவது ஜீரோ-ஷாட் ஆகும்."
  },
  {
    "id": "pe-l3-q2",
    "type": "mcq",
    "question": "ஒரே ஒரு உதாரணம் (example) மட்டும் கொடுத்துப் பணி கொடுப்பது எது?",
    "options": [
      "One-shot Prompting",
      "Zero-shot",
      "No-shot",
      "Many-shot"
    ],
    "correctAnswer": "One-shot Prompting",
    "explanation": "ஒரு உதாரணத்தைக் காட்டி, அதன் பாணியைப் பின்பற்றிப் பதில் தரச் சொல்வது ஒன்-ஷாட் ஆகும்."
  },
  {
    "id": "pe-l3-q3",
    "type": "mcq",
    "question": "2 முதல் 5 உதாரணங்கள் கொடுத்துப் பணி கொடுப்பது எது?",
    "options": [
      "Zero-shot",
      "Single-shot",
      "Few-shot Prompting",
      "Fast-shot"
    ],
    "correctAnswer": "Few-shot Prompting",
    "explanation": "சில உதாரணங்களைக் கொடுத்து AI-ஐப் பயிற்சியளிக்கச் செய்வது ஃபியூ-ஷாட் பிராம்டிங்."
  },
  {
    "id": "pe-l3-q4",
    "type": "mcq",
    "question": "சிக்கலான பணிகளுக்கு (complex tasks) எந்த வகை மிகவும் சிறந்தது?",
    "options": [
      "Zero-shot",
      "Few-shot Prompting",
      "Short-shot",
      "No-shot"
    ],
    "correctAnswer": "Few-shot Prompting",
    "explanation": "அதிக உதாரணங்கள் கொடுக்கும்போது சிக்கலான பணிகளில் துல்லியம் அதிகரிக்கும்."
  },
  {
    "id": "pe-l3-q5",
    "type": "mcq",
    "question": "எளிய பணிகளுக்கு (எ.கா: மொழிபெயர்ப்பு) எது போதுமானது?",
    "options": [
      "Zero-shot Prompting",
      "Few-shot",
      "Deep-shot",
      "Complex-shot"
    ],
    "correctAnswer": "Zero-shot Prompting",
    "explanation": "எளிய பணிகளை AI அதன் பயிற்சியிலிருந்தே நேரடியாகச் செய்துவிடும்."
  },
  {
    "id": "pe-l3-q6",
    "type": "mcq",
    "question": "அதிக உதாரணங்கள் (examples) கொடுப்பதன் ஒரு தீமை என்ன?",
    "options": [
      "துல்லியம் குறையும்",
      "அதிக token செலவாகும்",
      "AI வேலை செய்யாது",
      "பதில் வராது"
    ],
    "correctAnswer": "அதிக token செலவாகும்",
    "explanation": "அதிக உரையை உள்ளீடாகத் தருவதால் டோக்கன் எண்ணிக்கை அதிகரித்துச் செலவும் கூடும்."
  },
  {
    "id": "pe-l3-q7",
    "type": "mcq",
    "question": "AI ஒரு குறிப்பிட்ட பாணியைப் (pattern) புரிந்துகொள்ள எது உதவுகிறது?",
    "options": [
      "Zero-shot",
      "One-shot அல்லது Few-shot",
      "No context",
      "Wrong instructions"
    ],
    "correctAnswer": "One-shot அல்லது Few-shot",
    "explanation": "உதாரணங்களைக் கொடுப்பதன் மூலம் AI புதிய பாணிகளைக் கற்றுக்கொள்கிறது."
  },
  {
    "id": "pe-l3-q8",
    "type": "mcq",
    "question": "Few-shot prompting-ல் பொதுவாக எத்தனை உதாரணங்கள் கொடுக்கலாம்?",
    "options": [
      "100 உதாரணங்கள்",
      "2-5 உதாரணங்கள்",
      "50 உதாரணங்கள்",
      "உதாரணமே கொடுக்கக்கூடாது"
    ],
    "correctAnswer": "2-5 உதாரணங்கள்",
    "explanation": "பொதுவாக 2 முதல் 5 உதாரணங்களே போதுமான துல்லியத்தைத் தரும்."
  },
  {
    "id": "pe-l3-q9",
    "type": "mcq",
    "question": "வகைப்படுத்துதல் (Classification) பணிக்கு எது சிறப்பாக இருக்கும்?",
    "options": [
      "Zero-shot",
      "Few-shot",
      "Random prompt",
      "Short prompt"
    ],
    "correctAnswer": "Few-shot",
    "explanation": "எப்படி வகைப்படுத்த வேண்டும் என்ற உதாரணங்களைத் தருவது சிறந்தது."
  },
  {
    "id": "pe-l3-q10",
    "type": "mcq",
    "question": "Pattern தேவைப்படும் பணிகளுக்கு எந்த வகை சிறந்தது?",
    "options": [
      "Zero-shot",
      "One-shot",
      "Invisible prompt",
      "Blank prompt"
    ],
    "correctAnswer": "One-shot",
    "explanation": "ஒரு உதாரணத்தைக் கொண்டே AI அந்தப் பேட்டர்னைப் புரிந்து கொள்ளும்."
  },
  {
    "id": "pe-l4-q1",
    "type": "mcq",
    "question": "AI-க்கு வழங்கப்படும் பின்னணி தகவல் (background information) எது?",
    "options": [
      "Context",
      "Delete",
      "Error",
      "Token"
    ],
    "correctAnswer": "Context",
    "explanation": "யாருக்கு, எதற்கு போன்ற சூழ்நிலைத் தகவல்களே Context எனப்படும்."
  },
  {
    "id": "pe-l4-q2",
    "type": "mcq",
    "question": "AI என்ன செய்ய வேண்டும் என்ற நேரடிக் கட்டளை எது?",
    "options": [
      "Context",
      "Instructions",
      "Tone",
      "Background"
    ],
    "correctAnswer": "Instructions",
    "explanation": "AI-க்கு இடும் கட்டளைகள் (எ.கா: 'எழுது', 'விளக்கு') இன்ஸ்ட்ரக்ஷன்ஸ் எனப்படும்."
  },
  {
    "id": "pe-l4-q3",
    "type": "mcq",
    "question": "AI-ஐ ஒரு குறிப்பிட்ட கதாபாத்திரமாக (எ.கா: மருத்துவர்) நியமிப்பது எது?",
    "options": [
      "Character-less prompting",
      "Role-based prompting",
      "No-role prompting",
      "Random prompting"
    ],
    "correctAnswer": "Role-based prompting",
    "explanation": "AI-க்கு ஒரு பொறுப்பை அல்லது கேரக்டரைத் தருவது ரோல்-பேஸ்டு பிராம்டிங் ஆகும்."
  },
  {
    "id": "pe-l4-q4",
    "type": "mcq",
    "question": "Role-based prompting-ன் முக்கிய நன்மை என்ன?",
    "options": [
      "பதில் மாறாது",
      "குறிப்பிட்ட பாணியில் (Style) துல்லியமான பதில் கிடைக்கும்",
      "வேகம் குறையும்",
      "செலவு குறையும்"
    ],
    "correctAnswer": "குறிப்பிட்ட பாணியில் (Style) துல்லியமான பதில் கிடைக்கும்",
    "explanation": "நிபுணத்துவம் வாய்ந்த ஒருவரைப் போல AI பதிலளிக்கும்."
  },
  {
    "id": "pe-l4-q5",
    "type": "mcq",
    "question": "Context இல்லாமல் prompt எழுதினால் AI எப்படி பதில் தரும்?",
    "options": [
      "மிகச் சிறந்த பதில்",
      "பொதுவான (General) பதில்",
      "தவறான பதில்",
      "பதிலே வராது"
    ],
    "correctAnswer": "பொதுவான (General) பதில்",
    "explanation": "சூழ்நிலை தெரியாதபோது AI மேலோட்டமான பதிலையே தரும்."
  },
  {
    "id": "pe-l4-q6",
    "type": "mcq",
    "question": "\"10 வயது மாணவனுக்கு விளக்கு\" என்பது எதைக் குறிக்கிறது?",
    "options": [
      "Audience context",
      "Price context",
      "Color context",
      "No context"
    ],
    "correctAnswer": "Audience context",
    "explanation": "பதிலைப் பெறுபவர் யார் என்பதைக் குறிப்பிடுவது ஆடியன்ஸ் கான்டெக்ஸ்ட்."
  },
  {
    "id": "pe-l4-q7",
    "type": "mcq",
    "question": "நல்ல prompt உருவாக்கத்தில் எவை அவசியம்?",
    "options": [
      "Context + Instructions + Role",
      "Name + Date",
      "Internet + Power",
      "Computer + Phone"
    ],
    "correctAnswer": "Context + Instructions + Role",
    "explanation": "இந்த மூன்று அம்சங்களும் ஒரு தரமான பிராம்ட்டிற்குத் தேவை."
  },
  {
    "id": "pe-l4-q8",
    "type": "mcq",
    "question": "AI ஏன் ஒரு 'Role'-க்கு ஏற்றவாறு பதில் அளிக்கிறது?",
    "options": [
      "அதற்கு உயிர் உள்ளதால்",
      "பயிற்சித் தரவுகளில் பல ரோல்களின் உரைகள் உள்ளதால்",
      "அது ஒரு மனிதன் என்பதால்",
      "அது பயந்து பதிலளிக்கிறது"
    ],
    "correctAnswer": "பயிற்சித் தரவுகளில் பல ரோல்களின் உரைகள் உள்ளதால்",
    "explanation": "AI பல்வேறு பாணிகளில் எழுதப்பட்ட தரவுகளிலிருந்து கற்றுக்கொண்டுள்ளது."
  },
  {
    "id": "pe-l4-q9",
    "type": "mcq",
    "question": "ஒரு 'Experienced Developer' போலச் செயல்படச் சொல்வது எதற்கு உதாரணம்?",
    "options": [
      "Role-based prompting",
      "Generic prompting",
      "Short prompting",
      "Zero-context"
    ],
    "correctAnswer": "Role-based prompting",
    "explanation": "AI-க்கு ஒரு டெவலப்பர் என்ற கதாபாத்திரத்தை வழங்குகிறோம்."
  },
  {
    "id": "pe-l4-q10",
    "type": "mcq",
    "question": "பின்னணித் தகவல்களை வழங்க எதைப் பயன்படுத்தலாம்?",
    "options": [
      "Context",
      "Output",
      "Close",
      "Delete"
    ],
    "correctAnswer": "Context",
    "explanation": "சூழ்நிலையை விளக்கிச் சொன்னால் AI சிறப்பான பதிலைத் தரும்."
  },
  {
    "id": "pe-l5-q1",
    "type": "mcq",
    "question": "Few-shot prompting-ல் AI எதைப் பார்த்துப் புதிய வேலையைச் செய்கிறது?",
    "options": [
      "Internet Search",
      "Input -> Output pattern",
      "User Profile",
      "History"
    ],
    "correctAnswer": "Input -> Output pattern",
    "explanation": "நாம் கொடுக்கும் உதாரணங்களில் உள்ள பாணியை AI கற்றுக்கொண்டு பதிலளிக்கும்."
  },
  {
    "id": "pe-l5-q2",
    "type": "mcq",
    "question": "உதாரணங்களைத் தேர்வு செய்வதில் 'Diverse' என்பது எதைக் குறிக்கிறது?",
    "options": [
      "ஒரே மாதிரியான உதாரணங்கள்",
      "வெவ்வேறு வகை உள்ளீடுகளைக் கொடுத்தல்",
      "மிக நீளமான உதாரணங்கள்",
      "குறுகிய உதாரணங்கள்"
    ],
    "correctAnswer": "வெவ்வேறு வகை உள்ளீடுகளைக் கொடுத்தல்",
    "explanation": "அனைத்து நிலைகளையும் உள்ளடக்கிய பல்வேறுபட்ட உதாரணங்களைத் தருவதே டைவர்சிட்டி."
  },
  {
    "id": "pe-l5-q3",
    "type": "mcq",
    "question": "'Balanced example' என்பது எதைக் குறிக்கிறது?",
    "options": [
      "ஒவ்வொரு வகைக்கும் சமமான எண்ணிக்கையிலான உதாரணங்கள்",
      "ஒரு வகை மட்டும் அதிகம் தருதல்",
      "உதாரணமே தராதது",
      "தவறான உதாரணம்"
    ],
    "correctAnswer": "ஒவ்வொரு வகைக்கும் சமமான எண்ணிக்கையிலான உதாரணங்கள்",
    "explanation": "Positive மற்றும் Negative உதாரணங்களைச் சமமாகத் தருவது AI-ன் சார்புநிலையைக் (bias) குறைக்கும்."
  },
  {
    "id": "pe-l5-q4",
    "type": "mcq",
    "question": "Few-shot-ல் உதாரணங்கள் எந்த வடிவத்தில் இருக்க வேண்டும்?",
    "options": [
      "வெவ்வேறு வடிவம்",
      "சீரான வடிவம் (Consistent format)",
      "குழப்பமான வடிவம்",
      "வடிவமே தேவையில்லை"
    ],
    "correctAnswer": "சீரான வடிவம் (Consistent format)",
    "explanation": "அனைத்து உதாரணங்களும் ஒரே மாதிரியான அமைப்பில் (எ.கா: Input: Output:) இருக்க வேண்டும்."
  },
  {
    "id": "pe-l5-q5",
    "type": "mcq",
    "question": "Few-shot prompting-ல் பொதுவாக எத்தனை உதாரணங்கள் சிறந்தது?",
    "options": [
      "1",
      "2-5",
      "100",
      "0"
    ],
    "correctAnswer": "2-5",
    "explanation": "2 முதல் 5 உதாரணங்களே பெரும்பாலான பணிகளுக்குப் போதுமானது."
  },
  {
    "id": "pe-l5-q6",
    "type": "mcq",
    "question": "அதிக உதாரணங்கள் கொடுத்தும் துல்லியம் கூடாத நிலை எவ்வாறு அழைக்கப்படுகிறது?",
    "options": [
      "High returns",
      "Diminishing returns",
      "Zero returns",
      "Fast returns"
    ],
    "correctAnswer": "Diminishing returns",
    "explanation": "ஒரு கட்டத்திற்கு மேல் உதாரணங்களைக் கூட்டினாலும் பலன் பெரிய அளவில் இருக்காது."
  },
  {
    "id": "pe-l5-q7",
    "type": "mcq",
    "question": "Fine-tuning மற்றும் Few-shot ஆகியவற்றில் எது எளிதானது?",
    "options": [
      "Fine-tuning",
      "Few-shot",
      "இரண்டும் ஒன்றுதான்",
      "இரண்டுமே கடினம்"
    ],
    "correctAnswer": "Few-shot",
    "explanation": "மறுபயிற்சி (Re-training) இல்லாமல் பிராம்ட் மூலமே வேலை செய்வதால் இது எளிது."
  },
  {
    "id": "pe-l5-q8",
    "type": "mcq",
    "question": "மின்னஞ்சல்களை (Spam, Work) பிரிக்க உதாரணங்கள் தருவது எதற்கு உதாரணம்?",
    "options": [
      "Zero-shot",
      "Few-shot",
      "No-shot",
      "Random-shot"
    ],
    "correctAnswer": "Few-shot",
    "explanation": "வகைப்படுத்தச் சில உதாரணங்களைத் தருவது ஃபியூ-ஷாட் ஆகும்."
  },
  {
    "id": "pe-l5-q9",
    "type": "mcq",
    "question": "தொடர்புடைய (Relevant) உதாரணங்கள் ஏன் முக்கியம்?",
    "options": [
      "AI-க்குச் செலவு குறைக்க",
      "அப்போதுதான் AI சரியான சூழலைப் புரிந்துகொள்ளும்",
      "AI தூங்குவதைத் தவிர்க்க",
      "நேரத்தை விரயமாக்க"
    ],
    "correctAnswer": "அப்போதுதான் AI சரியான சூழலைப் புரிந்துகொள்ளும்",
    "explanation": "சம்பந்தமில்லாத உதாரணங்கள் AI-ஐக் குழப்பக்கூடும்."
  },
  {
    "id": "pe-l5-q10",
    "type": "mcq",
    "question": "Few-shot-ல் 'Input: Output:' என்பது எதைக் காட்டுகிறது?",
    "options": [
      "Consistency (சீரான தன்மை)",
      "Confusion",
      "Length",
      "Complexity"
    ],
    "correctAnswer": "Consistency (சீரான தன்மை)",
    "explanation": "ஒரே மாதிரியான அமைப்பைப் பின்பற்றுவதையே இது காட்டுகிறது."
  },
  {
    "id": "pe-l6-q1",
    "type": "mcq",
    "question": "AI-ஐப் படிப்படியாக (step-by-step) யோசிக்க வைக்கும் முறை எது?",
    "options": [
      "Chain of Thought (CoT)",
      "Direct Answer",
      "Fast Thinking",
      "No Thought"
    ],
    "correctAnswer": "Chain of Thought (CoT)",
    "explanation": "பிரச்சினையைச் சிறு சிறு படிகளாகப் பிரித்துத் தீர்ப்பதே செயின் ஆஃப் தாட்."
  },
  {
    "id": "pe-l6-q2",
    "type": "mcq",
    "question": "Zero-shot CoT-ல் பயன்படுத்தப்படும் முக்கியமான வாக்கியம் எது?",
    "options": [
      "Give me answer",
      "Let us think step by step",
      "Do it fast",
      "Translate this"
    ],
    "correctAnswer": "Let us think step by step",
    "explanation": "இந்த வாக்கியம் AI-ஐத் தானாகப் படிப்படியாக யோசிக்கத் தூண்டுகிறது."
  },
  {
    "id": "pe-l6-q3",
    "type": "mcq",
    "question": "Chain of Thought எந்த வகையான பணிகளுக்கு மிகவும் உகந்தது?",
    "options": [
      "எளிய மொழிபெயர்ப்பு",
      "கணிதம் மற்றும் தர்க்க ரீதியான (Logic) சிக்கல்கள்",
      "ஒரு சொல்லில் பதில்",
      "பெயர் பட்டியல்"
    ],
    "correctAnswer": "கணிதம் மற்றும் தர்க்க ரீதியான (Logic) சிக்கல்கள்",
    "explanation": "சிக்கலான கணக்கீடுகள் மற்றும் தர்க்கங்களுக்கு இது மிக அவசியம்."
  },
  {
    "id": "pe-l6-q4",
    "type": "mcq",
    "question": "CoT-ன் ஒரு முக்கிய நன்மை என்ன?",
    "options": [
      "பதில் மிகக் குறுகியதாக இருக்கும்",
      "பதில் உருவான விதம் (Reasoning) தெளிவாகத் தெரியும்",
      "டோக்கன் செலவு குறையும்",
      "நேரம் மிச்சமாகும்"
    ],
    "correctAnswer": "பதில் உருவான விதம் (Reasoning) தெளிவாகத் தெரியும்",
    "explanation": "AI எப்படி அந்த முடிவிற்கு வந்தது என்பதை நாம் பார்க்க முடியும்."
  },
  {
    "id": "pe-l6-q5",
    "type": "mcq",
    "question": "CoT-ன் ஒரு குறைபாடு எது?",
    "options": [
      "துல்லியம் குறையும்",
      "அதிக token மற்றும் நேரம் எடுக்கும்",
      "விளக்கம் இருக்காது",
      "தவறான பதில் தரும்"
    ],
    "correctAnswer": "அதிக token மற்றும் நேரம் எடுக்கும்",
    "explanation": "படிப்படியாக விளக்குவதால் பதில் நீளமாக இருக்கும், டோக்கன் செலவும் கூடும்."
  },
  {
    "id": "pe-l6-q6",
    "type": "mcq",
    "question": "'Few-shot CoT' என்பது என்ன?",
    "options": [
      "உதாரணமே தராதது",
      "உதாரணங்களிலேயே படிப்படியான விளக்கத்தைக் காட்டுவது",
      "நேரடிப் பதிலைக் காட்டுவது",
      "கேள்வியே கேட்காதது"
    ],
    "correctAnswer": "உதாரணங்களிலேயே படிப்படியான விளக்கத்தைக் காட்டுவது",
    "explanation": "உதாரணங்களில் விளக்கத்தைக் கொடுத்தால் AI அதே பாணியைப் பின்பற்றும்."
  },
  {
    "id": "pe-l6-q7",
    "type": "mcq",
    "question": "எந்தப் பணிக்கு CoT தேவையற்றது?",
    "options": [
      "கணிதப் புதிர்",
      "எளிய சொற்களஞ்சிய விளக்கம் (Definition)",
      "தர்க்க ரீதியான கேள்வி",
      "பெரிய கட்டுரை சுருக்கம்"
    ],
    "correctAnswer": "எளிய சொற்களஞ்சிய விளக்கம் (Definition)",
    "explanation": "நேரடியான எளிமையான பதில்களுக்கு CoT தேவையில்லை."
  },
  {
    "id": "pe-l6-q8",
    "type": "mcq",
    "question": "CoT-ல் தவறு நடந்தால் அதை எப்படிக் கண்டறியலாம்?",
    "options": [
      "கண்டறிய முடியாது",
      "ஒவ்வொரு ஸ்டெப்பையும் சரிபார்ப்பதன் மூலம்",
      "கணினியை ஆஃப் செய்வதன் மூலம்",
      "மறுபடியும் கேட்பதன் மூலம்"
    ],
    "correctAnswer": "ஒவ்வொரு ஸ்டெப்பையும் சரிபார்ப்பதன் மூலம்",
    "explanation": "விளக்கம் இருப்பதால் எந்த இடத்தில் தவறு நடந்தது என்று துல்லியமாக அறியலாம்."
  },
  {
    "id": "pe-l6-q9",
    "type": "mcq",
    "question": "\"Break down the problem\" என்பது எந்த முறையைக் குறிக்கிறது?",
    "options": [
      "Chain of Thought",
      "Short-circuit",
      "Direct prompt",
      "Invisible prompt"
    ],
    "correctAnswer": "Chain of Thought",
    "explanation": "பிரச்சினையை உடைத்துப் பார்ப்பதே இதன் அடிப்படை."
  },
  {
    "id": "pe-l6-q10",
    "type": "mcq",
    "question": "Zero-shot CoT ஏன் வேலை செய்கிறது?",
    "options": [
      "AI-க்கு பயம் இருப்பதால்",
      "பயிற்சித் தரவுகளில் உள்ள reasoning pattern-ஐத் தூண்டுவதால்",
      "AI-க்கு மேஜிக் தெரியும் என்பதால்",
      "அது ஒரு மனிதன் என்பதால்"
    ],
    "correctAnswer": "பயிற்சித் தரவுகளில் உள்ள reasoning pattern-ஐத் தூண்டுவதால்",
    "explanation": "AI தனது பயிற்சியில் உள்ள விளக்க உரைகளைப் பயன்படுத்தத் தொடங்குகிறது."
  },
  {
    "id": "pe-l7-q1",
    "type": "mcq",
    "question": "மீண்டும் மீண்டும் பயன்படுத்தக்கூடிய prompt வடிவம் எது?",
    "options": [
      "Static Prompt",
      "Prompt Template",
      "Disposable Prompt",
      "Old Prompt"
    ],
    "correctAnswer": "Prompt Template",
    "explanation": "ஒரு நிலையான அமைப்பில் மாற்ற வேண்டிய பகுதிகளை மட்டும் மாற்றிப் பயன்படுத்தும் வடிவம்."
  },
  {
    "id": "pe-l7-q2",
    "type": "mcq",
    "question": "Template-ல் மாற்றக்கூடிய பகுதிகள் எவ்வாறு அழைக்கப்படுகின்றன?",
    "options": [
      "Constants",
      "Variables / Placeholders",
      "Titles",
      "Buttons"
    ],
    "correctAnswer": "Variables / Placeholders",
    "explanation": "வளைந்த அடைப்புக்குறிக்குள் ({}) இருக்கும் மாற்றக்கூடிய மதிப்புகள்."
  },
  {
    "id": "pe-l7-q3",
    "type": "mcq",
    "question": "LangChain-ல் variable-க்கு பொதுவாக எந்தக் குறி பயன்படுத்தப்படுகிறது?",
    "options": [
      "<variable>",
      "{variable}",
      "[variable]",
      "(variable)"
    ],
    "correctAnswer": "{variable}",
    "explanation": "பெரும்பாலான பிரேம்வொர்க்குகள் சுருள் அடைப்புக்குறியையே பயன்படுத்துகின்றன."
  },
  {
    "id": "pe-l7-q4",
    "type": "mcq",
    "question": "Prompt Template-ன் ஒரு முக்கிய நன்மை எது?",
    "options": [
      "ஒவ்வொரு முறையும் புதிய பிராம்ட் எழுத வேண்டியதில்லை (Reusability)",
      "இணையம் தேவையில்லை",
      "பதில் எப்போதும் ஒரே மாதிரி இருக்கும்",
      "AI-க்குச் சம்பளம் தரத் தேவையில்லை"
    ],
    "correctAnswer": "ஒவ்வொரு முறையும் புதிய பிராம்ட் எழுத வேண்டியதில்லை (Reusability)",
    "explanation": "நேரத்தை மிச்சப்படுத்தி மீண்டும் மீண்டும் அதே அமைப்பைப் பயன்படுத்தலாம்."
  },
  {
    "id": "pe-l7-q5",
    "type": "mcq",
    "question": "Template வடிவமைப்பில் மாறாத பகுதி எது?",
    "options": [
      "Variables",
      "Fixed part (Instructions, Role)",
      "User Input",
      "Topic"
    ],
    "correctAnswer": "Fixed part (Instructions, Role)",
    "explanation": "கட்டளைகளும் கதாபாத்திரங்களும் பொதுவாக மாறாமல் இருக்கும்."
  },
  {
    "id": "pe-l7-q6",
    "type": "mcq",
    "question": "API-ல் template-ஐப் பயன்படுத்தும் முறை எது?",
    "options": [
      "அப்படியே அனுப்புதல்",
      "Variable-ஐ உண்மையான மதிப்புடன் மாற்றுதல் (Replace)",
      "மறைத்து வைத்தல்",
      "அழித்தல்"
    ],
    "correctAnswer": "Variable-ஐ உண்மையான மதிப்புடன் மாற்றுதல் (Replace)",
    "explanation": "பிளேஸ்ஹோல்டர்களுக்குப் பதிலாகப் பயனர் தரும் தகவல்களை நிரப்புதல்."
  },
  {
    "id": "pe-l7-q7",
    "type": "mcq",
    "question": "Automation-க்கு எது மிகவும் முக்கியம்?",
    "options": [
      "Prompt Template",
      "Paper and Pen",
      "Manual typing",
      "Voice recording"
    ],
    "correctAnswer": "Prompt Template",
    "explanation": "தானியங்கி முறையில் தரவுகளைப் பெற்றுப் பிராம்ட்களை உருவாக்க டெம்ப்ளேட் அவசியம்."
  },
  {
    "id": "pe-l7-q8",
    "type": "mcq",
    "question": "Variable value இல்லையெனில் எதைப் பயன்படுத்தலாம்?",
    "options": [
      "Error",
      "Default value",
      "Nothing",
      "Delete"
    ],
    "correctAnswer": "Default value",
    "explanation": "மதிப்பு வழங்கப்படாதபோது இயல்புநிலை மதிப்பை (Default) எடுத்துக்கொள்ளும்."
  },
  {
    "id": "pe-l7-q9",
    "type": "mcq",
    "question": "Template design-ல் placeholder பெயர்கள் எப்படி இருக்க வேண்டும்?",
    "options": [
      "தெளிவாகவும் (Clear) புரிந்துகொள்ளும்படியும்",
      "ரகசியக் குறியீடாக",
      "மிக நீளமாக",
      "எண்களாக மட்டும்"
    ],
    "correctAnswer": "தெளிவாகவும் (Clear) புரிந்துகொள்ளும்படியும்",
    "explanation": "{topic}, {audience} போன்ற பெயர்கள் அதன் பயனை எளிதில் உணர்த்தும்."
  },
  {
    "id": "pe-l7-q10",
    "type": "mcq",
    "question": "ஒரே template-ஐப் பயன்படுத்திப் பல மின்னஞ்சல்களை உருவாக்குவது எதைக் குறிக்கிறது?",
    "options": [
      "Scalability",
      "Laziness",
      "Fragility",
      "Low quality"
    ],
    "correctAnswer": "Scalability",
    "explanation": "பெரிய அளவிலான பணிகளை எளிதாகச் செய்ய இது உதவுகிறது."
  },
  {
    "id": "pe-l8-q1",
    "type": "mcq",
    "question": "AI பதிலின் தற்செயல் தன்மையை (randomness) கட்டுப்படுத்தும் அளவுரு எது?",
    "options": [
      "Speed",
      "Temperature",
      "Volume",
      "Length"
    ],
    "correctAnswer": "Temperature",
    "explanation": "பதில்கள் எவ்வளவு வித்தியாசமாக அல்லது ஒரே மாதிரியாக இருக்க வேண்டும் என்பதை இது தீர்மானிக்கும்."
  },
  {
    "id": "pe-l8-q2",
    "type": "mcq",
    "question": "Temperature 0 ஆக இருந்தால் பதில் எப்படி இருக்கும்?",
    "options": [
      "மிகவும் கற்பனைத் திறனுடன்",
      "Deterministic (ஒரே மாதிரியான, நிலையான பதில்)",
      "எப்போதும் மாறும்",
      "பதிலில் பல தவறுகள் இருக்கும்"
    ],
    "correctAnswer": "Deterministic (ஒரே மாதிரியான, நிலையான பதில்)",
    "explanation": "ஒரே பிராம்ட்டிற்கு மீண்டும் மீண்டும் அதே பதிலை AI தரும்."
  },
  {
    "id": "pe-l8-q3",
    "type": "mcq",
    "question": "கற்பனைத் திறன் (creative) தேவைப்படும் பணிகளுக்கு (எ.கா: கவிதை) உகந்த Temperature எது?",
    "options": [
      "0",
      "0.7 to 1.0+",
      "-1",
      "0.1"
    ],
    "correctAnswer": "0.7 to 1.0+",
    "explanation": "அதிக டெம்பரேச்சர் AI-க்கு அதிக சுதந்திரத்தைத் தரும்."
  },
  {
    "id": "pe-l8-q4",
    "type": "mcq",
    "question": "Factual அல்லது Coding பணிகளுக்கு Temperature எவ்வளவு இருக்க வேண்டும்?",
    "options": [
      "2.0",
      "0 (குறைவாக)",
      "1.5",
      "0.9"
    ],
    "correctAnswer": "0 (குறைவாக)",
    "explanation": "துல்லியம் மற்றும் உண்மைத் தன்மைக்கு டெம்பரேச்சர் குறைவாக இருக்க வேண்டும்."
  },
  {
    "id": "pe-l8-q5",
    "type": "mcq",
    "question": "'top-p' (nucleus sampling) எதைக் குறிக்கிறது?",
    "options": [
      "வார்த்தைகளைத் தேர்வு செய்யும் நிகழ்தகவு (probability)",
      "AI-ன் உயரம்",
      "மின்சார அளவு",
      "எழுத்து வகை"
    ],
    "correctAnswer": "வார்த்தைகளைத் தேர்வு செய்யும் நிகழ்தகவு (probability)",
    "explanation": "சாத்தியமான வார்த்தைகளின் தொகுப்பிலிருந்து எதைத் தேர்வு செய்ய வேண்டும் என்பதைக் கட்டுப்படுத்துகிறது."
  },
  {
    "id": "pe-l8-q6",
    "type": "mcq",
    "question": "AI பதிலின் அதிகபட்ச நீளத்தைக் குறிக்கும் அளவுரு எது?",
    "options": [
      "min tokens",
      "max tokens",
      "no tokens",
      "full tokens"
    ],
    "correctAnswer": "max tokens",
    "explanation": "பதில் எத்தனை டோக்கன்கள் வரை இருக்கலாம் என்பதை இது கட்டுப்படுத்தும்."
  },
  {
    "id": "pe-l8-q7",
    "type": "mcq",
    "question": "Temperature மற்றும் top-p குறித்துப் பொதுவான பரிந்துரை என்ன?",
    "options": [
      "இரண்டையும் ஒரே நேரத்தில் மாற்ற வேண்டும்",
      "ஒன்றை மட்டும் மாற்றுவது சிறந்தது",
      "எதையும் மாற்றக் கூடாது",
      "இரண்டையும் 2.0-ல் வைக்க வேண்டும்"
    ],
    "correctAnswer": "ஒன்றை மட்டும் மாற்றுவது சிறந்தது",
    "explanation": "இரண்டையும் மாற்றினால் பதிலைக் கட்டுப்படுத்துவது கடினமாகிவிடும்."
  },
  {
    "id": "pe-l8-q8",
    "type": "mcq",
    "question": "ஒரே வார்த்தை மீண்டும் மீண்டும் வருவதைத் தவிர்க்க எது உதவும்?",
    "options": [
      "Frequency penalty",
      "Speed boost",
      "Volume down",
      "Max length"
    ],
    "correctAnswer": "Frequency penalty",
    "explanation": "ஏற்கனவே வந்த வார்த்தைகளைத் தவிர்த்துப் புதிய வார்த்தைகளைப் பயன்படுத்தத் தூண்டும்."
  },
  {
    "id": "pe-l8-q9",
    "type": "mcq",
    "question": "'A/B testing' என்பது எதைக் குறிக்கிறது?",
    "options": [
      "இரண்டு வெவ்வேறு பிராம்ட்களை ஒப்பிட்டுச் சிறந்ததைத் தேர்வு செய்தல்",
      "Keyboard-ஐச் சோதனை செய்தல்",
      "AI-ஐத் திட்டுதல்",
      "பதிலை அழித்தல்"
    ],
    "correctAnswer": "இரண்டு வெவ்வேறு பிராம்ட்களை ஒப்பிட்டுச் சிறந்ததைத் தேர்வு செய்தல்",
    "explanation": "எந்த பிராம்ட் நல்ல பலனைத் தருகிறது என்று கண்டறியும் முறை."
  },
  {
    "id": "pe-l8-q10",
    "type": "mcq",
    "question": "Iteration என்பது எதைக் குறிக்கிறது?",
    "options": [
      "ஒரே முறை செய்வது",
      "மீண்டும் மீண்டும் சரிசெய்து மேம்படுத்துதல்",
      "வேகமாகச் செய்வது",
      "நிறுத்துவது"
    ],
    "correctAnswer": "மீண்டும் மீண்டும் சரிசெய்து மேம்படுத்துதல்",
    "explanation": "சிறந்த முடிவு கிடைக்கும் வரை பிராம்ட்டைச் செம்மைப்படுத்துவது."
  },
  {
    "id": "pe-l9-q1",
    "type": "mcq",
    "question": "AI தவறான அல்லது உண்மையில்லாத தகவலைத் தருவது எவ்வாறு அழைக்கப்படுகிறது?",
    "options": [
      "Hallucination",
      "Truth telling",
      "Perfect memory",
      "Calculation"
    ],
    "correctAnswer": "Hallucination",
    "explanation": "AI தனக்குத் தெரியாத விஷயங்களுக்குத் தவறான விளக்கங்களை உருவாக்குவதே ஹாலுசினேஷன்."
  },
  {
    "id": "pe-l9-q2",
    "type": "mcq",
    "question": "\"Good\" அல்லது \"Fast\" போன்ற தெளிவற்ற சொற்களைப் பயன்படுத்துவது என்ன பிரச்சினை?",
    "options": [
      "Ambiguous Instructions (தெளிவற்ற கட்டளைகள்)",
      "Clear Instructions",
      "Perfect Prompts",
      "Short Prompts"
    ],
    "correctAnswer": "Ambiguous Instructions (தெளிவற்ற கட்டளைகள்)",
    "explanation": "'நல்ல' என்பது ஒவ்வொருவருக்கும் மாறுபடும், AI-க்கு அதைத் துல்லியமாக வரையறுக்க வேண்டும்."
  },
  {
    "id": "pe-l9-q3",
    "type": "mcq",
    "question": "ஒரே prompt-ல் பல கேள்விகளைக் கேட்டால் என்ன விளைவு ஏற்படும்?",
    "options": [
      "வேகமாகப் பதில் வரும்",
      "AI குழப்பமடையலாம் அல்லது சில கேள்விகளை விட்டுவிடலாம்",
      "எல்லா பதில்களும் சரியாக இருக்கும்",
      "செலவு குறையும்"
    ],
    "correctAnswer": "AI குழப்பமடையலாம் அல்லது சில கேள்விகளை விட்டுவிடலாம்",
    "explanation": "ஒரு பிராம்ட்டில் ஒரு பணி அல்லது கேள்வி இருப்பது துல்லியத்தை அதிகரிக்கும்."
  },
  {
    "id": "pe-l9-q4",
    "type": "mcq",
    "question": "Hallucination-ஐத் தவிர்க்க prompt-ல் என்ன பாதுகாப்பு வாக்கியத்தைச் சேர்க்கலாம்?",
    "options": [
      "Tell me anything",
      "If unsure, say I do not know",
      "Make up something",
      "Answer in one word"
    ],
    "correctAnswer": "If unsure, say I do not know",
    "explanation": "தெரியாதபோது தெரியாது என்று சொல்ல அனுமதிப்பது தவறான தகவல்களைத் தவிர்க்கும்."
  },
  {
    "id": "pe-l9-q5",
    "type": "mcq",
    "question": "AI-க்கு யாருக்காக (Audience) எழுத வேண்டும் என்று சொல்லாவிட்டால் என்ன தவறு?",
    "options": [
      "Missing Context",
      "Too much information",
      "Wrong language",
      "Slow response"
    ],
    "correctAnswer": "Missing Context",
    "explanation": "யார் படிக்கப் போகிறார்கள் என்று தெரியாதபோது AI-ஆல் சரியான தொனியில் எழுத முடியாது."
  },
  {
    "id": "pe-l9-q6",
    "type": "mcq",
    "question": "Factual (உண்மைத் தகவல்) பணிக்கு Temperature 1.0 வைப்பது ஏன் தவறு?",
    "options": [
      "பதில் மிகவும் நிலையாக இருக்கும்",
      "AI அதிக கற்பனை கலந்து தவறான தகவலைத் தர வாய்ப்புள்ளது",
      "பதில் மிகச் சுருக்கமாக இருக்கும்",
      "AI வேலை செய்யாது"
    ],
    "correctAnswer": "AI அதிக கற்பனை கலந்து தவறான தகவலைத் தர வாய்ப்புள்ளது",
    "explanation": "உண்மைத் தகவல்களுக்கு டெம்பரேச்சர் 0-க்கு அருகில் இருப்பதே நல்லது."
  },
  {
    "id": "pe-l9-q7",
    "type": "mcq",
    "question": "AI தரும் தகவல்களை நாம் என்ன செய்ய வேண்டும்?",
    "options": [
      "அப்படியே நம்ப வேண்டும்",
      "நம்பகமான ஆதாரங்களுடன் சரிபார்க்க (Verify) வேண்டும்",
      "உடனே பகிர வேண்டும்",
      "அழிக்க வேண்டும்"
    ],
    "correctAnswer": "நம்பகமான ஆதாரங்களுடன் சரிபார்க்க (Verify) வேண்டும்",
    "explanation": "AI தவறுகளைச் செய்யக்கூடும் என்பதால் மனிதச் சரிபார்ப்பு அவசியம்."
  },
  {
    "id": "pe-l9-q8",
    "type": "mcq",
    "question": "\"என்ன சொல்லு\" என்பது எத்தகைய தவறு?",
    "options": [
      "Specific prompt",
      "மிகவும் பொதுவான (Generic) Prompt",
      "Advanced prompt",
      "Clear prompt"
    ],
    "correctAnswer": "மிகவும் பொதுவான (Generic) Prompt",
    "explanation": "இதில் எந்த ஒரு தெளிவான கட்டளையும் இல்லை."
  },
  {
    "id": "pe-l9-q9",
    "type": "mcq",
    "question": "Format குறிப்பிடவில்லை எனில் AI எப்படி பதில் தரும்?",
    "options": [
      "அட்டவணை வடிவில்",
      "தோராயமான (Random) வடிவத்தில்",
      "JSON வடிவில்",
      "எப்போதும் ஒரே வடிவில்"
    ],
    "correctAnswer": "தோராயமான (Random) வடிவத்தில்",
    "explanation": "AI தனக்குச் சரி என்று தோன்றும் ஏதோ ஒரு வடிவத்தில் பதிலளிக்கும்."
  },
  {
    "id": "pe-l9-q10",
    "type": "mcq",
    "question": "Prompt Engineering-ல் 'Iteration' இல்லையெனில் என்ன நடக்கும்?",
    "options": [
      "AI-க்குக் கோபம் வரும்",
      "சிறந்த அல்லது உகந்த பதில் கிடைக்காமல் போகலாம்",
      "வேகம் அதிகரிக்கும்",
      "செலவு மிச்சமாகும்"
    ],
    "correctAnswer": "சிறந்த அல்லது உகந்த பதில் கிடைக்காமல் போகலாம்",
    "explanation": "முதல் முறை கிடைக்கும் பதில் எப்போதும் சிறந்ததாக இருக்காது; சரிசெய்தல் அவசியம்."
  },
  {
    "id": "pe-l10-q1",
    "type": "mcq",
    "question": "பெரிய மற்றும் சிக்கலான பணிகளைச் சிறிய படிகளாகப் பிரிப்பது எவ்வாறு அழைக்கப்படுகிறது?",
    "options": [
      "Break Complex Tasks",
      "Hard coding",
      "Single step",
      "No step"
    ],
    "correctAnswer": "Break Complex Tasks",
    "explanation": "பெரிய வேலையைச் சிறு சிறு பகுதிகளாகப் பிரித்துச் செய்வது துல்லியத்தை கூட்டும்."
  },
  {
    "id": "pe-l10-q2",
    "type": "mcq",
    "question": "உள்ளீடுகளைத் (Inputs) தெளிவாகப் பிரிக்கப் பயன்படுத்தப்படும் குறிகள் யாவை?",
    "options": [
      "Delimiters (எ.கா: \"\"\" அல்லது ---)",
      "Numbers",
      "Colors",
      "Spaces"
    ],
    "correctAnswer": "Delimiters (எ.கா: \"\"\" அல்லது ---)",
    "explanation": "இவை உரையின் எந்தப் பகுதி உள்ளீடு, எது கட்டளை என்று AI-க்குக் காட்டுகின்றன."
  },
  {
    "id": "pe-l10-q3",
    "type": "mcq",
    "question": "ஒரே prompt-ஐ பல முறை இயக்கிப் பெரும்பான்மைப் பதிலைத் (majority answer) தேர்ந்தெடுப்பது எது?",
    "options": [
      "Self-Consistency",
      "Tree of Thoughts",
      "One-shot",
      "Short-term memory"
    ],
    "correctAnswer": "Self-Consistency",
    "explanation": "கணித மற்றும் தர்க்க ரீதியான கணக்குகளில் துல்லியத்தை அதிகரிக்க இது உதவும்."
  },
  {
    "id": "pe-l10-q4",
    "type": "mcq",
    "question": "பல சிந்தனைப் பாதைகளை ஆராய்ந்து சிறந்ததைத் தேர்ந்தெடுக்கும் முறை எது?",
    "options": [
      "Chain of Thought",
      "Tree of Thoughts (ToT)",
      "ReAct",
      "Prompt Chaining"
    ],
    "correctAnswer": "Tree of Thoughts (ToT)",
    "explanation": "ஒரு மரத்தின் கிளைகளைப் போலப் பல வழிகளில் யோசித்துச் சிறந்ததை மட்டும் தொடர்வது."
  },
  {
    "id": "pe-l10-q5",
    "type": "mcq",
    "question": "'Prompt Chaining' என்பது எதைக் குறிக்கிறது?",
    "options": [
      "ஒரு பிராம்ட்டை மட்டும் பயன்படுத்துதல்",
      "ஒரு prompt-ன் வெளியீடு அடுத்ததன் உள்ளீடாக அமைதல்",
      "பிராம்ட்டுகளை இணைக்காமல் விடுதல்",
      "இணையத்தை நிறுத்துதல்"
    ],
    "correctAnswer": "ஒரு prompt-ன் வெளியீடு அடுத்ததன் உள்ளீடாக அமைதல்",
    "explanation": "ஒரு தொடர்ச் சங்கிலி போலப் பணிகளை ஒன்றன்பின் ஒன்றாகச் செய்வது."
  },
  {
    "id": "pe-l10-q6",
    "type": "mcq",
    "question": "AI-ஐயே சிறந்த prompt-ஐ எழுதச் சொல்வது எவ்வாறு அழைக்கப்படுகிறது?",
    "options": [
      "Meta-prompting",
      "Self-writing",
      "Auto-response",
      "Fake prompting"
    ],
    "correctAnswer": "Meta-prompting",
    "explanation": "AI-யிடம் 'இந்த வேலைக்கு ஒரு சிறந்த பிராம்ட் தயார் செய்' என்று கேட்பது."
  },
  {
    "id": "pe-l10-q7",
    "type": "mcq",
    "question": "\"இதைச் செய்யாதே\" என்று எதிர்மறையாகக் கட்டளையிடுவது எது?",
    "options": [
      "Positive Prompting",
      "Negative Prompting",
      "Neutral Prompting",
      "Zero Prompting"
    ],
    "correctAnswer": "Negative Prompting",
    "explanation": "AI தவிர்க்க வேண்டிய விஷயங்களைக் குறிப்பிடுவது."
  },
  {
    "id": "pe-l10-q8",
    "type": "mcq",
    "question": "Professional நிலையில் prompt-களைக் கண்காணிக்க எதைப் பயன்படுத்தலாம்?",
    "options": [
      "Version control and Monitoring",
      "Eraser",
      "Nothing",
      "Memory"
    ],
    "correctAnswer": "Version control and Monitoring",
    "explanation": "பிராம்ட்களின் மாற்றங்களை ஆவணப்படுத்துவதும் அவற்றின் செயல்பாட்டைக் கவனிப்பதும் அவசியம்."
  },
  {
    "id": "pe-l10-q9",
    "type": "mcq",
    "question": "'ReAct' என்பது எவற்றின் கலவை?",
    "options": [
      "Reasoning + Acting",
      "Reading + Writing",
      "Recording + Playing",
      "Resting + Sleeping"
    ],
    "correctAnswer": "Reasoning + Acting",
    "explanation": "சிந்தனை செய்வதுடன் கருவிகளைப் பயன்படுத்திச் செயலில் ஈடுபடுவதையும் இது குறிக்கும்."
  },
  {
    "id": "pe-l10-q10",
    "type": "mcq",
    "question": "\"Do not exceed 100 words\" என்பது எதைக் காட்டுகிறது?",
    "options": [
      "Constraints (கட்டுப்பாடுகள்)",
      "Freedom",
      "Mistake",
      "Error"
    ],
    "correctAnswer": "Constraints (கட்டுப்பாடுகள்)",
    "explanation": "பதிலின் நீளம் அல்லது பாணியின் மீது வரம்புகளை விதிப்பது."
  }
];

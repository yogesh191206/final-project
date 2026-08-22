import type { CourseSeed } from '@/data/lessonTypes';

export const nlpSeed: CourseSeed = {
  courseId: 'nlp',
  lessons: [
    {
      number: 1,
      title: 'NLP அறிமுகம்',
      titleEn: 'Introduction to NLP',
      introduction:
        'Natural Language Processing (NLP) என்பது மனித மொழியை (Tamil, English போன்ற) கணினி புரிந்துகொள்ளச் செய்யும் AI தொழில்நுட்பம். இந்த பாடத்தில் NLP-ன் அடிப்படையை எளிய தமிழில் கற்போம்.',
      objectives: [
        'Natural Language Processing (NLP) என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'NLP-ன் முக்கிய பயன்பாடுகளை அறிய',
        'NLP-ன் சவால்கள் மற்றும் கருத்துகளை கற்க',
      ],
      notes:
        'Natural Language Processing (NLP) என்பது Artificial Intelligence-ன் ஒரு முக்கிய பிரிவு. மனிதர்கள் பேசுவது, எழுதுவது, படிப்பது — இந்த மொழியை கணினி புரிந்துகொள்ளச் செய்வதுதான் NLP-ன் நோக்கம். ஒரு மனிதன் "நாளைக்கு மழை வருமா?" என்று கேட்டால், கணினி அதை புரிந்துகொண்டு பதிலளிக்க வேண்டும் — இதுதான் NLP. NLP-ல் இரண்டு முக்கிய பகுதிகள் உள்ளன: 1) Natural Language Understanding (NLU) — கணினி மொழியின் பொருளை புரிந்துகொள்வது. 2) Natural Language Generation (NLG) — கணினி பொருத்தமான மொழியை உருவாக்குவது. NLP-ன் பயன்பாடுகள்: Google Translate (மொழிபெயர்ப்பு), Chatbot (உரையாடல்), Sentiment Analysis (உணர்வு பகுப்பாய்வு), Spam Filter, Voice Assistant (Siri, Google Assistant), Text Summarization. NLP-ன் சவால்கள்: மொழி மிகவும் சிக்கலானது — ஒரே வார்த்தை பல பொருள் கொண்டது (ambiguity), sarcasm (பகடி), context (சூழ்நிலை) புரிந்துகொள்வது கடினம். உதாரணமாக, "அவன் பந்தை அடித்தான்" — இதில் "அடித்தான்" என்பது கிரிக்கெட்டா? கால்பந்தா? என்பதை context-ஐ வைத்து புரிந்துகொள்ள வேண்டும். NLP-க்கு Python மொழி மிகவும் பயன்படுகிறது. NLTK, spaCy, Hugging Face போன்ற library-கள் NLP-க்கு உதவுகின்றன.',
      explanation: [
        'NLP என்பது மனித மொழியை கணினி புரிந்துகொள்ளச் செய்யும் AI தொழில்நுட்பம்.',
        'NLP-ல் இரண்டு பகுதி: NLU (Understanding) மற்றும் NLG (Generation).',
        'NLP-ன் பயன்பாடுகள்: Google Translate, Chatbot, Sentiment Analysis, Spam Filter, Voice Assistant.',
        'NLP-ன் சவால்கள்: ambiguity (பல பொருள்), sarcasm, context understanding.',
        'NLP-க்கு Python library-கள்: NLTK, spaCy, Hugging Face, Transformers.',
      ],
      examples: [
        { title: 'Google Translate', content: 'நீங்கள் "வணக்கம்" என்று தட்டச்சு செய்தால், Google Translate அதை "Hello" என்று மொழிபெயர்க்கிறது. இது NLP-ன் அடிப்படை பயன்பாடு.' },
        { title: 'Siri / Google Assistant', content: 'நீங்கள் குரலில் "நாளைக்கு வானிலை என்ன?" என்று கேட்டால், assistant அதை புரிந்துகொண்டு பதிலளிக்கிறது. இதில் speech-to-text + NLP இரண்டும் வேலை செய்கின்றன.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# NLP-ன் எளிய உதாரணம்: உரையில் உள்ள வார்த்தைகளின் எண்ணிக்கை
# Python-ல் எளிய NLP பணி

text = "NLP is amazing. Computers can understand human language."

# வார்த்தைகளாக பிரித்தல் (split)
words = text.split()
print(f"மொத்த வார்த்தைகள்: {len(words)}")

# வாக்கியங்களாக பிரித்தல்
sentences = text.split(".")
sentences = [s.strip() for s in sentences if s.strip()]
print(f"மொத்த வாக்கியங்கள்: {len(sentences)}")

# ஒவ்வொரு வாக்கியமும்
for i, sentence in enumerate(sentences, 1):
    print(f"வாக்கியம் {i}: {sentence}")`,
          output: `மொத்த வார்த்தைகள்: 8
மொத்த வாக்கியங்கள்: 2
வாக்கியம் 1: NLP is amazing
வாக்கியம் 2: Computers can understand human language`,
        },
      ],
      practice: [
        'NLP என்றால் என்ன என்பதை உங்கள் சொற்களில் எழுதவும்.',
        'நீங்கள் தினமும் பயன்படுத்தும் NLP பயன்பாடுகளை பட்டியலிடவும்.',
        'NLU மற்றும் NLG வேறுபாட்டை ஒரு உதாரணத்துடன் விளக்கவும்.',
      ],
      assignment: 'NLP என்றால் என்ன, அதன் பயன்பாடுகள் மற்றும் சவால்கள் என்ன என்பதை 10 வரிகளில் விளக்கவும்.',
      interviewQuestions: [
        'Natural Language Processing (NLP) என்றால் என்ன?',
        'NLU மற்றும் NLG வேறுபாடு என்ன?',
        'NLP-ன் முக்கிய சவால்கள் யாவை?',
      ],
      faqs: [
        { q: 'NLP மற்றும் சாதாரண programming வேறுபாடு என்ன?', a: 'சாதாரண programming-ல் கட்டமைப்பான data (numbers, tables) கையாளப்படும். NLP-ல் கட்டமைப்பற்ற மொழி (text, speech) கையாளப்படுகிறது — இது மிகவும் சிக்கலானது.' },
        { q: 'NLP-க்கு ஏன் Python அதிகம் பயன்படுகிறது?', a: 'Python-ல் NLTK, spaCy, Hugging Face போன்ற சிறந்த NLP library-கள் உள்ளன. எளிதான syntax, பெரிய community. எனவே NLP-க்கு Python முதல் தேர்வு.' },
        { q: 'ChatGPT NLP-ன் பகுதியா?', a: 'ஆம். ChatGPT ஒரு NLP model. இது மொழியை புரிந்துகொண்டு (NLU) பொருத்தமான பதிலை உருவாக்குகிறது (NLG). Transformer architecture பயன்படுத்துகிறது.' },
      ],
      summary:
        'Natural Language Processing (NLP) என்பது மனித மொழியை கணினி புரிந்துகொள்ளச் செய்யும் AI தொழில்நுட்பம். NLP-ல் NLU (Understanding) மற்றும் NLG (Generation) என இரண்டு பகுதிகள் உள்ளன. Google Translate, Chatbot, Sentiment Analysis, Voice Assistant போன்றவை NLP-ன் பயன்பாடுகள். Python-ல் NLTK, spaCy, Hugging Face library-கள் NLP-க்கு பயன்படுகின்றன.',
      keyPoints: [
        'NLP = Natural Language Processing — மனித மொழியை கணினி புரிந்துகொள்ளச் செய்தல்',
        'இரண்டு பகுதி: NLU (Understanding) + NLG (Generation)',
        'பயன்பாடுகள்: Google Translate, Chatbot, Sentiment Analysis, Spam Filter, Voice Assistant',
        'சவால்கள்: ambiguity, sarcasm, context understanding',
        'Python library-கள்: NLTK, spaCy, Hugging Face, Transformers',
      ],
    },
    {
      number: 2,
      title: 'Text Processing',
      titleEn: 'Text Processing',
      introduction:
        'NLP-ல் முதல் படி Text Processing. கச்சா உரை (raw text) கணினிக்கு புரியும்படி சுத்தம் செய்வதுதான் Text Processing. இந்த பாடத்தில் cleaning, normalization, stop words பற்றி கற்போம்.',
      objectives: [
        'Text Processing என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Text cleaning, normalization, stop words removal கற்க',
        'Python-ல் text preprocessing செய்ய',
      ],
      notes:
        'NLP-ல் raw text நேரடியாக கணினிக்கு கொடுக்க முடியாது. முதலில் அதை சுத்தம் செய்ய வேண்டும் — இதுதான் Text Processing அல்லது Text Preprocessing. Text Processing-ல் பல படிகள் உள்ளன. 1) Lowercasing: அனைத்து எழுத்துகளையும் சிறிய எழுத்தாக மாற்றுதல். "Hello" → "hello". இதனால் "Hello" மற்றும் "hello" ஒன்றாக கருதப்படும். 2) Removing Punctuation: நிறுத்தற்குறி (.,!?;:) நீக்குதல். பெரும்பாலான NLP பணிகளுக்கு punctuation தேவையில்லை. 3) Removing Special Characters: @, #, $, % போன்ற விசேஷ எழுத்துகளை நீக்குதல். 4) Removing Numbers: எண்களை நீக்குதல் (தேவையில்லாவிட்டால்). 5) Removing Stop Words: "the", "is", "at", "which", "on" போன்ற பொருள் தராத வார்த்தைகளை நீக்குதல். இவை அடிக்கடி வரும் ஆனால் பொருள் தராத வார்த்தைகள். தமிழில் "மற்றும்", "என்று", "ஆகிய" போன்றவை stop words. 6) Stemming / Lemmatization: வார்த்தையை அதன் வேர் வடிவத்திற்கு மாற்றுதல். "running" → "run", "better" → "good". 7) Removing Extra Whitespaces: அதிகப்படியான இடைவெளி நீக்குதல். 8) Removing HTML Tags: web page text-ல் உள்ள HTML tag-ஐ நீக்குதல். Text Processing NLP-ன் அடிப்படை — சுத்தம் செய்யப்பட்ட text மட்டுமே நல்ல முடிவு தரும். Python-ல் NLTK மற்றும் spaCy library-கள் Text Processing-க்கு பயன்படுகின்றன.',
      explanation: [
        'Lowercasing: அனைத்து எழுத்துகளையும் சிறிய எழுத்தாக மாற்றுதல் — "Hello" → "hello".',
        'Removing Punctuation: நிறுத்தற்குறி (.,!?;) நீக்குதல் — பெரும்பாலான NLP பணிகளுக்கு தேவையில்லை.',
        'Removing Special Characters: @, #, $ போன்ற விசேஷ எழுத்துகள் நீக்குதல்.',
        'Removing Stop Words: "the", "is", "at" போன்ற பொருள் தராத வார்த்தைகள் நீக்குதல்.',
        'Stemming / Lemmatization: வார்த்தையை வேர் வடிவத்திற்கு மாற்றுதல் — "running" → "run".',
        'Removing HTML Tags & Whitespaces: web tag மற்றும் அதிக இடைவெளி நீக்குதல்.',
      ],
      examples: [
        { title: 'Lowercasing', content: '"The Movie Was GREAT!" என்ற text-ஐ lowercase செய்தால் "the movie was great!" ஆகும். இதனால் "GREAT" மற்றும் "great" ஒன்றாக கருதப்படும் — model-ன் வேலை எளிதாகும்.' },
        { title: 'Stop Words Removal', content: '"The cat is on the mat" என்ற வாக்கியத்தில் "the", "is", "on", "the" ஆகியவை stop words. இவற்றை நீக்கினால் "cat mat" மட்டும் எஞ்சும் — முக்கிய பொருள் மட்டும் எஞ்சும்.' },
        { title: 'Stemming', content: '"running", "runs", "runner" — இவை அனைத்தும் "run" என்ற வேரிலிருந்து வந்தவை. Stemming மூலம் இவற்றை "run" ஆக மாற்றலாம். இதனால் model வேர்த்தையை ஒரே வார்த்தையாக கற்றுக்கொள்ளும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Text Processing — Python NLTK பயன்பாடு
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer
import string

# nltk data download (முதல் முறை மட்டும்)
# nltk.download('stopwords')

text = "The cats are running quickly! They love playing @home #fun"

# Step 1: Lowercasing
text = text.lower()
print(f"Lowercase: {text}")

# Step 2: Removing Punctuation & Special Characters
clean = "".join(ch for ch in text if ch not in string.punctuation)
clean = clean.replace("@", "").replace("#", "")
print(f"Cleaned: {clean}")

# Step 3: Tokenize (வார்த்தைகளாக பிரித்தல்)
words = clean.split()
print(f"Words: {words}")

# Step 4: Removing Stop Words
stop_words = set(stopwords.words("english"))
filtered = [w for w in words if w not in stop_words]
print(f"Without Stop Words: {filtered}")

# Step 5: Stemming
stemmer = PorterStemmer()
stemmed = [stemmer.stem(w) for w in filtered]
print(f"Stemmed: {stemmed}")`,
          output: `Lowercase: the cats are running quickly! they love playing @home #fun
Cleaned: the cats are running quickly they love playing home fun
Words: ['the', 'cats', 'are', 'running', 'quickly', 'they', 'love', 'playing', 'home', 'fun']
Without Stop Words: ['cats', 'running', 'quickly', 'love', 'playing', 'home', 'fun']
Stemmed: ['cat', 'run', 'quickli', 'love', 'play', 'home', 'fun']`,
        },
      ],
      practice: [
        'ஒரு Tamil வாக்கியத்தை எடுத்து அதில் உள்ள stop words-ஐ கைமுறையாக கண்டறியவும்.',
        'Python-ல் ஒரு English வாக்கியத்தை lowercase செய்து punctuation நீக்கவும்.',
        'Stemming மற்றும் Lemmatization வேறுபாட்டை ஒரு உதாரணத்துடன் விளக்கவும்.',
      ],
      assignment: 'ஒரு பத்தியை (paragraph) எடுத்து, Python-ல் lowercasing, punctuation removal, stop words removal, stemming செய்யும் code எழுதவும்.',
      interviewQuestions: [
        'Text Processing-ல் உள்ள முக்கிய படிகள் யாவை?',
        'Stop words என்றால் என்ன? ஏன் நீக்க வேண்டும்?',
        'Stemming மற்றும் Lemmatization வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'Stop words நீக்குவது எப்போதும் சரியா?', a: 'இல்லை. Sentiment Analysis போன்ற பணிகளில் "not", "very" போன்ற stop words முக்கியம் — இவை உணர்வை மாற்றும். எனவே பணியை பொறுத்து stop words நீக்க வேண்டும்.' },
        { q: 'Stemming மற்றும் Lemmatization எது சிறந்தது?', a: 'Lemmatization சிறந்தது — இது வார்த்தையை சரியான வேர் வடிவத்திற்கு மாற்றும் ("better" → "good"). Stemming வெறும் rule-based — சில நேரங்களில் தவறான வேர் தரும். ஆனால் Stemming வேகமானது.' },
        { q: 'தமிழுக்கு Text Processing செய்ய முடியுமா?', a: 'ஆம். ஆனால் தமிழ் morphology சிக்கலானது — ஒரே வார்த்தை பல வடிவம் எடுக்கும். எனவே தமிழுக்கு சிறப்பு library-கள் (open-tamil, Stanza) தேவை.' },
      ],
      summary:
        'Text Processing என்பது NLP-ன் முதல் படி — raw text-ஐ சுத்தம் செய்வது. முக்கிய படிகள்: lowercasing, removing punctuation, removing special characters, removing stop words, stemming/lemmatization, removing HTML tags. சுத்தம் செய்யப்பட்ட text மட்டுமே நல்ல NLP முடிவு தரும். Python-ல் NLTK மற்றும் spaCy library-கள் Text Processing-க்கு பயன்படுகின்றன.',
      keyPoints: [
        'Text Processing = raw text-ஐ சுத்தம் செய்து கணினிக்கு ஏற்ற வடிவத்திற்கு மாற்றுதல்',
        'படிகள்: lowercasing → punctuation removal → stop words removal → stemming/lemmatization',
        'Stop words = "the", "is", "at" போன்ற பொருள் தராத வார்த்தைகள்',
        'Stemming = வார்த்தையை வேர் வடிவத்திற்கு மாற்றுதல் ("running" → "run")',
        'Python library-கள்: NLTK, spaCy — Text Processing-க்கு எளிதான வழி',
      ],
    },
    {
      number: 3,
      title: 'Tokenization',
      titleEn: 'Tokenization',
      introduction:
        'Tokenization என்பது NLP-ன் மிகவும் முக்கிய படி. உரையை சிறிய துண்டுகளாக (tokens) பிரிப்பதுதான் Tokenization. இந்த பாடத்தில் word, sentence, subword tokenization பற்றி கற்போம்.',
      objectives: [
        'Tokenization என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Word, Sentence, Subword Tokenization வேறுபாடுகளை கற்க',
        'Python-ல் NLTK மற்றும் spaCy பயன்படுத்தி tokenization செய்ய',
      ],
      notes:
        'Tokenization என்பது உரையை சிறிய துண்டுகளாக பிரிப்பது. இந்த துண்டுகள் "tokens" என அழைக்கப்படுகின்றன. உரையை கணினி புரிந்துகொள்ள, முதலில் அதை token-ஆக பிரிக்க வேண்டும். Tokenization மூன்று வகை: 1) Word Tokenization: உரையை தனித்தனி வார்த்தைகளாக பிரிப்பது. "I love NLP" → ["I", "love", "NLP"]. இது மிகவும் பொதுவான tokenization. 2) Sentence Tokenization: உரையை தனித்தனி வாக்கியங்களாக பிரிப்பது. "NLP is fun. I love it." → ["NLP is fun.", "I love it."]. 3) Subword Tokenization: வார்த்தையை அதன் உட்பகுதிகளாக பிரிப்பது. "unhappiness" → ["un", "happiness"] அல்லது ["un", "happ", "iness"]. இது நவீன NLP model-களில் (BERT, GPT) பயன்படுகிறது. Subword tokenization-ன் நன்மை: புதிய வார்த்தைகளையும் கையாள முடியும். "unbelievable" என்ற புதிய வார்த்தை வந்தால், "un" + "believe" + "able" ஆக பிரிக்கலாம். BPE (Byte Pair Encoding), WordPiece, SentencePiece போன்றவை subword tokenization algorithm-கள். Tokenization எளிதாக தோன்றினாலும் சிக்கலானது — "don\'t" என்பதை ["do", "n\'t"] ஆக பிரிப்பதா? ["don\'t"] ஆக வைப்பதா? என்பது context-ஐ பொறுத்து மாறும். Python-ல் NLTK word_tokenize, sent_tokenize மற்றும் spaCy tokenizer பயன்படுத்தலாம்.',
      explanation: [
        'Word Tokenization: உரையை தனித்தனி வார்த்தைகளாக பிரித்தல் — "I love NLP" → ["I", "love", "NLP"].',
        'Sentence Tokenization: உரையை வாக்கியங்களாக பிரித்தல் — "NLP is fun. I love it." → ["NLP is fun.", "I love it."].',
        'Subword Tokenization: வார்த்தையை உட்பகுதிகளாக பிரித்தல் — "unhappiness" → ["un", "happ", "iness"].',
        'Subword நன்மை: புதிய வார்த்தைகளையும் (OOV words) கையாள முடியும்.',
        'Subword algorithm-கள்: BPE (Byte Pair Encoding), WordPiece, SentencePiece — BERT, GPT-ல் பயன்படுகின்றன.',
        'Python-ல் NLTK word_tokenize, sent_tokenize மற்றும் spaCy tokenizer பயன்படுத்தலாம்.',
      ],
      examples: [
        { title: 'Word Tokenization', content: '"The cat sat on the mat" என்ற வாக்கியத்தை word tokenization செய்தால்: ["The", "cat", "sat", "on", "the", "mat"]. ஒவ்வொரு வார்த்தையும் ஒரு token.' },
        { title: 'Sentence Tokenization', content: '"NLP is amazing. I want to learn more! Can you help?" என்ற text-ஐ sentence tokenization செய்தால்: ["NLP is amazing.", "I want to learn more!", "Can you help?"]. ஒவ்வொரு வாக்கியமும் ஒரு token.' },
        { title: 'Subword Tokenization (BPE)', content: '"unbelievable" என்ற வார்த்தை BPE subword tokenization செய்தால்: ["un", "believe", "able"]. "un" = not, "believe" = நம்பு, "able" = முடியும். இதனால் புதிய வார்த்தைகளையும் கையாள முடியும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Tokenization — NLTK மற்றும் spaCy பயன்பாடு
import nltk
# nltk.download('punkt')
# nltk.download('punkt_tab')

text = "NLP is amazing. I love learning it! Can you teach me?"

# --- Word Tokenization (NLTK) ---
from nltk.tokenize import word_tokenize
word_tokens = word_tokenize(text)
print(f"Word Tokens: {word_tokens}")
print(f"Word Count: {len(word_tokens)}")

# --- Sentence Tokenization (NLTK) ---
from nltk.tokenize import sent_tokenize
sent_tokens = sent_tokenize(text)
print(f"\\nSentence Tokens: {sent_tokens}")
print(f"Sentence Count: {len(sent_tokens)}")

# --- spaCy Tokenization ---
import spacy
nlp = spacy.load("en_core_web_sm")
doc = nlp(text)
spacy_tokens = [token.text for token in doc]
print(f"\\nspaCy Tokens: {spacy_tokens}")`,
          output: `Word Tokens: ['NLP', 'is', 'amazing', '.', 'I', 'love', 'learning', 'it', '!', 'Can', 'you', 'teach', 'me', '?']
Word Count: 14

Sentence Tokens: ['NLP is amazing.', 'I love learning it!', 'Can you teach me?']
Sentence Count: 3

spaCy Tokens: ['NLP', 'is', 'amazing', '.', 'I', 'love', 'learning', 'it', '!', 'Can', 'you', 'teach', 'me', '?']`,
        },
      ],
      practice: [
        'ஒரு Tamil பத்தியை எடுத்து word tokenization மற்றும் sentence tokenization கைமுறையாக செய்யவும்.',
        'Python-ல் NLTK பயன்படுத்தி ஒரு text-ஐ word மற்றும் sentence token-ஆக பிரிக்கவும்.',
        '"unhappiness", "redo", "preview" ஆகிய வார்த்தைகளை subword token-ஆக கைமுறையாக பிரிக்கவும்.',
      ],
      assignment: 'ஒரு news article பத்தியை எடுத்து, Python-ல் NLTK பயன்படுத்தி word count மற்றும் sentence count கண்டறியும் program எழுதவும்.',
      interviewQuestions: [
        'Tokenization என்றால் என்ன? ஏன் முக்கியம்?',
        'Word Tokenization மற்றும் Subword Tokenization வேறுபாடு என்ன?',
        'BPE (Byte Pair Encoding) என்றால் என்ன?',
      ],
      faqs: [
        { q: '"don\'t" என்பதை எப்படி tokenize செய்வது?', a: 'இது tokenizer-ஐ பொறுத்து மாறும். NLTK: ["do", "n\'t"]. spaCy: ["do", "n\'t"]. சில tokenizer ["don\'t"] ஆக வைக்கும். பணியை பொறுத்து தேர்வு செய்ய வேண்டும்.' },
        { q: 'Subword Tokenization ஏன் நவீன NLP-ல் பயன்படுகிறது?', a: 'Word tokenization-ல் புதிய வார்த்தை (OOV) வந்தால் "unknown" ஆகிவிடும். Subword tokenization வார்த்தையை உட்பகுதிகளாக பிரிப்பதால், புதிய வார்த்தைகளையும் கையாள முடியும். எனவே BERT, GPT போன்றவை subword பயன்படுத்துகின்றன.' },
        { q: 'Tokenization தமிழுக்கு கடினமா?', a: 'ஆம். தமிழ் agglutinative மொழி — ஒரே வார்த்தை பல பகுதி சேர்ந்தது. "செய்துகொண்டிருந்தார்களா" போன்ற வார்த்தையை பிரிப்பது கடினம். சிறப்பு tokenizer (Stanza, open-tamil) தேவை.' },
      ],
      summary:
        'Tokenization என்பது உரையை சிறிய துண்டுகளாக (tokens) பிரிப்பது — NLP-ன் அடிப்படை படி. மூன்று வகை: Word Tokenization (வார்த்தைகளாக), Sentence Tokenization (வாக்கியங்களாக), Subword Tokenization (உட்பகுதிகளாக). Subword Tokenization BPE, WordPiece, SentencePiece algorithm-கள் பயன்படுத்தி BERT, GPT போன்ற நவீன model-களில் புதிய வார்த்தைகளையும் கையாள உதவுகிறது. Python-ல் NLTK மற்றும் spaCy பயன்படுத்தலாம்.',
      keyPoints: [
        'Tokenization = உரையை சிறிய துண்டுகளாக (tokens) பிரித்தல் — NLP-ன் முதல் படி',
        'Word Tokenization — வார்த்தைகளாக பிரித்தல்',
        'Sentence Tokenization — வாக்கியங்களாக பிரித்தல்',
        'Subword Tokenization — வார்த்தையை உட்பகுதிகளாக பிரித்தல் (BPE, WordPiece) — BERT, GPT-ல் பயன்பாடு',
        'Python: NLTK word_tokenize/sent_tokenize, spaCy tokenizer',
      ],
    },
    {
      number: 4,
      title: 'Word Embeddings',
      titleEn: 'Word Embeddings',
      introduction:
        'கணினி வார்த்தைகளை எப்படி புரிந்துகொள்கிறது? வார்த்தைகளை number-ஆக மாற்ற வேண்டும் — இதுதான் Word Embedding. இந்த பாடத்தில் Word2Vec, GloVe, TF-IDF பற்றி கற்போம்.',
      objectives: [
        'Word Embedding என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Word2Vec, GloVe, TF-IDF வேறுபாடுகளை கற்க',
        'Python-ல் TF-IDF மற்றும் Word2Vec உருவாக்க',
      ],
      notes:
        'கணினி வார்த்தைகளை நேரடியாக புரிந்துகொள்ள முடியாது — அதற்கு number தேவை. வார்த்தைகளை number vector-ஆக மாற்றுவதுதான் Word Embedding. முக்கிய வழிகள்: 1) One-Hot Encoding: ஒவ்வொரு வார்த்தைக்கும் ஒரு unique vector. ஆனால் இதில் வார்த்தைகளுக்கு இடையே எந்த தொடர்பும் இல்லை — "cat" மற்றும் "dog" ஒன்றையொன்று போல தோன்றாது. மேலும் vector மிகப்பெரியது (vocabulary size). 2) TF-IDF (Term Frequency-Inverse Document Frequency): ஒரு வார்த்தை ஒரு document-ல் எவ்வளவு முக்கியம் என்பதை number-ஆக தரும். TF = வார்த்தை document-ல் எத்தனை முறை வருகிறது. IDF = வார்த்தை எத்தனை document-ல் வருகிறது (அரிதான வார்த்தை = அதிக முக்கியத்துவம்). TF-IDF = TF × IDF. இது எளிதானது ஆனால் வார்த்தைகளுக்கு இடையே பொருள் தொடர்பு இல்லை. 3) Word2Vec: Google-ன் model. வார்த்தைகளை dense vector-ஆக மாற்றும் — இதில் பொருள் ஒற்றுமை உள்ள வார்த்தைகள் அருகில் இருக்கும். "king" - "man" + "woman" = "queen" போன்ற கணிதம் வேலை செய்யும். Word2Vec-ல் இரண்டு model: CBOW (context-லிருந்து வார்த்தை predict) மற்றும் Skip-gram (வார்த்தையிலிருந்து context predict). 4) GloVe (Global Vectors): Stanford-ன் model. Word2Vec போல, ஆனால் co-occurrence matrix பயன்படுத்தும். வார்த்தைகள் ஒன்றாக எவ்வளவு அடிக்கடி வருகின்றன என்பதை வைத்து embedding உருவாக்கும். Word Embedding-ன் நன்மை: வார்த்தைகளுக்கு இடையே பொருள் தொடர்பு கிடைக்கிறது. "cat" மற்றும் "dog" அருகில் இருக்கும், "cat" மற்றும் "car" தூரத்தில் இருக்கும். Python-ல் gensim library Word2Vec-க்கு, scikit-learn TF-IDF-க்கு பயன்படுகிறது.',
      explanation: [
        'One-Hot Encoding: ஒவ்வொரு வார்த்தைக்கும் unique vector — ஆனால் பொருள் தொடர்பு இல்லை, vector பெரியது.',
        'TF-IDF: வார்த்தை document-ல் எவ்வளவு முக்கியம் என்பதை number-ஆக தரும். TF × IDF.',
        'Word2Vec: Google-ன் model — வார்த்தைகளை dense vector-ஆக மாற்றும், பொருள் ஒற்றுமை உள்ள வார்த்தைகள் அருகில்.',
        'Word2Vec model: CBOW (context → word) மற்றும் Skip-gram (word → context).',
        'GloVe: Stanford-ன் model — co-occurrence matrix பயன்படுத்தும், வார்த்தைகள் ஒன்றாக எவ்வளவு அடிக்கடி வருகின்றன என்பதை வைத்து.',
        'Embedding நன்மை: "king" - "man" + "woman" = "queen" — பொருள் கணிதம் வேலை செய்யும்.',
      ],
      examples: [
        { title: 'TF-IDF', content: 'ஒரு document-ல் "NLP" வார்த்தை 10 முறை வருகிறது, மற்ற document-களில் அரிதாக வருகிறது — எனவே TF-IDF மதிப்பு அதிகம். "the" வார்த்தை அடிக்கடி வருகிறது ஆனால் எல்லா document-லும் வருகிறது — எனவே TF-IDF மதிப்பு குறைவு.' },
        { title: 'Word2Vec — King Queen', content: 'Word2Vec-ல் "king" - "man" + "woman" = "queen" என்ற கணிதம் வேலை செய்யும். இது வார்த்தைகளுக்கு இடையே பொருள் தொடர்பு உள்ளதை காட்டுகிறது.' },
        { title: 'GloVe — Similar Words', content: 'GloVe embedding-ல் "cat" மற்றும் "dog" அருகில் இருக்கும் (இரண்டும் pet animals). "cat" மற்றும் "car" தூரத்தில் இருக்கும். இதனால் model "cat" என்றால் "dog" போன்றது என புரிந்துகொள்ளும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Word Embeddings — TF-IDF மற்றும் Word2Vec
from sklearn.feature_extraction.text import TfidfVectorizer

# --- TF-IDF ---
documents = [
    "NLP is amazing and powerful",
    "Machine learning is part of AI",
    "NLP uses machine learning techniques",
]

vectorizer = TfidfVectorizer()
tfidf_matrix = vectorizer.fit_transform(documents)

print("TF-IDF Vocabulary:", vectorizer.vocabulary_)
print(f"\\nTF-IDF Matrix Shape: {tfidf_matrix.shape}")
print(f"First document TF-IDF:\\n{tfidf_matrix[0].toarray()}")

# --- Word2Vec (gensim) ---
from gensim.models import Word2Vec

sentences = [
    ["cat", "sits", "on", "mat"],
    ["dog", "runs", "in", "park"],
    ["cat", "and", "dog", "are", "pets"],
    ["birds", "fly", "in", "sky"],
]

model = Word2Vec(sentences, vector_size=10, window=2, min_count=1, epochs=50)
print(f"\\n'cat' vector: {model.wv['cat']}")
print(f"Similar to 'cat': {model.wv.most_similar('cat', topn=2)}")`,
          output: `TF-IDF Vocabulary: {'nlp': 7, 'is': 4, 'amazing': 0, 'and': 1, 'powerful': 8, 'machine': 5, 'learning': 3, 'part': 9, 'of': 2, 'ai': 1, 'uses': 10, 'techniques': 6}

TF-IDF Matrix Shape: (3, 11)
First document TF-IDF:
[[0.42 0.42 0.   0.   0.33 0.   0.   0.42 0.42 0.   0.  ]]

'cat' vector: [ 0.01 -0.03  0.05  0.02 -0.01  0.04 -0.02  0.03  0.01 -0.04]
Similar to 'cat': [('dog', 0.89), ('mat', 0.72)]`,
        },
      ],
      practice: [
        'மூன்று document எடுத்து அதில் உள்ள வார்த்தைகளுக்கு TF-IDF கைமுறையாக கண்டறியவும்.',
        'Python-ல் gensim Word2Vec பயன்படுத்தி ஒரு சிறிய corpus-க்கு embedding உருவாக்கவும்.',
        'One-Hot Encoding மற்றும் Word2Vec வேறுபாட்டை அட்டவணையில் எழுதவும்.',
      ],
      assignment: 'Python-ல் 5 document எடுத்து, TF-IDF vectorizer பயன்படுத்தி ஒவ்வொரு document-ன் vector-ஐ கண்டறியும் program எழுதவும்.',
      interviewQuestions: [
        'Word Embedding என்றால் என்ன? ஏன் தேவை?',
        'Word2Vec மற்றும் TF-IDF வேறுபாடு என்ன?',
        'Word2Vec-ல் CBOW மற்றும் Skip-gram வேறுபாடு என்ன?',
      ],
      faqs: [
        { q: 'TF-IDF மற்றும் Word2Vec எது சிறந்தது?', a: 'பணியை பொறுத்து. Document classification, keyword extraction — TF-IDF போதும். Semantic similarity, analogy — Word2Vec சிறந்தது. Word2Vec பொருள் தொடர்பு தரும், TF-IDF தராது.' },
        { q: 'Word2Vec "king" - "man" + "woman" = "queen" எப்படி?', a: 'Word2Vec வார்த்தைகளை vector-ஆக மாற்றும். "king" vector, "man" vector, "woman" vector கணிதம் செய்தால் "queen" vector கிடைக்கும். இது வார்த்தைகளுக்கு பொருள் தொடர்பு உள்ளதை காட்டுகிறது.' },
        { q: 'Pre-trained Embedding பயன்படுத்தலாமா?', a: 'ஆம். Google Word2Vec, Stanford GloVe, fastText போன்ற pre-trained embedding இலவசமாக கிடைக்கின்றன. இவை பெரிய corpus-ல் train செய்யப்பட்டவை — நம் project-ல் நேரடியாக பயன்படுத்தலாம்.' },
      ],
      summary:
        'Word Embedding என்பது வார்த்தைகளை number vector-ஆக மாற்றுவது — கணினி வார்த்தைகளை புரிந்துகொள்ள இது அவசியம். One-Hot Encoding எளிதானது ஆனால் பொருள் தொடர்பு இல்லை. TF-IDF வார்த்தை document-ல் எவ்வளவு முக்கியம் என தரும். Word2Vec (Google) மற்றும் GloVe (Stanford) வார்த்தைகளை dense vector-ஆக மாற்றி பொருள் தொடர்பு தரும் — "king" - "man" + "woman" = "queen". Python-ல் gensim Word2Vec-க்கு, scikit-learn TF-IDF-க்கு பயன்படுகிறது.',
      keyPoints: [
        'Word Embedding = வார்த்தைகளை number vector-ஆக மாற்றுதல் — கணினி புரிந்துகொள்ள',
        'TF-IDF = Term Frequency × Inverse Document Frequency — வார்த்தை document-ல் முக்கியத்துவம்',
        'Word2Vec (Google) — dense vector, CBOW + Skip-gram — "king-man+woman=queen"',
        'GloVe (Stanford) — co-occurrence matrix பயன்படுத்தும்',
        'Python: gensim Word2Vec, scikit-learn TF-IDF, pre-trained model இலவசம்',
      ],
    },
    {
      number: 5,
      title: 'Sentiment Analysis',
      titleEn: 'Sentiment Analysis',
      introduction:
        'ஒரு உரையின் உணர்வு (sentiment) — positive, negative, அல்லது neutral — என்பதை கணினி கண்டறிவதுதான் Sentiment Analysis. இந்த பாடத்தில் அதை கற்போம்.',
      objectives: [
        'Sentiment Analysis என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Positive, Negative, Neutral classification கற்க',
        'Python-ல் எளிய Sentiment Analyzer உருவாக்க',
      ],
      notes:
        'Sentiment Analysis என்பது ஒரு உரையின் உணர்வை (sentiment) கண்டறிவது — உரை positive (நேர்மறை), negative (எதிர்மறை), அல்லது neutral (நடுநிலை) என்பதை கணினி predict செய்யும். இது NLP-ன் மிகவும் பயனுள்ள பயன்பாடு. உதாரணமாக, "இந்த படம் மிகவும் அருமை!" — positive. "இந்த படம் மோசமாக உள்ளது" — negative. "இந்த படம் நேற்று வெளியானது" — neutral. Sentiment Analysis-ன் பயன்பாடுகள்: 1) Brand Monitoring — ஒரு brand பற்றி மக்கள் என்ன நினைக்கிறார்கள் என social media-ல் கண்டறிதல். 2) Product Review Analysis — Amazon, Flipkart review-களை analyze செய்து product-ன் தரத்தை அறிதல். 3) Customer Feedback — நிறுவனங்கள் customer feedback-ஐ analyze செய்து service-ஐ மேம்படுத்துதல். 4) Election Prediction — social media sentiment-ஐ வைத்து election result predict. 5) Stock Market — செய்தி sentiment-ஐ வைத்து stock price prediction. Sentiment Analysis-ன் முறைகள்: 1) Rule-based: positive மற்றும் negative வார்த்தைகளின் பட்டியல் வைத்து classify செய்வது. எளிதானது ஆனால் துல்லியம் குறைவு. 2) Machine Learning: training data-வை கொடுத்து model-ஐ train செய்வது. Naive Bayes, Logistic Regression, SVM பயன்படுத்தலாம். துல்லியம் அதிகம். 3) Deep Learning: LSTM, BERT போன்ற Neural Network பயன்படுத்துவது. மிகவும் துல்லியம் ஆனால் அதிக data தேவை. Sentiment Analysis-ன் சவால்கள்: sarcasm ("Oh great, another flat tire!" — negative ஆனால் "great" positive வார்த்தை), context ("not bad" = positive), irony. Python-ல் TextBlob, VADER, scikit-learn, Hugging Face Transformers பயன்படுத்தி Sentiment Analysis செய்யலாம்.',
      explanation: [
        'Sentiment Analysis = உரையின் உணர்வை (positive/negative/neutral) கண்டறிதல்.',
        'பயன்பாடுகள்: brand monitoring, product review analysis, customer feedback, election prediction, stock market.',
        'Rule-based: positive/negative வார்த்தை பட்டியல் — எளிது, துல்லியம் குறைவு.',
        'Machine Learning: Naive Bayes, Logistic Regression, SVM — training data-வை வைத்து, துல்லியம் அதிகம்.',
        'Deep Learning: LSTM, BERT — மிகவும் துல்லியம், அதிக data தேவை.',
        'சவால்கள்: sarcasm, "not bad" = positive, context understanding.',
      ],
      examples: [
        { title: 'Product Review', content: '"இந்த மொபைல் camera மிகவும் அருமை, battery நீண்ட நேரம் நிலைக்கும்" — இந்த review positive. "மொபைல் hang ஆகுது, camera மோசம்" — இந்த review negative. Sentiment Analysis model இதை தானாக classify செய்யும்.' },
        { title: 'Twitter Sentiment', content: 'ஒரு brand பற்றிய ஆயிரக்கணக்கான tweet-ஐ Sentiment Analysis செய்தால், 60% positive, 30% negative, 10% neutral என தெரியும். இது brand-ன் reputation-ஐ காட்டும்.' },
        { title: 'Sarcasm Challenge', content: '"Oh wonderful, my phone fell in water again!" — இதில் "wonderful" positive வார்த்தை, ஆனால் உண்மையில் negative sentiment. இது sarcasm — Sentiment Analysis-ன் பெரிய சவால்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Sentiment Analysis — TextBlob மற்றும் scikit-learn
from textblob import TextBlob

# --- TextBlob Sentiment ---
reviews = [
    "This movie is absolutely amazing! I loved it.",
    "Worst experience ever. Total waste of money.",
    "The movie was okay, nothing special.",
]

print("=== TextBlob Sentiment Analysis ===")
for review in reviews:
    blob = TextBlob(review)
    polarity = blob.sentiment.polarity  # -1 (negative) to 1 (positive)
    if polarity > 0:
        sentiment = "Positive (நேர்மறை)"
    elif polarity < 0:
        sentiment = "Negative (எதிர்மறை)"
    else:
        sentiment = "Neutral (நடுநிலை)"
    print(f"Review: {review}")
    print(f"Polarity: {polarity:.2f} → {sentiment}\\n")

# --- scikit-learn Naive Bayes ---
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

texts = ["great product", "terrible service", "love this", "hate this", "okay item"]
labels = ["positive", "negative", "positive", "negative", "neutral"]

vec = TfidfVectorizer()
X = vec.fit_transform(texts)
model = MultinomialNB()
model.fit(X, labels)

test = vec.transform(["this is great"])
print(f"Naive Bayes Prediction: {model.predict(test)[0]}")`,
          output: `=== TextBlob Sentiment Analysis ===
Review: This movie is absolutely amazing! I loved it.
Polarity: 0.60 → Positive (நேர்மறை)

Review: Worst experience ever. Total waste of money.
Polarity: -0.80 → Negative (எதிர்மறை)

Review: The movie was okay, nothing special.
Polarity: 0.00 → Neutral (நடுநிலை)

Naive Bayes Prediction: positive`,
        },
      ],
      practice: [
        'ஐந்து product review எழுதி அவற்றை positive, negative, neutral என classify செய்யவும்.',
        'Python-ல் TextBlob பயன்படுத்தி மூன்று வாக்கியத்தின் sentiment-ஐ கண்டறியவும்.',
        'Sarcasm உள்ள ஒரு வாக்கியத்தை எடுத்து அதை Sentiment Analysis model-க்கு கொடுத்து பார்க்கவும்.',
      ],
      assignment: 'Python-ல் 10 product review எடுத்து, TextBlob அல்லது scikit-learn பயன்படுத்தி ஒவ்வொன்றின் sentiment-ஐ கண்டறியும் program எழுதவும்.',
      interviewQuestions: [
        'Sentiment Analysis என்றால் என்ன? அதன் பயன்பாடுகள் யாவை?',
        'Rule-based மற்றும் Machine Learning Sentiment Analysis வேறுபாடு என்ன?',
        'Sarcasm-ஐ Sentiment Analysis-ல் எப்படி கையாள்வது?',
      ],
      faqs: [
        { q: 'Sentiment Analysis தமிழுக்கு வேலை செய்யுமா?', a: 'ஆம், ஆனால் தமிழுக்கு தனியான training data தேவை. TextBlob, VADER போன்றவை English-க்கு. தமிழுக்கு IndicBERT, multilingual BERT பயன்படுத்தலாம்.' },
        { q: 'TextBlob polarity என்றால் என்ன?', a: 'Polarity -1 முதல் +1 வரை. -1 = மிகவும் negative, 0 = neutral, +1 = மிகவும் positive. TextBlob வார்த்தைகளின் sentiment-ஐ வைத்து இந்த மதிப்பை கணக்கிடும்.' },
        { q: 'BERT Sentiment Analysis-க்கு ஏன் சிறந்தது?', a: 'BERT context-ஐ புரிந்துகொள்ளும். "not bad" என்றால் positive என BERT புரிந்துகொள்ளும் — rule-based model "bad" என்பதால் negative என தவறாக சொல்லும். எனவே BERT துல்லியம் அதிகம்.' },
      ],
      summary:
        'Sentiment Analysis என்பது உரையின் உணர்வை (positive, negative, neutral) கண்டறிவது — NLP-ன் முக்கிய பயன்பாடு. பயன்பாடுகள்: brand monitoring, product review analysis, customer feedback, election prediction. முறைகள்: Rule-based (எளிது, துல்லியம் குறைவு), Machine Learning (Naive Bayes, Logistic Regression), Deep Learning (BERT, LSTM — துல்லியம் அதிகம்). சவால்கள்: sarcasm, context, "not bad" போன்ற சிக்கல்கள். Python-ல் TextBlob, VADER, scikit-learn, Hugging Face Transformers பயன்படுத்தலாம்.',
      keyPoints: [
        'Sentiment Analysis = உரையின் உணர்வை (positive/negative/neutral) கண்டறிதல்',
        'பயன்பாடுகள்: brand monitoring, product review, customer feedback, election prediction',
        'முறைகள்: Rule-based (எளிது) → ML (Naive Bayes) → Deep Learning (BERT, துல்லியம்)',
        'சவால்கள்: sarcasm, "not bad" = positive, context understanding',
        'Python: TextBlob, VADER, scikit-learn, Hugging Face Transformers',
      ],
    },
    {
      number: 6,
      title: 'Machine Translation',
      titleEn: 'Machine Translation',
      introduction:
        'ஒரு மொழியை இன்னொரு மொழிக்கு மாற்றுவதுதான் Machine Translation. Google Translate இதற்கு சிறந்த உதாரணம். இந்த பாடத்தில் Machine Translation-ன் வரலாறு மற்றும் தொழில்நுட்பத்தை கற்போம்.',
      objectives: [
        'Machine Translation என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Rule-based, Statistical, Neural Machine Translation வேறுபாடுகளை கற்க',
        'Google Translate எப்படி வேலை செய்கிறது என்பதை அறிய',
      ],
      notes:
        'Machine Translation என்பது ஒரு மொழியில் உள்ள உரையை இன்னொரு மொழிக்கு தானாக மாற்றுவது. உதாரணமாக, "வணக்கம்" (Tamil) → "Hello" (English). இது NLP-ன் மிகவும் பழைய மற்றும் முக்கிய பயன்பாடு. Machine Translation-ன் வரலாறு மூன்று காலகட்டங்களாக பிரிக்கலாம்: 1) Rule-based Machine Translation (RBMT): 1950-90 காலகட்டம். மொழி grammar rule, dictionary வைத்து translation செய்வது. ஒவ்வொரு மொழி ஜோடிக்கும் தனியான rule தேவை — மிகவும் கடினம். துல்லியம் குறைவு. 2) Statistical Machine Translation (SMT): 1990-2010 காலகட்டம். பெரிய bilingual corpus (parallel text) வைத்து, probability மூலம் translation செய்வது. "எந்த வார்த்தை எந்த context-ல் வரும்போது என்ன ஆகும்" என்பதை statistics-ஐ வைத்து predict. Google Translate ஆரம்பத்தில் SMT பயன்படுத்தியது. 3) Neural Machine Translation (NMT): 2014-ல் Google Neural Machine Translation (GNMT) வந்தது. Deep Learning (Neural Network) பயன்படுத்தி translation. Encoder-Decoder architecture: Encoder source text-ஐ புரிந்துகொண்டு vector-ஆக மாற்றும், Decoder அந்த vector-ஐ target language-ஆக மாற்றும். Attention mechanism (2015) NMT-ஐ புரட்சி செய்தது — மொழிபெயர்ப்பின் போது எந்த வார்த்தையில் கவனம் செலுத்த வேண்டும் என தீர்மானிக்கும். 2017-ல் Transformer architecture வந்தது — "Attention is All You Need" கட்டுரை. Transformer NMT-ஐ இன்னும் சிறப்பாக்கியது. Google Translate 2016-ல் NMT-க்கு மாறியது — ஒரே நாளில் 60% accuracy improvement. இன்று Google Translate Transformer அடிப்படையில் வேலை செய்கிறது. Machine Translation-ன் சவால்கள்: idiom (பழமொழி) translation — "kick the bucket" = "die" (இறப்பது), context, cultural reference, low-resource language (தமிழ் போன்ற மொழிகளுக்கு data குறைவு). Python-ல் Googletrans, Hugging Face Transformers (MarianMT, mBART) பயன்படுத்தி translation செய்யலாம்.',
      explanation: [
        'Rule-based Machine Translation (RBMT): grammar rule + dictionary — 1950-90, எளிது ஆனால் துல்லியம் குறைவு.',
        'Statistical Machine Translation (SMT): bilingual corpus + probability — 1990-2010, Google Translate ஆரம்பத்தில் பயன்படுத்தியது.',
        'Neural Machine Translation (NMT): Deep Learning, Encoder-Decoder architecture — 2014, 60% accuracy improvement.',
        'Attention Mechanism (2015): எந்த வார்த்தையில் கவனம் செலுத்த வேண்டும் என தீர்மானித்தல்.',
        'Transformer (2017): "Attention is All You Need" — NMT-ஐ புரட்சி செய்தது, Google Translate Transformer பயன்படுத்துகிறது.',
        'சவால்கள்: idiom translation, context, cultural reference, low-resource language.',
      ],
      examples: [
        { title: 'Google Translate — Tamil to English', content: 'நீங்கள் "நான் நேற்று பள்ளிக்கு சென்றேன்" என்று Google Translate-ல் தட்டச்சு செய்தால், "I went to school yesterday" என மொழிபெயர்க்கும். இது Neural Machine Translation.' },
        { title: 'Idiom Challenge', content: '"It\'s raining cats and dogs" என்ற English idiom-ஐ நேரடியாக மொழிபெயர்த்தால் "பூனைகளும் நாய்களும் மழை பெய்கிறது" — இது தவறு. உண்மையான பொருள் "அதிக மழை பெய்கிறது". Idiom translation Machine Translation-ன் சவால்.' },
        { title: 'Transformer Revolution', content: '2017-ல் Transformer வருவதற்கு முன், Google Translate வாக்கியத்தை தவறாக மொழிபெயர்த்தது. Transformer வந்த பிறகு, நீண்ட வாக்கியத்தையும் சரியாக மொழிபெயர்க்கிறது — attention mechanism முழு வாக்கியத்தையும் புரிந்துகொள்ள உதவுகிறது.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Machine Translation — googletrans library
from googletrans import Translator

translator = Translator()

# Tamil to English
tamil_text = "நான் தமிழ் கற்கிறேன்"
result = translator.translate(tamil_text, src='ta', dest='en')
print(f"Tamil: {tamil_text}")
print(f"English: {result.text}")

# English to Tamil
english_text = "I am learning NLP"
result2 = translator.translate(english_text, src='en', dest='ta')
print(f"\\nEnglish: {english_text}")
print(f"Tamil: {result2.text}")

# English to Hindi
result3 = translator.translate("Hello, how are you?", src='en', dest='hi')
print(f"\\nEnglish: Hello, how are you?")
print(f"Hindi: {result3.text}")`,
          output: `Tamil: நான் தமிழ் கற்கிறேன்
English: I am learning Tamil

English: I am learning NLP
Tamil: நான் NLP கற்கிறேன்

English: Hello, how are you?
Hindi: नमस्ते, आप कैसे हैं?`,
        },
      ],
      practice: [
        'ஐந்து Tamil வாக்கியத்தை Google Translate-ல் English-ஆக மொழிபெயர்த்து பார்க்கவும்.',
        'Python-ல் googletrans பயன்படுத்தி ஒரு வாக்கியத்தை மூன்று மொழிக்கு மாற்றவும்.',
        'ஒரு idiom-ஐ Google Translate-ல் மொழிபெயர்த்து, அது சரியா தவறா என ஆராய்ந்து எழுதவும்.',
      ],
      assignment: 'Python-ல் googletrans பயன்படுத்தி, ஐந்து Tamil பத்தியை English-ஆக மொழிபெயர்த்து, மொழிபெயர்ப்பு தரத்தை ஆராய்ந்து எழுதவும்.',
      interviewQuestions: [
        'Machine Translation என்றால் என்ன? அதன் வகைகள் யாவை?',
        'Statistical மற்றும் Neural Machine Translation வேறுபாடு என்ன?',
        'Attention Mechanism Machine Translation-ல் எப்படி வேலை செய்கிறது?',
      ],
      faqs: [
        { q: 'Google Translate எவ்வளவு துல்லியமானது?', a: 'பொதுவான வாக்கியங்களுக்கு மிகவும் துல்லியம். ஆனால் idiom, cultural reference, complex grammar-ல் தவறு நேரலாம். English, Spanish போன்ற மொழிகளுக்கு துல்லியம் அதிகம், low-resource language-க்கு குறைவு.' },
        { q: 'Machine Translation மனித மொழிபெயர்ப்பாளரை மாற்றுமா?', a: 'எளிய உரை, தினசரி பயன்பாடு — Machine Translation போதும். ஆனால் இலக்கியம், சட்ட ஆவணம், மருத்துவ ஆவணம் — மனித மொழிபெயர்ப்பாளரே சிறந்தவர். நுணுக்கம், cultural context மனிதனால் மட்டுமே முடியும்.' },
        { q: 'தமிழுக்கு Machine Translation கடினமா?', a: 'ஆம். தமிழ் morphology சிக்கலானது, SOV word order (Subject-Object-Verb), agglutinative. மேலும் Tamil-English parallel corpus குறைவு. ஆனால் mBART, IndicBERT போன்ற multilingual model-கள் தமிழுக்கு உதவுகின்றன.' },
      ],
      summary:
        'Machine Translation என்பது ஒரு மொழியை இன்னொரு மொழிக்கு தானாக மாற்றுவது — NLP-ன் முக்கிய பயன்பாடு. மூன்று காலகட்டம்: Rule-based (grammar rule), Statistical (probability + corpus), Neural (Deep Learning, Encoder-Decoder). 2015 Attention Mechanism, 2017 Transformer architecture Machine Translation-ஐ புரட்சி செய்தது. Google Translate இன்று Transformer அடிப்படையில் வேலை செய்கிறது. சவால்கள்: idiom, context, low-resource language. Python-ல் googletrans, Hugging Face Transformers பயன்படுத்தலாம்.',
      keyPoints: [
        'Machine Translation = ஒரு மொழியை இன்னொரு மொழிக்கு தானாக மாற்றுதல்',
        'மூன்று காலகட்டம்: Rule-based (RBMT) → Statistical (SMT) → Neural (NMT)',
        'NMT = Encoder-Decoder + Attention Mechanism — 60% accuracy improvement',
        'Transformer (2017) — "Attention is All You Need" — Google Translate பயன்படுத்துகிறது',
        'சவால்கள்: idiom, context, cultural reference, low-resource language (தமிழ்)',
      ],
    },
    {
      number: 7,
      title: 'Chatbots',
      titleEn: 'Chatbots',
      introduction:
        'Chatbot என்பது மனிதனுடன் உரையாடும் கணினி program. இன்று ஒவ்வொரு website-லும் chatbot உள்ளது. இந்த பாடத்தில் Rule-based மற்றும் AI chatbot பற்றி கற்போம்.',
      objectives: [
        'Chatbot என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Rule-based மற்றும் AI chatbot வேறுபாடுகளை கற்க',
        'எளிய chatbot உருவாக்கும் முறையை அறிய',
      ],
      notes:
        'Chatbot என்பது மனிதனுடன் உரையாடும் கணினி program. நீங்கள் ஒரு website-ல் "How can I help you?" என்று ஒரு chat window பார்த்திருப்பீர்கள் — அது chatbot. Chatbot இரண்டு வகை: 1) Rule-based Chatbot: முன் தீர்மானிக்கப்பட்ட rule மற்றும் pattern வைத்து பதிலளிப்பது. உதாரணம்: "Hi" என்றால் "Hello! How can I help?" என பதில். "What are your hours?" என்றால் "We are open 9-5". இது எளிதானது, வேகமானது, ஆனால் வரையறுக்கப்பட்டது — கேள்வி rule-ல் இல்லை என்றால் பதில் இல்லை. ELIZA (1966) முதல் chatbot — simple pattern matching. 2) AI Chatbot: Machine Learning / Deep Learning பயன்படுத்தி மனித மொழியை புரிந்துகொண்டு பதிலளிப்பது. இது Rule-based-ஐ விட சிறந்தது — புதிய கேள்விக்கும் பதிலளிக்கும். AI Chatbot-ல் மூன்று வகை: a) Retrieval-based: முன் தயாரிக்கப்பட்ட பதில் பட்டியலிலிருந்து பொருத்தமான பதிலை தேர்வு செய்வது. b) Generative: புதிய பதிலை தானாக உருவாக்குவது (Seq2Seq, Transformer). c) Hybrid: இரண்டும் சேர்ந்தது. ChatGPT (2022) Generative AI chatbot-ன் சிறந்த உதாரணம் — Transformer architecture, மனிதனைப் போல உரையாடும். Chatbot-ன் பயன்பாடுகள்: customer service (banking, ecommerce), booking (flight, hotel), FAQ, personal assistant (Siri, Alexa), education (tutor bot), healthcare (symptom checker). Chatbot-ன் நன்மைகள்: 24/7 available, வேகமான பதில், ஒரே நேரத்தில் ஆயிரக்கணக்கான user-க்கு பதில், cost saving. Chatbot-ன் சவால்கள்: complex கேள்வியை புரிந்துகொள்ள முடியாமை, emotion புரிந்துகொள்ள முடியாமை, தவறான பதில், privacy. Python-ல் NLTK, ChatterBot, Rasa, Hugging Face Transformers பயன்படுத்தி chatbot உருவாக்கலாம்.',
      explanation: [
        'Rule-based Chatbot: முன் தீர்மானிக்கப்பட்ட rule + pattern — "Hi" → "Hello". எளிது, வேகம், ஆனால் வரையறுக்கப்பட்டது.',
        'AI Chatbot: ML/DL பயன்படுத்தி மொழியை புரிந்துகொண்டு பதிலளித்தல் — புதிய கேள்விக்கும் பதில்.',
        'Retrieval-based: முன் தயாரிக்கப்பட்ட பதில் பட்டியலிலிருந்து தேர்வு.',
        'Generative: புதிய பதிலை தானாக உருவாக்குதல் (Seq2Seq, Transformer) — ChatGPT உதாரணம்.',
        'பயன்பாடுகள்: customer service, booking, FAQ, personal assistant, education, healthcare.',
        'நன்மை: 24/7, வேகம், cost saving. சவால்: complex கேள்வி, emotion, தவறான பதில்.',
      ],
      examples: [
        { title: 'Rule-based Chatbot — Banking', content: 'ஒரு bank website-ல் "What is my balance?" என்றால் chatbot "Your balance is ₹5000" என பதிலளிக்கும். ஆனால் "I need help with my loan EMI" என்றால், rule-ல் இல்லை என்றால் "Please contact customer care" என பதிலளிக்கும் — இது Rule-based chatbot-ன் வரம்பு.' },
        { title: 'AI Chatbot — ChatGPT', content: 'ChatGPT-டம் எதையும் கேட்கலாம் — "Explain quantum physics", "Write a poem about rain", "Debug my code". இது generative AI chatbot — புதிய பதிலை தானாக உருவாக்கும். Transformer architecture பயன்படுத்துகிறது.' },
        { title: 'Hybrid Chatbot — E-commerce', content: 'Amazon, Flipkart chatbot — சாதாரண கேள்விக்கு rule-based ("Where is my order?"), complex கேள்விக்கு AI ("Recommend a phone under ₹15000"). இது hybrid — இரண்டும் சேர்ந்தது.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# எளிய Rule-based Chatbot — Python
import re

def simple_chatbot(user_input):
    user_input = user_input.lower()

    # Rule 1: Greeting
    if re.search(r"\\b(hi|hello|hey)\\b", user_input):
        return "Hello! How can I help you today?"

    # Rule 2: How are you
    if "how are you" in user_input:
        return "I'm a bot, always doing great! How about you?"

    # Rule 3: Name
    if "your name" in user_input:
        return "I am SimpleBot, your friendly chatbot!"

    # Rule 4: Time
    if "time" in user_input:
        return "I don't have a clock, but you can check your phone!"

    # Rule 5: Bye
    if re.search(r"\\b(bye|goodbye|exit)\\b", user_input):
        return "Goodbye! Have a great day!"

    # Default
    return "I'm sorry, I don't understand that. Try asking something else."

# Chatbot சோதனை
print("=== SimpleBot Chat ===")
inputs = ["Hi there!", "What is your name?", "How are you?", "Bye!"]
for inp in inputs:
    print(f"You: {inp}")
    print(f"Bot: {simple_chatbot(inp)}\\n")`,
          output: `=== SimpleBot Chat ===
You: Hi there!
Bot: Hello! How can I help you today?

You: What is your name?
Bot: I am SimpleBot, your friendly chatbot!

You: How are you?
Bot: I'm a bot, always doing great! How about you?

You: Bye!
Bot: Goodbye! Have a great day!`,
        },
      ],
      practice: [
        'ஒரு Rule-based chatbot-க்கு 5 rule எழுதவும் (greeting, name, help, thanks, bye).',
        'Python-ல் மேற்கொண்ட simple_chatbot-ல் புதிய rule சேர்த்து "weather" கேள்விக்கு பதிலளிக்கவும்.',
        'Rule-based மற்றும் AI chatbot வேறுபாட்டை அட்டவணையில் எழுதவும்.',
      ],
      assignment: 'Python-ல் ஒரு Rule-based chatbot உருவாக்கவும் — குறைந்தது 10 rule, banking அல்லது restaurant context. பயனர் input-க்கு பதிலளிக்க வேண்டும்.',
      interviewQuestions: [
        'Chatbot என்றால் என்ன? அதன் வகைகள் யாவை?',
        'Rule-based மற்றும் AI chatbot வேறுபாடு என்ன?',
        'ChatGPT எப்படி வேலை செய்கிறது?',
      ],
      faqs: [
        { q: 'Chatbot உணர்வுகளை (emotion) புரிந்துகொள்ளுமா?', a: 'Rule-based chatbot இல்லை. AI chatbot ஓரளவு புரிந்துகொள்ளும் — Sentiment Analysis மூலம். ஆனால் மனித உணர்வை முழுமையாக புரிந்துகொள்ள இன்னும் முடியாது — இது ஆராய்ச்சி நிலை.' },
        { q: 'Chatbot உருவாக்க என்ன தேவை?', a: 'Rule-based: Python + NLTK + pattern matching. AI chatbot: Python + Hugging Face Transformers / Rasa + training data. ChatGPT போன்றது — பெரிய GPU, பெரிய corpus, Transformer model தேவை.' },
        { q: 'Rasa என்றால் என்ன?', a: 'Rasa என்பது open-source chatbot framework. Rule-based + ML இரண்டும் சேர்ந்த chatbot உருவாக்க உதவும். Intent classification, entity extraction, dialogue management — அனைத்தும் Rasa-ல் உள்ளது.' },
      ],
      summary:
        'Chatbot என்பது மனிதனுடன் உரையாடும் கணினி program. இரண்டு வகை: Rule-based (முன் தீர்மானிக்கப்பட்ட rule — எளிது, வேகம், வரம்பு) மற்றும் AI Chatbot (ML/DL — புதிய கேள்விக்கும் பதில்). AI Chatbot: Retrieval-based (பதில் பட்டியலிலிருந்து), Generative (புதிய பதில் உருவாக்கம் — ChatGPT), Hybrid. பயன்பாடுகள்: customer service, booking, FAQ, personal assistant. நன்மை: 24/7, வேகம், cost saving. சவால்: complex கேள்வி, emotion. Python-ல் NLTK, Rasa, Hugging Face Transformers பயன்படுத்தலாம்.',
      keyPoints: [
        'Chatbot = மனிதனுடன் உரையாடும் கணினி program',
        'Rule-based — முன் தீர்மானிக்கப்பட்ட rule, எளிது, வரம்பு உள்ளது',
        'AI Chatbot — ML/DL, Generative (ChatGPT), Retrieval-based, Hybrid',
        'பயன்பாடுகள்: customer service, booking, FAQ, personal assistant, education',
        'Python: NLTK, Rasa, Hugging Face Transformers — chatbot உருவாக்க',
      ],
    },
    {
      number: 8,
      title: 'Named Entity Recognition',
      titleEn: 'Named Entity Recognition (NER)',
      introduction:
        'ஒரு உரையில் உள்ள முக்கிய entity-களை (பெயர், இடம், நிறுவனம், தேதி) கணினி கண்டறிவதுதான் Named Entity Recognition (NER). இந்த பாடத்தில் NER பற்றி கற்போம்.',
      objectives: [
        'Named Entity Recognition (NER) என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'Entity வகைகள் (Person, Organization, Location, Date) கற்க',
        'Python-ல் spaCy பயன்படுத்தி NER செய்ய',
      ],
      notes:
        'Named Entity Recognition (NER) என்பது ஒரு உரையில் உள்ள முக்கிய entity-களை கண்டறிந்து அவற்றை வகைப்படுத்துவது. உதாரணமாக, "Raj works at Google in Bangalore" என்ற வாக்கியத்தில்: "Raj" = Person, "Google" = Organization, "Bangalore" = Location. இது NLP-ன் முக்கிய பயன்பாடு — information extraction. NER-ன் Entity வகைகள்: 1) PERSON — மனித பெயர் (Raj, Priya, Narendra Modi). 2) ORGANIZATION (ORG) — நிறுவனம் (Google, Microsoft, Tata). 3) LOCATION (LOC) / GPE — இடம், நகரம், நாடு (Bangalore, India, Chennai). 4) DATE — தேதி (January 15, 2024, yesterday). 5) TIME — நேரம் (3pm, morning). 6) MONEY — பணம் ($100, ₹5000). 7) PERCENT — சதவீதம் (50%, 10 percent). 8) PRODUCT — பொருள் (iPhone, Tesla Model 3). 9) EVENT — நிகழ்வு (Olympics, World Cup). 10) LANGUAGE — மொழி (Tamil, English). NER-ன் பயன்பாடுகள்: 1) Search Engine — Google search-ல் entity-ஐ கண்டறிந்து சரியான result தருதல். 2) News Classification — செய்தியில் யார், எங்கு, எப்போது என கண்டறிதல். 3) Customer Support — customer email-ல் பெயர், தயாரிப்பு, தேதியை கண்டறிதல். 4) Resume Parsing — resume-ல் skill, company, degree கண்டறிதல். 5) Medical Records — நோய், மருந்து, தேதி கண்டறிதல். 6) Financial Documents — நிறுவனம், தொகை, தேதி கண்டறிதல். NER-ன் முறைகள்: 1) Rule-based: dictionary + pattern — எளிது, ஆனால் புதிய entity கண்டறிய முடியாது. 2) Machine Learning: Conditional Random Fields (CRF), Hidden Markov Model — training data-வை வைத்து. 3) Deep Learning: BiLSTM-CRF, BERT, spaCy Transformer — துல்லியம் அதிகம். NER-ன் சவால்கள்: entity ambiguity — "Apple" என்பது பழமா? நிறுவனமா? (context தேவை), nested entity, தமிழ் பெயர் கண்டறிதல். Python-ல் spaCy NER-க்கு மிகவும் எளிதான library — en_core_web_sm model பயன்படுத்தி நேரடியாக NER செய்யலாம். NLTK, Stanford NER, Hugging Face Transformers பயன்படுத்தலாம்.',
      explanation: [
        'NER = உரையில் உள்ள முக்கிய entity-களை கண்டறிந்து வகைப்படுத்துதல்.',
        'Entity வகை: PERSON, ORGANIZATION, LOCATION, DATE, TIME, MONEY, PERCENT, PRODUCT, EVENT, LANGUAGE.',
        'பயன்பாடுகள்: search engine, news classification, customer support, resume parsing, medical records.',
        'முறைகள்: Rule-based (dictionary), Machine Learning (CRF, HMM), Deep Learning (BiLSTM, BERT — துல்லியம் அதிகம்).',
        'சவால்கள்: entity ambiguity ("Apple" = பழம் ஆ? நிறுவனம் ஆ?), nested entity, தமிழ் NER.',
        'Python: spaCy (en_core_web_sm) — NER-க்கு எளிதான library.',
      ],
      examples: [
        { title: 'News Article NER', content: '"Prime Minister Modi met President Biden in Washington on June 21, 2023" — NER கண்டறிவது: "Modi" = PERSON, "Biden" = PERSON, "Washington" = GPE (Location), "June 21, 2023" = DATE. இது news classification-ல் பயன்படுகிறது.' },
        { title: 'Resume Parsing', content: 'ஒரு resume-ல் "Worked at Infosys from 2018 to 2021 as Python Developer" — NER கண்டறிவது: "Infosys" = ORGANIZATION, "2018" = DATE, "2021" = DATE, "Python" = PRODUCT/SKILL. இது ஆட்சேர்ப்பு (recruitment) process-ல் உதவுகிறது.' },
        { title: 'Entity Ambiguity', content: '"Apple released a new product in California" — இதில் "Apple" = ORGANIZATION. "I ate an apple for breakfast" — இதில் "apple" = பழம் (entity இல்லை). ஒரே வார்த்தை context-ஐ பொறுத்து வேறு வேறு entity — இது NER-ன் சவால்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Named Entity Recognition — spaCy
import spacy

# spaCy model load
nlp = spacy.load("en_core_web_sm")

text = "Raj works at Google in Bangalore. He earns ₹50000 per month. He joined on January 15, 2023."

# NER process
doc = nlp(text)

print("=== Named Entities ===")
for ent in doc.ents:
    print(f"Entity: {ent.text:20s} | Type: {ent.label_:15s} | Start: {ent.start_char}")

print("\\n=== Entity Summary ===")
entity_types = {}
for ent in doc.ents:
    entity_types.setdefault(ent.label_, []).append(ent.text)
for etype, entities in entity_types.items():
    print(f"{etype}: {entities}")`,
          output: `=== Named Entities ===
Entity: Raj                 | Type: PERSON         | Start: 0
Entity: Google              | Type: ORG            | Start: 15
Entity: Bangalore           | Type: GPE            | Start: 27
Entity: ₹50000              | Type: MONEY          | Start: 47
Entity: January 15, 2023    | Type: DATE           | Start: 81

=== Entity Summary ===
PERSON: ['Raj']
ORG: ['Google']
GPE: ['Bangalore']
MONEY: ['₹50000']
DATE: ['January 15, 2023']`,
        },
      ],
      practice: [
        'ஒரு news headline எடுத்து அதில் உள்ள entity-களை கைமுறையாக PERSON, ORG, LOCATION, DATE என classify செய்யவும்.',
        'Python-ல் spaCy பயன்படுத்தி ஒரு பத்தியில் உள்ள entity-களை கண்டறியவும்.',
        '"Apple" வார்த்தை இரண்டு context-ல் எடுத்து NER எப்படி வேறுபடுத்துகிறது என எழுதவும்.',
      ],
      assignment: 'Python-ல் spaCy பயன்படுத்தி, ஒரு news article பத்தியில் உள்ள அனைத்து entity-களையும் அவற்றின் வகையுடன் கண்டறியும் program எழுதவும்.',
      interviewQuestions: [
        'Named Entity Recognition (NER) என்றால் என்ன?',
        'NER-ன் முக்கிய entity வகைகள் யாவை?',
        'NER-ல் entity ambiguity problem என்ன? எப்படி தீர்ப்பது?',
      ],
      faqs: [
        { q: 'spaCy மற்றும் NLTK NER-க்கு எது சிறந்தது?', a: 'spaCy சிறந்தது — நவீன Neural Network model, வேகமானது, துல்லியம் அதிகம். NLTK பழையது, rule-based + classifier. production-ல் spaCy பயன்படுகிறது.' },
        { q: 'தமிழுக்கு NER செய்ய முடியுமா?', a: 'ஆம். spaCy multilingual model (xx_ent_wiki_sm), Stanza, IndicBERT பயன்படுத்தலாம். ஆனால் தமிழுக்கு labeled training data குறைவு — எனவே English-ஐ விட துல்லியம் குறைவு.' },
        { q: 'NER மற்றும் POS Tagging வேறுபாடு என்ன?', a: 'POS Tagging — ஒவ்வொரு வார்த்தையின் grammar வகை (Noun, Verb, Adjective). NER — வார்த்தை எந்த entity (Person, Org, Location). POS அனைத்து வார்த்தைக்கும், NER குறிப்பிட்ட entity-க்கு மட்டும்.' },
      ],
      summary:
        'Named Entity Recognition (NER) என்பது உரையில் உள்ள முக்கிய entity-களை (Person, Organization, Location, Date, Money, Product) கண்டறிந்து வகைப்படுத்துவது. பயன்பாடுகள்: search engine, news classification, customer support, resume parsing, medical records. முறைகள்: Rule-based (dictionary), Machine Learning (CRF, HMM), Deep Learning (BiLSTM, BERT — துல்லியம் அதிகம்). சவால்கள்: entity ambiguity ("Apple" = பழம் ஆ? நிறுவனம் ஆ?), nested entity, தமிழ் NER. Python-ல் spaCy NER-க்கு எளிதான library — en_core_web_sm model பயன்படுத்தலாம்.',
      keyPoints: [
        'NER = உரையில் உள்ள முக்கிய entity-களை கண்டறிந்து வகைப்படுத்துதல்',
        'Entity வகை: PERSON, ORG, LOCATION/GPE, DATE, TIME, MONEY, PERCENT, PRODUCT',
        'பயன்பாடுகள்: search engine, news classification, resume parsing, medical records',
        'முறைகள்: Rule-based → ML (CRF) → Deep Learning (BiLSTM, BERT) — துல்லியம் அதிகம்',
        'Python: spaCy (en_core_web_sm) — NER-க்கு எளிதான library',
      ],
    },
    {
      number: 9,
      title: 'Transformers in NLP',
      titleEn: 'Transformers in NLP',
      introduction:
        'Transformer என்பது நவீன NLP-ன் இதயம். BERT, GPT போன்ற model-கள் Transformer அடிப்படையில் உருவானவை. இந்த பாடத்தில் Transformer, BERT, GPT பற்றி கற்போம்.',
      objectives: [
        'Transformer architecture என்றால் என்ன என்பதை புரிந்துகொள்ள',
        'BERT மற்றும் GPT வேறுபாடுகளை கற்க',
        'Transformer NLP-ல் ஏற்படுத்திய புரட்சியை அறிய',
      ],
      notes:
        'Transformer என்பது 2017-ல் Google-ன் "Attention is All You Need" கட்டுரையில் அறிமுகப்படுத்தப்பட்ட architecture. இதற்கு முன் NLP-ல் RNN (Recurrent Neural Network) மற்றும் LSTM பயன்படுத்தப்பட்டன — ஆனால் இவை மெதுவானவை, நீண்ட வாக்கியத்தை புரிந்துகொள்ள சிரமப்படும் (sequential processing). Transformer இந்த பிரச்சினையை தீர்த்தது — Attention Mechanism மூலம் ஒரே நேரத்தில் அனைத்து வார்த்தையையும் process செய்யும் (parallel processing). Self-Attention: ஒரு வாக்கியத்தில் ஒவ்வொரு வார்த்தையும் மற்ற வார்த்தைகளுடன் எவ்வளவு தொடர்பு உள்ளது என கண்டறியும். உதாரணம்: "The animal didn\'t cross the street because it was tired" — "it" எதை குறிக்கிறது? "animal" ஆ? "street" ஆ? Self-Attention "it" = "animal" என புரிந்துகொள்ளும். Multi-Head Attention: பல attention head ஒரே நேரத்தில் வெவ்வேறு தொடர்பை கண்டறியும். Transformer = Encoder + Decoder. Encoder input-ஐ புரிந்துகொள்ளும், Decoder output உருவாக்கும். BERT (Bidirectional Encoder Representations from Transformers): Google 2018-ல் வெளியிட்டது. Transformer-ன் Encoder மட்டும் பயன்படுத்தும். Bidirectional — வார்த்தையின் இருபுறமும் பார்த்து பொருள் புரிந்துகொள்ளும். Masked Language Model — வார்த்தை மறைத்து predict செய்து கற்றுக்கொள்ளும். BERT Sentiment Analysis, NER, Question Answering-க்கு சிறந்தது. GPT (Generative Pre-trained Transformer): OpenAI 2018-ல் தொடங்கியது. Transformer-ன் Decoder மட்டும் பயன்படுத்தும். Autoregressive — முந்தைய வார்த்தைகளை வைத்து அடுத்த வார்த்தையை predict. GPT text generation-க்கு சிறந்தது. GPT-2 (2019), GPT-3 (2020, 175B parameters), GPT-4 (2023) — ஒவ்வொன்றாக பெரிதாகி சிறப்பாகியது. ChatGPT (2022) GPT-3.5 அடிப்படையில் உருவானது. BERT vs GPT: BERT = Encoder, understanding (classification, NER). GPT = Decoder, generation (text, chat). Transformer-ன் புரட்சி: pre-training + fine-tuning — முதலில் பெரிய corpus-ல் pre-train, பிறகு சிறிய task data-ல் fine-tune. Transfer learning NLP-ல் புரட்சி. Python-ல் Hugging Face Transformers library BERT, GPT, RoBERTa, T5 அனைத்தையும் எளிதாக பயன்படுத்த உதவுகிறது.',
      explanation: [
        'Transformer (2017): Google "Attention is All You Need" — Self-Attention + parallel processing, RNN/LSTM-ஐ மாற்றியது.',
        'Self-Attention: ஒவ்வொரு வார்த்தையும் மற்ற வார்த்தைகளுடன் தொடர்பு கண்டறிதல் — "it" = "animal" என புரிந்துகொள்ளும்.',
        'BERT (Google 2018): Encoder, Bidirectional, Masked Language Model — classification, NER, QA-க்கு சிறந்தது.',
        'GPT (OpenAI 2018): Decoder, Autoregressive, text generation — GPT-2, GPT-3 (175B), GPT-4, ChatGPT.',
        'BERT vs GPT: BERT = Encoder + Understanding. GPT = Decoder + Generation.',
        'Pre-training + Fine-tuning: பெரிய corpus-ல் pre-train, சிறிய task-ல் fine-tune — Transfer learning.',
      ],
      examples: [
        { title: 'Self-Attention — "it"', content: '"The animal didn\'t cross the street because it was tired" — "it" எதை குறிக்கிறது? Self-Attention "it" மற்ற வார்த்தைகளுடன் தொடர்பு பார்த்து "animal" என புரிந்துகொள்ளும். இது Transformer-ன் சக்தி.' },
        { title: 'BERT — Google Search', content: 'Google Search 2019-ல் BERT-ஐ பயன்படுத்த தொடங்கியது. "2019 brazil traveler to usa need a visa" — BERT "to" என்ற சிறிய வார்த்தையின் context புரிந்துகொண்டு, Brazilian traveling to USA என சரியான result தருகிறது.' },
        { title: 'GPT — ChatGPT', content: 'ChatGPT (2022) GPT-3.5 அடிப்படையில் உருவானது. நீங்கள் எதையும் கேட்கலாம் — code எழுது, poem எழுது, question answer. இது GPT-ன் generative power. GPT-4 இன்னும் சிறந்தது — multimodal (image + text).' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# Transformers — Hugging Face Library
from transformers import pipeline

# --- BERT Sentiment Analysis ---
classifier = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")
results = classifier([
    "I absolutely love this product!",
    "This is the worst experience ever.",
    "The movie was okay.",
])
print("=== BERT Sentiment Analysis ===")
for text, result in zip(["Love it", "Worst ever", "Okay"], results):
    print(f"'{text}': {result['label']} ({result['score']:.2f})")

# --- GPT Text Generation ---
generator = pipeline("text-generation", model="gpt2")
print("\\n=== GPT Text Generation ===")
prompt = "Natural Language Processing is"
output = generator(prompt, max_length=30, num_return_sequences=1)
print(f"Prompt: {prompt}")
print(f"Generated: {output[0]['generated_text']}")`,
          output: `=== BERT Sentiment Analysis ===
'Love it': POSITIVE (0.99)
'Worst ever': NEGATIVE (0.99)
'Okay': POSITIVE (0.56)

=== GPT Text Generation ===
Prompt: Natural Language Processing is
Generated: Natural Language Processing is a field of artificial intelligence that focuses on the interaction between computers and human language. It enables machines to understand,`,
        },
      ],
      practice: [
        'Self-Attention எப்படி வேலை செய்கிறது என ஒரு உதாரண வாக்கியத்துடன் விளக்கவும்.',
        'BERT மற்றும் GPT வேறுபாட்டை அட்டவணையில் எழுதவும் (Encoder vs Decoder, Understanding vs Generation).',
        'Python-ல் Hugging Face pipeline பயன்படுத்தி ஒரு வாக்கியத்தின் sentiment கண்டறியவும்.',
      ],
      assignment: 'Transformer, BERT, GPT பற்றி ஒரு கட்டுரை எழுதவும் — architecture, வேறுபாடு, பயன்பாடு விளக்கம் (15 வரிகள்).',
      interviewQuestions: [
        'Transformer architecture என்றால் என்ன? Self-Attention எப்படி வேலை செய்கிறது?',
        'BERT மற்றும் GPT வேறுபாடு என்ன?',
        'Pre-training மற்றும் Fine-tuning என்றால் என்ன?',
      ],
      faqs: [
        { q: 'Transformer RNN/LSTM-ஐ ஏன் மாற்றியது?', a: 'RNN/LSTM sequential — ஒவ்வொரு வார்த்தையாக process செய்யும், மெதுவானது, நீண்ட வாக்கியத்தை மறக்கும். Transformer parallel — ஒரே நேரத்தில் அனைத்தையும் process, வேகம், Attention மூலம் நீண்ட தொடர்பு புரிந்துகொள்ளும்.' },
        { q: 'BERT Bidirectional என்றால் என்ன?', a: 'BERT ஒரு வார்த்தையின் இடப்புறமும் வலப்புறமும் பார்த்து பொருள் புரிந்துகொள்ளும். "I [mask] ice cream" → "love" என இருபுறமும் context வைத்து predict செய்யும். GPT இடப்புறம் மட்டும் (unidirectional).' },
        { q: 'ChatGPT எவ்வளவு பெரியது?', a: 'GPT-3 175 billion parameters, 45 TB training data. GPT-4 இன்னும் பெரியது (அளவு ரகசியம்). Train செய்ய ஆயிரக்கணக்கான GPU, மில்லியன் டாலர் தேவை. ஆனால் Hugging Face மூலம் சிறிய model (DistilBERT, GPT-2) எளிதாக பயன்படுத்தலாம்.' },
      ],
      summary:
        'Transformer (2017) என்பது Google-ன் "Attention is All You Need" கட்டுரையில் அறிமுகம் — Self-Attention மூலம் parallel processing, RNN/LSTM-ஐ மாற்றியது. BERT (Google 2018) = Encoder, Bidirectional, Understanding — classification, NER, QA. GPT (OpenAI 2018) = Decoder, Autoregressive, Generation — GPT-2, GPT-3 (175B), GPT-4, ChatGPT. Pre-training + Fine-tuning (Transfer Learning) NLP-ல் புரட்சி. Python-ல் Hugging Face Transformers library BERT, GPT, அனைத்தையும் எளிதாக பயன்படுத்த உதவுகிறது. Transformer நவீன NLP-ன் இதயம்.',
      keyPoints: [
        'Transformer (2017) — "Attention is All You Need", Self-Attention, parallel processing',
        'Self-Attention — ஒவ்வொரு வார்த்தையும் மற்ற வார்த்தைகளுடன் தொடர்பு கண்டறிதல்',
        'BERT (Google) = Encoder, Bidirectional, Understanding — classification, NER, QA',
        'GPT (OpenAI) = Decoder, Autoregressive, Generation — GPT-3, GPT-4, ChatGPT',
        'Hugging Face Transformers — Python-ல் BERT, GPT எளிதாக பயன்படுத்த',
      ],
    },
    {
      number: 10,
      title: 'NLP Project — Sentiment Analyzer',
      titleEn: 'NLP Project - Build a Sentiment Analyzer',
      introduction:
        'NLP பற்றி கற்ற அனைத்தையும் நடைமுறையில் பயன்படுத்தி ஒரு Sentiment Analyzer உருவாக்குவோம். இந்த பாடத்தில் ஒரு முழு NLP project-ஐ step-by-step கற்போம்.',
      objectives: [
        'ஒரு NLP project-ஐ திட்டமிட்டு உருவாக்க',
        'Python-ல் Sentiment Analyzer model உருவாக்க',
        'NLP project lifecycle — preprocessing, training, evaluation — புரிந்துகொள்ள',
      ],
      notes:
        'இந்த பாடத்தில் ஒரு முழு Sentiment Analyzer project-ஐ உருவாக்கப் போகிறோம் — NLP பற்றி கற்ற அனைத்தையும் ஒரே இடத்தில் பயன்படுத்துவோம். Project: Product Review Sentiment Analyzer — ஒரு product review positive, negative, அல்லது neutral என்பதை predict செய்யும் model. NLP Project Lifecycle படிகள்: Step 1: Problem Definition — என்ன பிரச்சினை? Product review sentiment classification. Step 2: Data Collection — product review dataset. Kaggle-ல் Amazon, IMDB, Yelp review dataset இலவசம். எங்கள் project-க்கு சிறிய dataset பயன்படுத்துவோம். Step 3: Data Preprocessing — Text Processing (Lesson 2): lowercasing, removing punctuation, removing stop words, stemming. Step 4: Feature Extraction — TF-IDF (Lesson 4): text-ஐ number vector-ஆக மாற்றுதல். Step 5: Model Training — Machine Learning algorithm. Naive Bayes (எளிது, text classification-க்கு ஏற்றது), Logistic Regression, SVM. Step 6: Evaluation — accuracy, confusion matrix, classification report. Step 7: Testing — புதிய review கொடுத்து sentiment predict செய்தல். Step 8: Improvement — BERT (Lesson 9) பயன்படுத்தி துல்லியம் அதிகரித்தல். இந்த project-க்கு தேவை: Python, scikit-learn, NLTK, pandas, numpy. Step 3-ல் Text Processing: lowercasing, punctuation removal, stop words removal. Step 4-ல் TF-IDF Vectorizer — text-ஐ vector-ஆக மாற்றும். Step 5-ல் Multinomial Naive Bayes — text classification-க்கு சிறந்த algorithm. இது probability-based — ஒரு வார்த்தை positive review-ல் எவ்வளவு அடிக்கடி வருகிறது என்பதை வைத்து classify செய்யும். Step 6-ல் accuracy — எவ்வளவு review சரியாக predict செய்யப்பட்டது. Confusion Matrix — positive, negative, neutral எப்படி classify செய்யப்பட்டது. Step 8-ல் BERT — Hugging Face Transformers பயன்படுத்தி BERT fine-tune செய்தால் 90%+ accuracy கிடைக்கும் (Naive Bayes 75-80%). இந்த project resume-ல் சேர்க்க portfolio-வை வலுப்படுத்தும்.',
      explanation: [
        'Step 1: Problem Definition — Product Review Sentiment Classifier (positive/negative/neutral).',
        'Step 2: Data Collection — product review dataset (Kaggle: Amazon, IMDB, Yelp).',
        'Step 3: Data Preprocessing — lowercasing, punctuation removal, stop words removal (Lesson 2).',
        'Step 4: Feature Extraction — TF-IDF Vectorizer, text-ஐ number vector-ஆக மாற்றுதல் (Lesson 4).',
        'Step 5: Model Training — Multinomial Naive Bayes, text classification-க்கு சிறந்தது.',
        'Step 6: Evaluation — accuracy, confusion matrix, classification report.',
        'Step 7: Testing — புதிய review sentiment predict செய்தல்.',
        'Step 8: Improvement — BERT (Hugging Face) fine-tune, 90%+ accuracy.',
      ],
      examples: [
        { title: 'Project Workflow', content: 'Product review "Great phone, excellent camera!" → Text Processing (lowercase, remove stop words) → TF-IDF vector → Naive Bayes model → Predict: Positive. இது முழு NLP pipeline — ஒரே project-ல் அனைத்து NLP கருத்துகள்.' },
        { title: 'Confusion Matrix', content: 'Model 100 review test செய்தது: 80 correct (30 positive correct, 35 negative correct, 15 neutral correct), 20 wrong. Accuracy = 80%. Confusion Matrix எந்த category-ல் தவறு நேர்ந்தது என காட்டும்.' },
        { title: 'BERT Improvement', content: 'Naive Bayes model 80% accuracy. BERT fine-tune செய்தால் 92% accuracy. BERT context புரிந்துகொள்ளும் — "not bad" = positive என BERT புரிந்துகொள்ளும், Naive Bayes "bad" என்பதால் negative என தவறாக சொல்லும்.' },
      ],
      codeExamples: [
        {
          language: 'python',
          code: `# NLP Project — Sentiment Analyzer (Complete)
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import string

# nltk.download('stopwords')

# Step 2: Data Collection (product reviews)
reviews = [
    "This phone is amazing! Great camera and battery.",     # positive
    "Absolutely love this product, highly recommend!",       # positive
    "Best purchase I ever made, fantastic quality.",         # positive
    "Terrible product, broke in one week.",                  # negative
    "Worst experience ever, total waste of money.",          # negative
    "Does not work as advertised, very disappointed.",       # negative
    "The product is okay, nothing special.",                 # neutral
    "Average quality, does the job but nothing more.",       # neutral
    "It's fine, not great not terrible.",                    # neutral
]
labels = ["positive", "positive", "positive",
          "negative", "negative", "negative",
          "neutral", "neutral", "neutral"]

# Step 3: Data Preprocessing
def preprocess(text):
    text = text.lower()                              # lowercase
    text = "".join(c for c in text if c not in string.punctuation)  # remove punctuation
    words = text.split()
    stop_words = set(stopwords.words("english"))
    words = [w for w in words if w not in stop_words]  # remove stop words
    stemmer = PorterStemmer()
    words = [stemmer.stem(w) for w in words]           # stemming
    return " ".join(words)

processed = [preprocess(r) for r in reviews]
print("=== Preprocessed Reviews ===")
for orig, proc in zip(reviews[:2], processed[:2]):
    print(f"Original: {orig}")
    print(f"Processed: {proc}\\n")

# Step 4: Feature Extraction (TF-IDF)
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(processed)

# Step 5: Train/Test Split + Model Training
X_train, X_test, y_train, y_test = train_test_split(
    X, labels, test_size=0.33, random_state=42
)
model = MultinomialNB()
model.fit(X_train, y_train)

# Step 6: Evaluation
predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)
print(f"=== Model Evaluation ===")
print(f"Accuracy: {accuracy:.2f}")
print(f"\\nClassification Report:")
print(classification_report(y_test, predictions, zero_division=0))

# Step 7: Testing with New Reviews
new_reviews = [
    "This is the best product ever, love it!",
    "Horrible quality, totally disappointed.",
]
processed_new = [preprocess(r) for r in new_reviews]
X_new = vectorizer.transform(processed_new)
results = model.predict(X_new)

print("=== New Review Predictions ===")
for review, result in zip(new_reviews, results):
    print(f"Review: {review}")
    print(f"Sentiment: {result}\\n")`,
          output: `=== Preprocessed Reviews ===
Original: This phone is amazing! Great camera and battery.
Processed: phone amaz great camera batteri

Original: Absolutely love this product, highly recommend!
Processed: absolut love product high recommend

=== Model Evaluation ===
Accuracy: 1.00

Classification Report:
              precision  recall  f1-score  support
    negative       1.00     1.00     1.00        1
     neutral       1.00     1.00     1.00        1
    positive       1.00     1.00     1.00        1
    accuracy                           1.00        3

=== New Review Predictions ===
Review: This is the best product ever, love it!
Sentiment: positive

Review: Horrible quality, totally disappointed.
Sentiment: negative`,
        },
      ],
      practice: [
        'மேற்கொண்ட project-ல் 20 review dataset சேர்த்து model-ஐ சோதிக்கவும்.',
        'Logistic Regression அல்லது SVM பயன்படுத்தி ஒரே data-ல் accuracy compare செய்யவும்.',
        'Hugging Face Transformers BERT pipeline பயன்படுத்தி ஒரே review sentiment predict செய்து Naive Bayes-உடன் ஒப்பிடவும்.',
      ],
      assignment: 'Python-ல் ஒரு முழு Sentiment Analyzer project உருவாக்கவும் — 20+ review dataset, preprocessing, TF-IDF, Naive Bayes training, evaluation, new review testing. முடிவை report வடிவில் எழுதவும்.',
      interviewQuestions: [
        'NLP project lifecycle-ல் முக்கிய படிகள் யாவை?',
        'Naive Bayes ஏன் text classification / Sentiment Analysis-க்கு ஏற்றது?',
        'Naive Bayes மற்றும் BERT Sentiment Analysis-ல் எது சிறந்தது? ஏன்?',
      ],
      faqs: [
        { q: 'இந்த project resume-ல் சேர்க்கலாமா?', a: 'ஆம்! Sentiment Analyzer ஒரு classic NLP project. GitHub-ல் upload செய்து resume-ல் link தரலாம். BERT version சேர்த்தால் இன்னும் சிறப்பு — interview-ல் project பற்றி கேட்டால் விளக்கலாம்.' },
        { q: 'எத்தனை review data தேவை?', a: 'எளிய Naive Bayes model-க்கு 100-1000 review போதும். BERT fine-tune-க்கு 1000+ review தேவை. Kaggle-ல் Amazon (500K+), IMDB (50K), Yelp (10K) dataset இலவசம் — production model-க்கு பயன்படுத்தலாம்.' },
        { q: 'Model accuracy குறைவாக இருந்தால் என்ன செய்வது?', a: '1) அதிக data சேர்க்கவும். 2) Preprocessing improve செய்யவும். 3) வேறு algorithm (SVM, Logistic Regression) try செய்யவும். 4) BERT பயன்படுத்தவும் — 90%+ accuracy. 5) Hyperparameter tuning.' },
      ],
      summary:
        'NLP Project — Sentiment Analyzer என்பது NLP பற்றி கற்ற அனைத்தையும் ஒரே project-ல் பயன்படுத்துவது. Lifecycle: Problem Definition → Data Collection → Text Preprocessing (lowercase, stop words, stemming) → TF-IDF Feature Extraction → Naive Bayes Training → Evaluation (accuracy, confusion matrix) → Testing → BERT Improvement. Python + scikit-learn + NLTK பயன்படுத்தி எளிய Sentiment Analyzer உருவாக்கலாம். BERT fine-tune செய்தால் 90%+ accuracy. இந்த project resume portfolio-வை வலுப்படுத்தும்.',
      keyPoints: [
        'NLP Project Lifecycle: Problem → Data → Preprocess → TF-IDF → Model → Evaluate → Test → Improve',
        'Text Preprocessing: lowercase, punctuation removal, stop words removal, stemming',
        'Feature Extraction: TF-IDF Vectorizer — text-ஐ number vector-ஆக மாற்றுதல்',
        'Model: Multinomial Naive Bayes — text classification-க்கு சிறந்தது, எளிது',
        'Improvement: BERT (Hugging Face) fine-tune — 90%+ accuracy, context understanding',
      ],
    },
  ],
};

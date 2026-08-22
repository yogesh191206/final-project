import type { Category } from '@/types';

export const categories: Category[] = [
  {
    slug: 'tamil',
    name: 'தமிழ் கற்றல்',
    nameEn: 'Tamil Learning',
    tagline: 'தமிழ் மொழியை அடிப்படையிலிருந்து கற்றுக்கொள்ளுங்கள்',
    description: 'உயிர், மெய், எழுத்துக்கள், சொற்கள், இலக்கணம் மற்றும் கவிதை வாயிலாக தமிழ் மொழியை எளிதாகக் கற்போம்.',
    icon: 'BookOpen',
    color: 'from-orange-500 to-amber-500',
    order: 1,
  },
  {
    slug: 'coding',
    name: 'நிரலாக்கம்',
    nameEn: 'Coding',
    tagline: 'நிரலாக்க மொழிகளை தமிழில் கற்க',
    description: 'HTML, CSS, JavaScript, TypeScript, Java, Python, Git, GitHub, SQL, React — பத்து மொழிகளில் முழுமையான பாடங்கள்.',
    icon: 'Code2',
    color: 'from-blue-500 to-cyan-500',
    order: 2,
  },
  {
    slug: 'history',
    name: 'வரலாறு',
    nameEn: 'History',
    tagline: 'தமிழர் நாகரிகத்தின் பயணம்',
    description: 'பண்டைய தமிழர், சங்க காலம், சோழர், பாண்டியர், பல்லவர், சுதந்திர போராட்ட வீரர்கள், நவீன தமிழ்நாடு.',
    icon: 'Landmark',
    color: 'from-amber-600 to-yellow-600',
    order: 3,
  },
  {
    slug: 'finance',
    name: 'நிதி',
    nameEn: 'Finance',
    tagline: 'பணத்தை நிர்வகிக்கக் கற்க',
    description: 'சேமிப்பு, முதலீடு, பட்ஜெட், காப்பீடு, வரி, மியூச்சுவல் ஃபண்ட், பங்குச்சந்தை, டிஜிட்டல் கொடுக்கீடுகள்.',
    icon: 'Wallet',
    color: 'from-green-500 to-emerald-500',
    order: 4,
  },
  {
    slug: 'ai',
    name: 'செயற்கை நுண்ணறிவு',
    nameEn: 'Artificial Intelligence',
    tagline: 'AI உலகில் தமிழில் பயணம்',
    description: 'AI அடிப்படை, Prompt Engineering, ChatGPT, Claude, Gemini, Machine Learning, Deep Learning.',
    icon: 'BrainCircuit',
    color: 'from-purple-500 to-fuchsia-500',
    order: 5,
  },
  {
    slug: 'career',
    name: 'தொழில் வழிகாட்டி',
    nameEn: 'Career',
    tagline: 'வேலை வாய்ப்புக்கு தயாராக',
    description: 'ரெஸ்யூமே, இன்டர்வியூ, லிங்க்ட்இன், தொடர்பாடல், நிரலாக்க ரோட்மேப்.',
    icon: 'Briefcase',
    color: 'from-rose-500 to-pink-500',
    order: 6,
  },
  {
    slug: 'traditional',
    name: 'பாரம்பரிய அறிவு',
    nameEn: 'Traditional Knowledge',
    tagline: 'தமிழரின் பாரம்பரிய ஞானம்',
    description: 'வேளாண்மை, சித்த மருத்துவம், கோயில் கட்டிடக்கலை, தமிழ் இலக்கியம், பாரம்பரிய உணவு.',
    icon: 'Leaf',
    color: 'from-teal-500 to-green-500',
    order: 7,
  },
  {
    slug: 'quiz',
    name: 'வினாடி வினா',
    nameEn: 'Quiz',
    tagline: 'அறிவை சோதித்து மதிப்பெண் பெறுங்கள்',
    description: 'ஒவ்வொரு பாடத்திற்கும் 100 வினாக்கள் — MCQ, True/False, Fill in the Blanks.',
    icon: 'HelpCircle',
    color: 'from-indigo-500 to-blue-500',
    order: 8,
  },
  {
    slug: 'news',
    name: 'செய்திகள்',
    nameEn: 'News',
    tagline: 'கல்வி சார்ந்த புதிய செய்திகள்',
    description: 'தொழில்நுட்பம், கல்வி, தமிழ் உலகம் சார்ந்த புதிய செய்திகள் — தேடல், வடிகட்டல், புக்மார்க்.',
    icon: 'Newspaper',
    color: 'from-sky-500 to-blue-500',
    order: 9,
  },
  {
   slug: 'community',
    name: 'சமூகம்',
    nameEn: 'Community',
    tagline: 'கற்போர் சமூகத்துடன் இணையுங்கள்',
    description: 'விவாதங்கள், ப்ரொஃபைல், சாதனைகள் — ஒன்றாகக் கற்போம்.',
    icon: 'Users',
    color: 'from-violet-500 to-purple-500',
    order: 10,
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryByOrder(): Category[] {
  return [...categories].sort((a, b) => a.order - b.order);
}

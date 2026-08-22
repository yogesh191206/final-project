import type { CommunityThread } from '@/types';

export const communityThreads: CommunityThread[] = [
  { id: 't1', title: 'React-ல் useState vs useReducer எப்போ பயன்படுத்துவது?', author: 'கணேஷ்', authorRole: 'Frontend Developer', category: 'குறியீடு', replies: 24, likes: 45, createdAt: '2026-07-20', preview: 'React state management-ல் useState மற்றும் useReducer இரண்டில் எது எப்போ பயன்படுத்த வேண்டும்?' },
  { id: 't2', title: 'தமிழில் AI கற்பது எப்படி?', author: 'பார்த்தி', authorRole: 'AI Student', category: 'AI', replies: 18, likes: 32, createdAt: '2026-07-18', preview: 'AI கற்க தமிழ் வளங்கள் உள்ளதா? எந்த தளத்தை பயன்படுத்தலாம்?' },
  { id: 't3', title: 'சோழர் கால கட்டிடக்கலை பற்றி விவாதம்', author: 'மீனா', authorRole: 'History Student', category: 'வரலாறு', replies: 31, likes: 67, createdAt: '2026-07-15', preview: 'தஞ்சை பெரிய கோயில் கட்டிடக்கலை எப்படி இன்றும் வியப்பை தருகிறது?' },
  { id: 't4', title: 'SIP vs Lump sum — எது சிறந்தது?', author: 'அருண்', authorRole: 'Finance Enthusiast', category: 'நிதி', replies: 42, likes: 89, createdAt: '2026-07-12', preview: 'மியூச்சுவல் ஃபண்ட்-ல் SIP மற்றும் lump sum இரண்டில் எது சிறந்த முதலீட்டு முறை?' },
  { id: 't5', title: 'Python கற்க சிறந்த வழி?', author: 'கார்த்திக்', authorRole: 'Beginner', category: 'குறியீடு', replies: 56, likes: 112, createdAt: '2026-07-10', preview: 'Python மொழியை அடிப்படையிலிருந்து கற்க சிறந்த வழி என்ன? எந்த தளத்தை பயன்படுத்தலாம்?' },
  { id: 't6', title: 'திருக்குறள் — இன்றைய பொருத்தம்', author: 'லட்சுமி', authorRole: 'Literature Lover', category: 'பாரம்பரியம்', replies: 28, likes: 73, createdAt: '2026-07-08', preview: 'திருக்குறளின் கருத்துக்கள் இன்றைய நவீன உலகில் எவ்வளவு பொருத்தமானவை?' },
  { id: 't7', title: 'LinkedIn profile எப்படி optimize செய்வது?', author: 'சந்தியா', authorRole: 'Job Seeker', category: 'தொழில்', replies: 19, likes: 41, createdAt: '2026-07-05', preview: 'LinkedIn profile-ஐ எப்படி optimize செய்து வேலை வாய்ப்பு பெறுவது?' },
  { id: 't8', title: 'பாரம்பரிய விவசாய முறைகள்', author: 'முருகன்', authorRole: 'Farmer', category: 'பாரம்பரியம்', replies: 35, likes: 58, createdAt: '2026-07-01', preview: 'பாரம்பரிய விவசாய முறைகள் இன்று எவ்வளவு பயனுள்ளவை?' },
];

export const communityCategories = ['அனைத்தும்', 'குறியீடு', 'AI', 'வரலாறு', 'நிதி', 'தொழில்', 'பாரம்பரியம்'];

export function getThreadById(id: string): CommunityThread | undefined {
  return communityThreads.find((t) => t.id === id);
}

export const achievements = [
  { id: 'a1', name: 'முதல் பாடம்', description: 'உங்கள் முதல் பாடத்தை முடிக்க', icon: 'Award' },
  { id: 'a2', name: 'தொடர் சாதனை', description: '7 நாட்கள் streak அடைய', icon: 'Flame' },
  { id: 'a3', name: 'வினா வீரன்', description: 'முதல் quiz-ஐ முடிக்க', icon: 'Trophy' },
  { id: 'a4', name: 'பத்து பாடங்கள்', description: '10 பாடங்கள் முடிக்க', icon: 'BookOpen' },
  { id: 'a5', name: 'நூறு பாடங்கள்', description: '100 பாடங்கள் முடிக்க', icon: 'Star' },
  { id: 'a6', name: 'சமூக சேவர்', description: 'சமூகத்தில் இணைய', icon: 'Users' },
];

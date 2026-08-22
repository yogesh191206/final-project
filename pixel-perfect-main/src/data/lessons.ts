import { resumeSeed } from '@/data/seeds/resume';
import { communicationSeed } from '@/data/seeds/communication';
import { personalBrandingSeed } from '@/data/seeds/personalBranding';
import { traditionalFoodSeed } from '@/data/seeds/traditionalFood';
import { herbalPlantsSeed } from '@/data/seeds/herbalPlants';
import { waterHeritageSeed } from '@/data/seeds/waterHeritage';
import { quizMixedSeed } from '@/data/seeds/quizMixed';
import { quizDailySeed } from '@/data/seeds/quizDaily';
import { quizCurrentAffairsSeed } from '@/data/seeds/quizCurrentAffairs';
import { quizTraditionalSeed } from '@/data/seeds/quizTraditional';
import { traditionalCraftsSeed } from '@/data/seeds/traditionalCrafts';
import { traditionalArtsSeed } from '@/data/seeds/traditionalArts';
import { festivalsSeed } from '@/data/seeds/festivals';
import { agricultureSeed } from '@/data/seeds/agriculture';
import { aiEthicsSeed } from '@/data/seeds/aiEthics';
import { aiProjectsCareerSeed } from '@/data/seeds/aiProjectsCareer';
import { aiToolsSeed } from '@/data/seeds/aiTools';
import { computerVisionSeed } from '@/data/seeds/computerVision';
import { higherStudiesSeed } from '@/data/seeds/higherStudies';
import { interviewSeed } from '@/data/seeds/interview';
import { linkedinSeed } from '@/data/seeds/linkedin';
import { programmingRoadmapSeed } from '@/data/seeds/programmingRoadmap';
import { remoteWorkSeed } from '@/data/seeds/remoteWork';
import { siddhaSeed } from '@/data/seeds/siddha';
import { tamilLiteratureSeed } from '@/data/seeds/tamilLiterature';
import { templeArchitectureSeed } from '@/data/seeds/templeArchitecture';
import { internshipSeed } from '@/data/seeds/internship';
import { freelancingSeed } from '@/data/seeds/freelancing';
import type { Lesson } from '@/types';
import { realWorldExamples, lessonOverrides, lessonNotesOverrides } from '@/data/lessonEnhancements';
import { quizTamilSeed } from '@/data/seeds/quizTamil';
import { quizCodingSeed } from '@/data/seeds/quizCoding';
import { quizHistorySeed } from '@/data/seeds/quizHistory';
import { quizFinanceSeed } from '@/data/seeds/quizFinance';
import { quizAiSeed } from '@/data/seeds/quizAi';
import { quizCareerSeed } from '@/data/seeds/quizCareer';
import { aiIntroSeed } from '@/data/seeds/aiIntro';
import { machineLearningSeed } from '@/data/seeds/machineLearning';
import { deepLearningSeed } from '@/data/seeds/deepLearning';
import { generativeAiSeed } from '@/data/seeds/generativeAi';
import { promptEngineeringSeed } from '@/data/seeds/promptEngineering';
import { nlpSeed } from '@/data/seeds/nlp';
import type { CourseSeed, LessonSeed } from '@/data/lessonTypes';
import { htmlSeed } from '@/data/seeds/html';
import { cssSeed } from '@/data/seeds/css';
import { javascriptSeed } from '@/data/seeds/javascript';
import { typescriptSeed } from '@/data/seeds/typescript';
import { javaSeed } from '@/data/seeds/java';
import { pythonSeed } from '@/data/seeds/python';
import { gitSeed } from '@/data/seeds/git';
import { githubSeed } from '@/data/seeds/github';
import { sqlSeed } from '@/data/seeds/sql';
import { reactSeed } from '@/data/seeds/react';
import { tamilBasicsSeed } from '@/data/seeds/tamilBasics';
import { ancientTamilSeed } from '@/data/seeds/ancientTamil';
import { sangamSeed } from '@/data/seeds/sangam';
import { cholasSeed } from '@/data/seeds/cholas';
import { pandyasSeed } from '@/data/seeds/pandyas';
import { pallavasSeed } from '@/data/seeds/pallavas';
import { freedomFightersSeed } from '@/data/seeds/freedomFighters';
import { modernTnSeed } from '@/data/seeds/modernTn';
import { cherasSeed } from '@/data/seeds/cheras';
import { templesSeed } from '@/data/seeds/temples';
import { worldHistorySeed } from '@/data/seeds/worldHistory';
import { savingsSeed } from '@/data/seeds/savings';
import { investmentSeed } from '@/data/seeds/investment';
import { budgetSeed } from '@/data/seeds/budget';
import { insuranceSeed } from '@/data/seeds/insurance';
import { taxSeed } from '@/data/seeds/tax';
import { mutualFundsSeed } from '@/data/seeds/mutualFunds';
import { stockMarketSeed } from '@/data/seeds/stockMarket';
import { digitalPaymentsSeed } from '@/data/seeds/digitalPayments';
import { bankingAccountsSeed } from '@/data/seeds/bankingAccounts';
import { entrepreneurFinanceSeed } from '@/data/seeds/entrepreneurFinance';
import { studentCommunitiesSeed } from '@/data/seeds/studentCommunities';
import { discussionForumSeed } from '@/data/seeds/discussionForum';
import { qaForumSeed } from '@/data/seeds/qaForum';
import { studyGroupsSeed } from '@/data/seeds/studyGroups';
import { projectCollabSeed } from '@/data/seeds/projectCollab';
import { eventsCompetitionsSeed } from '@/data/seeds/eventsCompetitions';
import { jobInternshipSeed } from '@/data/seeds/jobInternship';
import { mentorGuidanceSeed } from '@/data/seeds/mentorGuidance';
import { successStoriesSeed } from '@/data/seeds/successStories';
import { announcementBoardSeed } from '@/data/seeds/announcementBoard';
import { indianNewsSeed } from '@/data/seeds/indianNews';
import { tnNewsSeed } from '@/data/seeds/tnNews';
import { worldNewsSeed } from '@/data/seeds/worldNews';
import { sciTechNewsSeed } from '@/data/seeds/sciTechNews';
import { economyNewsSeed } from '@/data/seeds/economyNews';
import { eduJobNewsSeed } from '@/data/seeds/eduJobNews';
import { sportsNewsSeed } from '@/data/seeds/sportsNews';
import { envClimateNewsSeed } from '@/data/seeds/envClimateNews';
import { healthNewsSeed } from '@/data/seeds/healthNews';
import { mediaFactcheckNewsSeed } from '@/data/seeds/mediaFactcheckNews';

// Registry of all course seeds
export const courseSeeds: Record<string, CourseSeed> = {
  'resume': resumeSeed,
  'communication': communicationSeed,
  'personal-branding': personalBrandingSeed,
  'herbal-plants': herbalPlantsSeed,
  'water-heritage': waterHeritageSeed,
  'quiz-mixed': quizMixedSeed,
  'quiz-daily': quizDailySeed,

  'quiz-current-affairs': quizCurrentAffairsSeed,
  'quiz-traditional': quizTraditionalSeed,
  'traditional-crafts': traditionalCraftsSeed,
  'traditional-arts': traditionalArtsSeed,
  'tamil-literature': tamilLiteratureSeed,
  'traditional-food': traditionalFoodSeed,
  'temple-architecture': templeArchitectureSeed,
  'programming-roadmap': programmingRoadmapSeed,
  'ai-projects-career': aiProjectsCareerSeed,
  'ai-ethics': aiEthicsSeed,
  'ai-tools': aiToolsSeed,
  'computer-vision': computerVisionSeed,
  'festivals': festivalsSeed,
  'agriculture': agricultureSeed,
  'higher-studies': higherStudiesSeed,
  'interview': interviewSeed,
  'linkedin': linkedinSeed,
  'remote-work': remoteWorkSeed,
  'siddha': siddhaSeed,
  'internship': internshipSeed,
  'freelancing': freelancingSeed,
  html: htmlSeed,
  css: cssSeed,
  javascript: javascriptSeed,
  typescript: typescriptSeed,
  java: javaSeed,
  python: pythonSeed,
  git: gitSeed,
  github: githubSeed,
  sql: sqlSeed,
  react: reactSeed,
  'tamil-basics': tamilBasicsSeed,
  'ancient-tamil': ancientTamilSeed,
  sangam: sangamSeed,
  cholas: cholasSeed,
  pandyas: pandyasSeed,
  pallavas: pallavasSeed,
  'freedom-fighters': freedomFightersSeed,
  'modern-tn': modernTnSeed,
  cheras: cherasSeed,
  temples: templesSeed,
  'world-history': worldHistorySeed,
  savings: savingsSeed,
  investment: investmentSeed,
  budget: budgetSeed,
  insurance: insuranceSeed,
  tax: taxSeed,
  'mutual-funds': mutualFundsSeed,
  'stock-market': stockMarketSeed,
  'digital-payments': digitalPaymentsSeed,
  'banking-accounts': bankingAccountsSeed,
  'entrepreneur-finance': entrepreneurFinanceSeed,
  'student-communities': studentCommunitiesSeed,
  'discussion-forum': discussionForumSeed,
  'qa-forum': qaForumSeed,
  'study-groups': studyGroupsSeed,
  'project-collab': projectCollabSeed,
  'events-competitions': eventsCompetitionsSeed,
  'job-internship': jobInternshipSeed,
  'mentor-guidance': mentorGuidanceSeed,
  'success-stories': successStoriesSeed,
  'announcement-board': announcementBoardSeed,
  'indian-news': indianNewsSeed,
  'tn-news': tnNewsSeed,
  'world-news': worldNewsSeed,
  'sci-tech-news': sciTechNewsSeed,
  'economy-news': economyNewsSeed,
  'edu-job-news': eduJobNewsSeed,
  'sports-news': sportsNewsSeed,
  'env-climate-news': envClimateNewsSeed,
  'health-news': healthNewsSeed,
  'media-factcheck-news': mediaFactcheckNewsSeed,
  'quiz-tamil': quizTamilSeed,
  'quiz-coding': quizCodingSeed,
  'quiz-history': quizHistorySeed,
  'quiz-finance': quizFinanceSeed,
  'quiz-ai': quizAiSeed,
  'quiz-career': quizCareerSeed,
  'ai-intro': aiIntroSeed,
  'machine-learning': machineLearningSeed,
  'deep-learning': deepLearningSeed,
  'generative-ai': generativeAiSeed,
  'prompt-engineering': promptEngineeringSeed,
  nlp: nlpSeed,
};

// Convert a seed into a full Lesson object
function seedToLesson(seed: LessonSeed, courseId: string): Lesson {
  return {
    id: `${courseId}-l${seed.number}`,
    courseId,
    number: seed.number,
    title: seed.title,
    titleEn: seed.titleEn,
    introduction: seed.introduction,
    objectives: seed.objectives,
    notes: seed.notes,
    explanation: seed.explanation,
    examples: seed.examples,
    codeExamples: seed.codeExamples ?? [],
    practice: seed.practice,
    assignment: seed.assignment,
    interviewQuestions: seed.interviewQuestions,
    faqs: seed.faqs,
    summary: seed.summary,
    keyPoints: seed.keyPoints,
  };
}

// Generate lessons for a course — uses seed if available, otherwise generates
export function getLessonsForCourse(courseId: string): Lesson[] {
  const seed = courseSeeds[courseId];
  const lessons = seed
    ? seed.lessons.map((s) => seedToLesson(lessonOverrides[courseId]?.[String(s.number)] ?? s, courseId))
    : generateGenericLessons(courseId);

  const extraExamples = realWorldExamples[courseId];
  const extraNotes = lessonNotesOverrides[courseId];
  if (!extraExamples && !extraNotes) return lessons;
  return lessons.map((l) => ({
    ...l,
    examples: extraExamples?.[String(l.number)] ?? l.examples,
    notes: extraNotes?.[String(l.number)] ?? l.notes,
  }));
}

export function getLesson(lessonId: string): Lesson | undefined {
  const match = /^(.*)-l(\d+)$/.exec(lessonId);
  if (!match) return undefined;
  const courseId = match[1]!;
  const lnum = match[2]!;
  const lessons = getLessonsForCourse(courseId);
  return lessons.find((l) => l.number === parseInt(lnum, 10));
}

// Generic lesson generator for courses without explicit seeds
function generateGenericLessons(courseId: string): Lesson[] {
  const titles = getLessonTitles(courseId);
  return Array.from({ length: 10 }, (_, i) => {
    const num = i + 1;
    const title = titles[i] ?? `பாடம் ${num}`;
    return {
      id: `${courseId}-l${num}`,
      courseId,
      number: num,
      title,
      titleEn: `Lesson ${num}`,
      introduction: `${title} — இந்த பாடத்தில் முக்கிய கருத்துக்களை தமிழில் கற்போம். ஒவ்வொரு பாடமும் எளிய முறையில் விளக்கப்பட்டுள்ளது.`,
      objectives: [
        `${title} அடிப்படை கருத்துக்களை புரிந்துகொள்ள`,
        'உதாரணங்கள் மூலம் பயிற்சி பெறுதல்',
        'நிஜ உலக பயன்பாடுகளை அறிதல்',
      ],
      notes: `${title} பற்றிய முழுமையான குறிப்புகள். இந்த பாடம் அடிப்படை முதல் மேம்பட்ட கருத்துக்கள் வரை உள்ளடக்கியது. ஒவ்வொரு பகுதியும் எளிய தமிழில் விளக்கப்பட்டுள்ளது, உதாரணங்களுடன்.`,
      explanation: [
        `முதலில் ${title} அடிப்படை கருத்தை புரிந்துகொள்வோம்.`,
        'அடுத்து, உதாரணங்கள் மூலம் பயன்பாட்டை காண்போம்.',
        'பிறகு, நிஜ உலக பயன்பாடுகளை விவாதிப்போம்.',
        'இறுதியாக, பயிற்சி படிவங்கள் மூலம் திறனை வளர்ப்போம்.',
      ],
      examples: [
        { title: 'நிஜ உலக உதாரணம் 1', content: 'இந்த கருத்து நம் அன்றாட வாழ்வில் எப்படி பயன்படுகிறது என காண்போம்.' },
        { title: 'நிஜ உலக உதாரணம் 2', content: 'இன்னொரு நிஜ உலக சூழலில் இதன் பயன்பாட்டை விளக்குவோம்.' },
      ],
      codeExamples: [],
      practice: [
        `இந்த பாடத்தின் கருத்துக்களை மனப்பாடம் செய்யாமல் புரிந்துகொள்ளவும்`,
        'உங்கள் சொந்த உதாரணம் ஒன்றை உருவாக்கவும்',
      ],
      assignment: `${title} பற்றி உங்கள் சொந்த வார்த்தைகளில் ஒரு சிறு கட்டுரை எழுதவும்.`,
      interviewQuestions: [
        `${title} என்றால் என்ன?`,
        `${title} பயன்பாடுகள் யாவை?`,
        `${title} முக்கியத்துவம் என்ன?`,
      ],
      faqs: [
        { q: `${title} கற்க எவ்வளவு நேரம் தேவை?`, a: 'ஒரு சில மணிநேரங்களில் அடிப்படை கற்கலாம். தேர்ச்சி பெற தொடர்ந்து பயிற்சி தேவை.' },
        { q: `${title} யாருக்கு பொருத்தமானது?`, a: 'அனைத்து நிலை கற்போருக்கும் பொருத்தமானது.' },
      ],
      summary: `${title} பாடத்தில் முக்கிய கருத்துக்களை தமிழில் கற்றோம். அடிப்படை முதல் பயன்பாடு வரை உதாரணங்களுடன் விளக்கப்பட்டது.`,
      keyPoints: [
        `${title} அடிப்படை கருத்து`,
        'உதாரணங்கள் மூலம் புரிதல்',
        'நிஜ உலக பயன்பாடு',
        'தொடர்ந்த பயிற்சி தேவை',
      ],
    };
  });
}

// Course-specific lesson titles
function getLessonTitles(courseId: string): string[] {
  const titleMap: Record<string, string[]> = {
    css: ['CSS அறிமுகம்', 'Selectors', 'Colors & Backgrounds', 'Text Styling', 'Box Model', 'Flexbox', 'Grid Layout', 'Responsive Design', 'Transitions & Animations', 'CSS மேம்பட்ட அம்சங்கள்'],
    javascript: ['JS அறிமுகம்', 'Variables & Data Types', 'Operators', 'Functions', 'Arrays', 'Objects', 'DOM Manipulation', 'Events', 'Async & Promises', 'ES6+ Features'],
    typescript: ['TS அறிமுகம்', 'Basic Types', 'Interfaces', 'Functions & Types', 'Classes', 'Generics', 'Type Assertions', 'Modules', 'Utility Types', 'TS மேம்பட்ட அம்சங்கள்'],
    java: ['Java அறிமுகம்', 'Variables & Types', 'Operators', 'Control Flow', 'Methods', 'OOP: Classes', 'OOP: Inheritance', 'Collections', 'Exceptions', 'Java மேம்பட்ட அம்சங்கள்'],
    python: ['Python அறிமுகம்', 'Variables & Types', 'Operators', 'Control Flow', 'Functions', 'Lists & Tuples', 'Dictionaries', 'File Handling', 'Modules & Packages', 'Python மேம்பட்ட அம்சங்கள்'],
    git: ['Git அறிமுகம்', 'Repository', 'Add & Commit', 'Branches', 'Merge', 'Remote Repositories', 'Pull & Push', 'Conflicts', 'Git Flow', 'Git மேம்பட்ட அம்சங்கள்'],
    github: ['GitHub அறிமுகம்', 'Repository உருவாக்கம்', 'README', 'Issues', 'Pull Requests', 'Branches & Collaboration', 'GitHub Pages', 'Actions (CI/CD)', 'GitHub Projects', 'GitHub மேம்பட்ட அம்சங்கள்'],
    sql: ['SQL அறிமுகம்', 'Database & Tables', 'SELECT', 'WHERE & Filtering', 'ORDER BY & LIMIT', 'INSERT & UPDATE', 'DELETE & TRUNCATE', 'JOINs', 'Aggregations', 'SQL மேம்பட்ட அம்சங்கள்'],
    react: ['React அறிமுகம்', 'JSX', 'Components', 'Props', 'State', 'Events', 'Hooks: useState', 'Hooks: useEffect', 'Routing', 'React மேம்பட்ட அம்சங்கள்'],
    'tamil-basics': ['உயிர் எழுத்துக்கள்', 'மெய் எழுத்துக்கள்', 'உயிர்மெய் எழுத்துக்கள்', 'சொற்களும் பொருளும்', 'இலக்கண அடிப்படை', 'வாக்கிய அமைப்பு', 'இலக்கிய வகைகள்', 'கவிதை படித்தல்', 'கட்டுரை எழுத்து', 'தமிழ் பேச்சு மொழி'],
    'ancient-tamil': ['தமிழர் தோற்றம்', 'மூவேந்தர் காலம்', 'கப்பல் கட்டுதல்', 'வர்த்தகம்', 'வேளாண்மை', 'நகரங்கள்', 'கலைகள்', 'சமயம்', 'கல்வெட்டுகள்', 'மரபுகள்'],
    sangam: ['சங்கம் என்றால் என்ன', 'முதல் சங்கம்', 'இரண்டாம் சங்கம்', 'மூன்றாம் சங்கம்', 'எட்டுத்தொகை', 'பத்துப்பாட்டு', 'பாண்டியர்', 'சோழர்', 'சேரர்', 'சங்க இலக்கிய பங்களிப்பு'],
    cholas: ['சோழர் தோற்றம்', 'விஜயாலய சோழன்', 'ராஜராஜ சோழன்', 'ராஜேந்திர சோழன்', 'கடல் வர்த்தகம்', 'நாவாய் படை', 'தஞ்சை பெரிய கோயில்', 'கங்கைகொண்ட சோழபுரம்', 'கலைகளும் கட்டிடமும்', 'சோழர் வீழ்ச்சி'],
    pandyas: ['பாண்டியர் தோற்றம்', 'மதுரை தலைநகர்', 'மாணிக்க வர்த்தகம்', 'முத்துக்கள்', 'தமிழ்ச் சங்கம்', 'பாண்டிய கலை', 'கோயில்கள்', 'கல்வெட்டுகள்', 'வர்த்தக உறவுகள்', 'பாண்டியர் வீழ்ச்சி'],
    pallavas: ['பல்லவர் தோற்றம்', 'காஞ்சிபுரம்', 'மாமல்லபுரம்', 'ரத கோயில்கள்', 'குடைவரை கோயில்கள்', 'கல்வெட்டுகள்', 'சமஸ்கிருத பங்களிப்பு', 'நரசிம்மவர்மன்', 'பல்லவ கலை', 'பல்லவர் வீழ்ச்சி'],
    'freedom-fighters': ['சுதந்திர போராட்டம் அறிமுகம்', 'வ.உ.சி', 'சுப்ரமணிய பாரதி', 'வ.உ.சி நீதிபதி', 'திலகர்', 'காமராஜர்', 'கக்கா அண்ணாத்துரை', 'மாதவையார்', 'சுதந்திர தினம்', 'நினைவுகள்'],
    'modern-tn': ['மாநில மறுசீரமைப்பு', 'திராவிட இயக்கம்', 'பெரியார்', 'அண்ணாத்துரை', 'கலைஞர்', 'தொழில்துறை வளர்ச்சி', 'கல்வி வளர்ச்சி', 'விவசாய வளர்ச்சி', 'தமிழ் மொழி இயக்கம்', 'தற்போதைய தமிழ்நாடு'],
    savings: ['சேமிப்பு அறிமுகம்', 'ஏன் சேமிக்க?', 'சேமிப்பு வகைகள்', 'வங்கி கணக்குகள்', 'வட்டி விகிதங்கள்', 'சேமிப்பு இலக்குகள்', '50/30/20 விதி', 'emergency fund', 'சேமிப்பு தவறுகள்', 'சேமிப்பு திட்டம்'],
    investment: ['முதலீடு அறிமுகம்', 'முதலீடு வகைகள்', 'ரிஸ்க் & லாபம்', 'கட்டாய முதலீடு', 'நீண்ட கால முதலீடு', 'பங்குச்சந்தை அடிப்படை', 'ரியல் எஸ்டேட்', 'தங்கம் முதலீடு', 'முதலீடு தவறுகள்', 'முதலீட்டு திட்டம்'],
    budget: ['பட்ஜெட் அறிமுகம்', 'வருமானம் கணக்கீடு', 'செலவு கணக்கீடு', 'தேவை vs விருப்பம்', 'பட்ஜெட் முறைகள்', '50/30/20 விதி', 'envelope முறை', 'பட்ஜெட் செயலி', 'பட்ஜெட் தவறுகள்', 'பட்ஜெட் திட்டம்'],
    insurance: ['காப்பீடு அறிமுகம்', 'காப்பீடு வகைகள்', 'வாழ்க்கை காப்பீடு', 'சுகாதார காப்பீடு', 'வாகன காப்பீடு', 'ப்ரீமியம் vs கவரேஜ்', 'claim செயல்முறை', 'காப்பீடு தேர்வு', 'காப்பீடு தவறுகள்', 'காப்பீடு திட்டம்'],
    tax: ['வரி அறிமுகம்', 'வரி வகைகள்', 'வருமான வரி', 'GST', 'வரி தள்ளுபடி', 'வரி திட்டமிடல்', 'ITR தாக்கல்', 'வரி சேமிப்பு', 'வரி தவறுகள்', 'வரி திட்டம்'],
    'mutual-funds': ['மியூச்சுவல் ஃபண்ட் அறிமுகம்', 'NAV', 'ஃபண்ட் வகைகள்', 'SIP', 'Lump sum', 'Equity vs Debt', 'Expense Ratio', 'ஃபண்ட் தேர்வு', 'முதலீட்டு தவறுகள்', 'முதலீட்டு திட்டம்'],
    'stock-market': ['பங்குச்சந்தை அறிமுகம்', 'NSE & BSE', 'பங்கு என்றால் என்ன', 'Demat கணக்கு', 'டிரேடிங் அடிப்படை', 'Fundamental Analysis', 'Technical Analysis', 'டிரேடிங் உத்திகள்', 'ரிஸ்க் நிர்வாகம்', 'முதலீட்டு திட்டம்'],
    'digital-payments': ['டிஜிட்டல் கொடுக்கீடு அறிமுகம்', 'UPI', 'வாலட்', 'QR Code', 'Net Banking', 'பாதுகாப்பு', 'மோசடி தடுப்பு', 'டிஜிட்டல் தவறுகள்', 'எதிர்காலம்', 'டிஜிட்டல் திட்டம்'],
    'banking-accounts': ['வங்கி அறிமுகம்', 'சேமிப்பு கணக்கு', 'நடப்பு கணக்கு', 'Fixed Deposit (FD)', 'Recurring Deposit (RD)', 'ATM & Debit Card', 'நெட் பேங்கிங்', 'வங்கி கடன் வகைகள்', 'வங்கி தவறுகள்', 'வங்கி திட்டம்'],
    'entrepreneur-finance': ['தொழில்முனைவு அறிமுகம்', 'வணிக தொடக்கம்', 'முதலீடு திட்டமிடல்', 'லாபம் & செலவு', 'சிறு வணிக கடன்', 'நிதி திட்டமிடல்', 'ரொக்கம் பாய்வு', 'வரி & இணக்கம்', 'வணிக தவறுகள்', 'வணிக வளர்ச்சி திட்டம்'],
    'ai-intro': ['AI என்றால் என்ன', 'AI வரலாறு', 'AI வகைகள்', 'ML vs AI vs DL', 'AI பயன்பாடுகள்', 'AI தொழில்நுட்பங்கள்', 'AI Limitations', 'AI எதிர்காலம்', 'AI மற்றும் மனிதன்', 'AI திட்டம்'],
    'machine-learning': ['ML அறிமுகம்', 'Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Training & Testing', 'Features & Labels', 'ML Algorithms', 'Model Evaluation', 'Overfitting & Underfitting', 'ML Project'],
    'deep-learning': ['Deep Learning அறிமுகம்', 'Neural Networks', 'Activation Functions', 'Forward & Backpropagation', 'CNN', 'RNN & LSTM', 'Transformers', 'Frameworks', 'Transfer Learning', 'DL Project'],
    'generative-ai': ['Generative AI அறிமுகம்', 'LLM அடிப்படைகள்', 'ChatGPT', 'Gemini & Claude', 'Image Generation', 'RAG', 'Fine-tuning', 'AI Agents', 'Multimodal AI', 'GenAI Project'],
    'prompt-engineering': ['Prompt Engineering அறிமுகம்', 'சரியான Prompt', 'Prompt வகைகள்', 'Context & Instructions', 'Few-shot Prompting', 'Chain of Thought', 'Prompt Templates', 'Prompt Optimization', 'பொது தவறுகள்', 'Prompt சிறந்த முறைகள்'],
    nlp: ['NLP அறிமுகம்', 'Text Processing', 'Tokenization', 'Word Embeddings', 'Sentiment Analysis', 'Machine Translation', 'Chatbots', 'Named Entity Recognition', 'Transformers in NLP', 'NLP Project'],
    'computer-vision': ['Computer Vision அறிமுகம்', 'Image Processing', 'Image Classification', 'Object Detection', 'OCR', 'Face Recognition', 'Image Segmentation', 'CNN in Vision', 'Vision Models', 'Vision Project'],
    'ai-tools': ['AI Tools அறிமுகம்', 'ChatGPT பயன்பாடு', 'Gemini பயன்பாடு', 'Claude பயன்பாடு', 'GitHub Copilot', 'Notion AI', 'AI for Writing', 'AI for Coding', 'AI Productivity Tips', 'AI Tools Comparison'],
    'ai-ethics': ['AI Ethics அறிமுகம்', 'Bias & Fairness', 'Privacy & Security', 'Transparency & Explainability', 'Accountability', 'AI Safety', 'Deepfakes & Misinformation', 'AI Regulations', 'Responsible AI Practices', 'AI Ethics Case Studies'],
    'ai-projects-career': ['AI Career அறிமுகம்', 'Beginner Projects', 'Intermediate Projects', 'Advanced Projects', 'Portfolio Building', 'Resume for AI', 'AI Interview Prep', 'AI Job Roles', 'Career Roadmap', 'AI Community & Learning'],
    resume: ['ரெஸ்யூமே அறிமுகம்', 'ரெஸ்யூமே வகைகள்', 'ரெஸ்யூமே அமைப்பு', 'Objective/Summary', 'Experience', 'Skills', 'Education', 'Projects', 'ATS Optimization', 'ரெஸ்யூமே தவறுகள்'],
    interview: ['இன்டர்வியூ அறிமுகம்', 'இன்டர்வியூ வகைகள்', 'தயாரிப்பு', 'பொது கேள்விகள்', 'Technical கேள்விகள்', 'HR கேள்விகள்', 'Behavioral கேள்விகள்', 'உடை & உடல்மொழி', 'இன்டர்வியூ தவறுகள்', 'Follow-up'],
    linkedin: ['LinkedIn அறிமுகம்', 'Profile Optimization', 'Headline', 'Summary', 'Experience', 'Skills & Endorsements', 'Network Building', 'Content Posting', 'Job Search', 'LinkedIn சிறந்த முறைகள்'],
    communication: ['தொடர்பாடல் அறிமுகம்', 'Verbal Communication', 'Non-verbal Communication', 'Written Communication', 'Listening Skills', 'Presentation Skills', 'Group Discussion', 'Email Etiquette', 'Communication தவறுகள்', 'Communication மேம்பாடு'],
    'programming-roadmap': ['டெவலப்பர் அறிமுகம்', 'Frontend Roadmap', 'Backend Roadmap', 'Full Stack', 'Database', 'DevOps', 'Mobile Development', 'AI/ML Path', 'Portfolio Building', 'Job Search'],
    agriculture: ['வேளாண்மை அறிமுகம்', 'பருவமழை', 'நில வகைகள்', 'பயிர் சுழற்சி', 'இயற்கை உரம்', 'நீர் நிர்வாகம்', 'பாரம்பரிய விதை', 'பல்லுயிர் பயிர்', 'வேளாண் தவறுகள்', 'நவீன வேளாண்மை'],
    siddha: ['சித்த மருத்துவம் அறிமுகம்', '18 சித்தர்கள்', 'வாத, பித்த, கப கோளங்கள்', 'மூலிகைகள்', 'தைலம் & லேகியம்', 'உணவு முறை', 'யோகா & பிராணாயாமம்', 'வர்ம மருத்துவம்', 'தற்காப்பு மருத்துவம்', 'சித்தா தத்துவம்'],
    'temple-architecture': ['கோயில் கட்டிடக்கலை அறிமுகம்', 'திராவிட பாணி', 'கருவறை', 'விமானம்', 'கோபுரம்', 'மண்டபம்', 'ஸ்தபதி & சிற்ப சாஸ்திரம்', 'சிற்பங்கள்', 'தள வடிவமைப்பு', 'கோயில் மரபு'],
    'tamil-literature': ['தமிழ் இலக்கியம் அறிமுகம்', 'திருக்குறள்', 'சிலப்பதிகாரம்', 'மணிமேகலை', 'பக்தி இலக்கியம்', 'தேவாரம்', 'நாலாயிர திவ்யப் பிரபந்தம்', 'காமர் & பாரதி', 'நவீன இலக்கியம்', 'இலக்கிய மரபு'],
    'traditional-food': ['பாரம்பரிய உணவு அறிமுகம்', 'சாதம் வகைகள்', 'சாம்பார் & ரசம்', 'இட்லி & தோசை', 'ஊர்காறை & ஊனம்', 'பாயசம் & இனிப்பு', 'பானீயங்கள்', 'சத்து மரபு', 'உணவு தயாரிப்பு', 'உணவு மரபு'],
  };
  return titleMap[courseId] ?? [];
}

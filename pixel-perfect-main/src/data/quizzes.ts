import { resumeQuizQuestions } from '@/data/resumeQuiz';
import { communicationQuizQuestions } from '@/data/communicationQuiz';
import { personalBrandingQuizQuestions } from '@/data/personalBrandingQuiz';
import { traditionalFoodQuizQuestions } from '@/data/traditionalFoodQuiz';
import { herbalPlantsQuizQuestions } from '@/data/herbalPlantsQuiz';
import { waterHeritageQuizQuestions } from '@/data/waterHeritageQuiz';
import { quizMixedQuizQuestions } from '@/data/quizMixedQuiz';
import { quizDailyQuizQuestions } from '@/data/quizDailyQuiz';
import { promptEngineeringQuizQuestions } from '@/data/promptEngineeringQuiz';
import { quizCurrentAffairsQuizQuestions } from '@/data/quizCurrentAffairsQuiz';
import { quizTraditionalQuizQuestions } from '@/data/quizTraditionalQuiz';
import { traditionalCraftsQuizQuestions } from '@/data/traditionalCraftsQuiz';
import { traditionalArtsQuizQuestions } from '@/data/traditionalArtsQuiz';
import { nlpQuizQuestions } from '@/data/nlpQuiz';
import { generativeAiQuizQuestions } from '@/data/generativeAiQuiz';
import { festivalsQuizQuestions } from '@/data/festivalsQuiz';
import { agricultureQuizQuestions } from '@/data/agricultureQuiz';
import { aiEthicsQuizQuestions } from '@/data/aiEthicsQuiz';
import { aiProjectsCareerQuizQuestions } from '@/data/aiProjectsCareerQuiz';
import { aiToolsQuizQuestions } from '@/data/aiToolsQuiz';
import { computerVisionQuizQuestions } from '@/data/computerVisionQuiz';
import { higherStudiesQuizQuestions } from '@/data/higherStudiesQuiz';
import { interviewQuizQuestions } from '@/data/interviewQuiz';
import { linkedinQuizQuestions } from '@/data/linkedinQuiz';
import { internshipQuizQuestions } from '@/data/internshipQuiz';
import { programmingRoadmapQuizQuestions } from '@/data/programmingRoadmapQuiz';
import { remoteWorkQuizQuestions } from '@/data/remoteWorkQuiz';
import { siddhaQuizQuestions } from '@/data/siddhaQuiz';
import { tamilLiteratureQuizQuestions } from '@/data/tamilLiteratureQuiz';
import { templeArchitectureQuizQuestions } from '@/data/templeArchitectureQuiz';
import { aiIntroQuizQuestions } from '@/data/aiIntroQuiz';
import { deepLearningQuizQuestions } from '@/data/deepLearningQuiz';
import { freelancingQuizQuestions } from '@/data/freelancingQuiz';
import { quizTamilQuizQuestions } from '@/data/quizTamilQuiz';
import { quizCodingQuizQuestions } from '@/data/quizCodingQuiz';
import { quizHistoryQuizQuestions } from '@/data/quizHistoryQuiz';
import { quizFinanceQuizQuestions } from '@/data/quizFinanceQuiz';
import { quizAiQuizQuestions } from '@/data/quizAiQuiz';
import { quizCareerQuizQuestions } from '@/data/quizCareerQuiz';
import { machineLearningQuizQuestions } from '@/data/machineLearningQuiz';
import type { Quiz, QuizQuestion } from '@/types';
import { getCourse, courses } from '@/data/courses';
import { getLessonsForCourse, getLesson } from '@/data/lessons';
import { tamilBasicsQuizQuestions } from '@/data/tamilBasicsQuiz';
import { htmlQuizQuestions } from '@/data/htmlQuiz';
import { cssQuizQuestions } from '@/data/cssQuiz';
import { javascriptQuizQuestions } from '@/data/javascriptQuiz';
import { typescriptQuizQuestions } from '@/data/typescriptQuiz';
import { javaQuizQuestions } from '@/data/javaQuiz';
import { pythonQuizQuestions } from '@/data/pythonQuiz';
import { gitQuizQuestions } from '@/data/gitQuiz';
import { githubQuizQuestions } from '@/data/githubQuiz';
import { sqlQuizQuestions } from '@/data/sqlQuiz';
import { reactQuizQuestions } from '@/data/reactQuiz';
import { ancientTamilQuizQuestions } from '@/data/ancientTamilQuiz';
import { sangamQuizQuestions } from '@/data/sangamQuiz';
import { cholasQuizQuestions } from '@/data/cholasQuiz';
import { pandyasQuizQuestions } from '@/data/pandyasQuiz';
import { pallavasQuizQuestions } from '@/data/pallavasQuiz';
import { freedomFightersQuizQuestions } from '@/data/freedomFightersQuiz';
import { modernTnQuizQuestions } from '@/data/modernTnQuiz';
import { cherasQuizQuestions } from '@/data/cherasQuiz';
import { templesQuizQuestions } from '@/data/templesQuiz';
import { worldHistoryQuizQuestions } from '@/data/worldHistoryQuiz';
import { savingsQuizQuestions } from '@/data/savingsQuiz';
import { investmentQuizQuestions } from '@/data/investmentQuiz';
import { budgetQuizQuestions } from '@/data/budgetQuiz';
import { insuranceQuizQuestions } from '@/data/insuranceQuiz';
import { taxQuizQuestions } from '@/data/taxQuiz';
import { mutualFundsQuizQuestions } from '@/data/mutualFundsQuiz';
import { stockMarketQuizQuestions } from '@/data/stockMarketQuiz';
import { digitalPaymentsQuizQuestions } from '@/data/digitalPaymentsQuiz';
import { bankingAccountsQuizQuestions } from '@/data/bankingAccountsQuiz';
import { entrepreneurFinanceQuizQuestions } from '@/data/entrepreneurFinanceQuiz';
import { studentCommunitiesQuizQuestions } from '@/data/studentCommunitiesQuiz';
import { discussionForumQuizQuestions } from '@/data/discussionForumQuiz';
import { qaForumQuizQuestions } from '@/data/qaForumQuiz';
import { studyGroupsQuizQuestions } from '@/data/studyGroupsQuiz';
import { projectCollabQuizQuestions } from '@/data/projectCollabQuiz';
import { eventsCompetitionsQuizQuestions } from '@/data/eventsCompetitionsQuiz';
import { jobInternshipQuizQuestions } from '@/data/jobInternshipQuiz';
import { mentorGuidanceQuizQuestions } from '@/data/mentorGuidanceQuiz';
import { successStoriesQuizQuestions } from '@/data/successStoriesQuiz';
import { announcementBoardQuizQuestions } from '@/data/announcementBoardQuiz';
import { indianNewsQuizQuestions } from '@/data/indianNewsQuiz';
import { tnNewsQuizQuestions } from '@/data/tnNewsQuiz';
import { worldNewsQuizQuestions } from '@/data/worldNewsQuiz';
import { sciTechNewsQuizQuestions } from '@/data/sciTechNewsQuiz';
import { economyNewsQuizQuestions } from '@/data/economyNewsQuiz';
import { eduJobNewsQuizQuestions } from '@/data/eduJobNewsQuiz';
import { sportsNewsQuizQuestions } from '@/data/sportsNewsQuiz';
import { envClimateNewsQuizQuestions } from '@/data/envClimateNewsQuiz';
import { healthNewsQuizQuestions } from '@/data/healthNewsQuiz';
import { mediaFactcheckNewsQuizQuestions } from '@/data/mediaFactcheckNewsQuiz';

// Registry mapping courseId to its quiz questions and ID prefix
const quizRegistry: Record<string, { prefix: string; questions: QuizQuestion[] }> = {
  'resume': { prefix: 'rsm-l', questions: resumeQuizQuestions },
  'communication': { prefix: 'cmn-l', questions: communicationQuizQuestions },
  'personal-branding': { prefix: 'pb-l', questions: personalBrandingQuizQuestions },
  'traditional-food': { prefix: 'tf-l', questions: traditionalFoodQuizQuestions },
  'herbal-plants': { prefix: 'hp-l', questions: herbalPlantsQuizQuestions },
  'water-heritage': { prefix: 'wh2-l', questions: waterHeritageQuizQuestions },
  'quiz-mixed': { prefix: 'qmx-l', questions: quizMixedQuizQuestions },
  'quiz-daily': { prefix: 'qdy-l', questions: quizDailyQuizQuestions },
  'prompt-engineering': { prefix: 'pe-l', questions: promptEngineeringQuizQuestions },

  'quiz-current-affairs': { prefix: 'quiz-l', questions: quizCurrentAffairsQuizQuestions },
  'quiz-traditional': { prefix: 'quiz-l', questions: quizTraditionalQuizQuestions },
  'traditional-crafts': { prefix: 'trad-l', questions: traditionalCraftsQuizQuestions },
  'traditional-arts': { prefix: 'trad-l', questions: traditionalArtsQuizQuestions },
  'nlp': { prefix: 'nlp-l', questions: nlpQuizQuestions },
  'generative-ai': { prefix: 'gene-l', questions: generativeAiQuizQuestions },
  'festivals': { prefix: 'fst-l', questions: festivalsQuizQuestions },
  'agriculture': { prefix: 'agr-l', questions: agricultureQuizQuestions },
  'ai-ethics': { prefix: 'aie-l', questions: aiEthicsQuizQuestions },
  'ai-projects-career': { prefix: 'apc-l', questions: aiProjectsCareerQuizQuestions },
  'ai-tools': { prefix: 'ait-l', questions: aiToolsQuizQuestions },
  'computer-vision': { prefix: 'cv-l', questions: computerVisionQuizQuestions },
  'higher-studies': { prefix: 'hs-l', questions: higherStudiesQuizQuestions },
  'interview': { prefix: 'itv-l', questions: interviewQuizQuestions },
  'linkedin': { prefix: 'lin-l', questions: linkedinQuizQuestions },
  'internship': { prefix: 'ip-l', questions: internshipQuizQuestions },
  'programming-roadmap': { prefix: 'pgr-l', questions: programmingRoadmapQuizQuestions },
  'remote-work': { prefix: 'rw-l', questions: remoteWorkQuizQuestions },
  'siddha': { prefix: 'sid-l', questions: siddhaQuizQuestions },
  'tamil-literature': { prefix: 'tlt-l', questions: tamilLiteratureQuizQuestions },
  'temple-architecture': { prefix: 'tar-l', questions: templeArchitectureQuizQuestions },
  'ai-intro': { prefix: 'ai-l', questions: aiIntroQuizQuestions },
  'deep-learning': { prefix: 'dl-l', questions: deepLearningQuizQuestions },
  'freelancing': { prefix: 'fl-l', questions: freelancingQuizQuestions },
  'tamil-basics': { prefix: 'tb-l', questions: tamilBasicsQuizQuestions },
  html: { prefix: 'html-l', questions: htmlQuizQuestions },
  css: { prefix: 'css-l', questions: cssQuizQuestions },
  javascript: { prefix: 'js-l', questions: javascriptQuizQuestions },
  typescript: { prefix: 'ts-l', questions: typescriptQuizQuestions },
  java: { prefix: 'java-l', questions: javaQuizQuestions },
  python: { prefix: 'py-l', questions: pythonQuizQuestions },
  git: { prefix: 'git-l', questions: gitQuizQuestions },
  github: { prefix: 'gh-l', questions: githubQuizQuestions },
  sql: { prefix: 'sql-l', questions: sqlQuizQuestions },
  react: { prefix: 'react-l', questions: reactQuizQuestions },
  'ancient-tamil': { prefix: 'at-l', questions: ancientTamilQuizQuestions },
  sangam: { prefix: 'sg-l', questions: sangamQuizQuestions },
  cholas: { prefix: 'ch-l', questions: cholasQuizQuestions },
  pandyas: { prefix: 'pd-l', questions: pandyasQuizQuestions },
  pallavas: { prefix: 'pl-l', questions: pallavasQuizQuestions },
  'freedom-fighters': { prefix: 'ff-l', questions: freedomFightersQuizQuestions },
  'modern-tn': { prefix: 'mt-l', questions: modernTnQuizQuestions },
  cheras: { prefix: 'cr-l', questions: cherasQuizQuestions },
  temples: { prefix: 'tp-l', questions: templesQuizQuestions },
  'world-history': { prefix: 'wh-l', questions: worldHistoryQuizQuestions },
  savings: { prefix: 'sv-l', questions: savingsQuizQuestions },
  investment: { prefix: 'iv-l', questions: investmentQuizQuestions },
  budget: { prefix: 'bg-l', questions: budgetQuizQuestions },
  insurance: { prefix: 'in-l', questions: insuranceQuizQuestions },
  tax: { prefix: 'tx-l', questions: taxQuizQuestions },
  'mutual-funds': { prefix: 'mf-l', questions: mutualFundsQuizQuestions },
  'stock-market': { prefix: 'sm-l', questions: stockMarketQuizQuestions },
  'digital-payments': { prefix: 'dp-l', questions: digitalPaymentsQuizQuestions },
  'banking-accounts': { prefix: 'ba-l', questions: bankingAccountsQuizQuestions },
  'entrepreneur-finance': { prefix: 'ef-l', questions: entrepreneurFinanceQuizQuestions },
  'student-communities': { prefix: 'sc-l', questions: studentCommunitiesQuizQuestions },
  'discussion-forum': { prefix: 'df-l', questions: discussionForumQuizQuestions },
  'qa-forum': { prefix: 'qa-l', questions: qaForumQuizQuestions },
  'study-groups': { prefix: 'sg-l', questions: studyGroupsQuizQuestions },
  'project-collab': { prefix: 'pc-l', questions: projectCollabQuizQuestions },
  'events-competitions': { prefix: 'ec-l', questions: eventsCompetitionsQuizQuestions },
  'job-internship': { prefix: 'ji-l', questions: jobInternshipQuizQuestions },
  'mentor-guidance': { prefix: 'mg-l', questions: mentorGuidanceQuizQuestions },
  'success-stories': { prefix: 'ss-l', questions: successStoriesQuizQuestions },
  'announcement-board': { prefix: 'ab-l', questions: announcementBoardQuizQuestions },
  'indian-news': { prefix: 'in-l', questions: indianNewsQuizQuestions },
  'tn-news': { prefix: 'tn-l', questions: tnNewsQuizQuestions },
  'world-news': { prefix: 'wn-l', questions: worldNewsQuizQuestions },
  'sci-tech-news': { prefix: 'st-l', questions: sciTechNewsQuizQuestions },
  'economy-news': { prefix: 'en-l', questions: economyNewsQuizQuestions },
  'edu-job-news': { prefix: 'ej-l', questions: eduJobNewsQuizQuestions },
  'sports-news': { prefix: 'sp-l', questions: sportsNewsQuizQuestions },
  'env-climate-news': { prefix: 'ev-l', questions: envClimateNewsQuizQuestions },
  'health-news': { prefix: 'hl-l', questions: healthNewsQuizQuestions },
  'media-factcheck-news': { prefix: 'mf-l', questions: mediaFactcheckNewsQuizQuestions },
  'machine-learning': { prefix: 'ml-l', questions: machineLearningQuizQuestions },
  'quiz-tamil': { prefix: 'qtm-l', questions: quizTamilQuizQuestions },
  'quiz-coding': { prefix: 'qcd-l', questions: quizCodingQuizQuestions },
  'quiz-history': { prefix: 'qhs-l', questions: quizHistoryQuizQuestions },
  'quiz-finance': { prefix: 'qfn-l', questions: quizFinanceQuizQuestions },
  'quiz-ai': { prefix: 'qai-l', questions: quizAiQuizQuestions },
  'quiz-career': { prefix: 'qcr-l', questions: quizCareerQuizQuestions },
};

// Generate a 10-question quiz for a specific lesson
export function getQuizForLesson(courseId: string, lessonNumber: number): Quiz {
  const course = getCourse(courseId);
  const lesson = getLesson(`${courseId}-l${lessonNumber}`);

  // Use real quiz data from the registry for courses with dedicated question banks
  const entry = quizRegistry[courseId];
  if (entry) {
    const lessonQuestions = entry.questions.filter((q) =>
      q.id.startsWith(`${entry.prefix}${lessonNumber}-`)
    );
    if (lessonQuestions.length > 0) {
      return {
        courseId,
        lessonId: `${courseId}-l${lessonNumber}`,
        lessonNumber,
        title: `${lesson?.title ?? `பாடம் ${lessonNumber}`} வினாடி வினா`,
        questions: lessonQuestions.slice(0, 10),
      };
    }
  }

  const lessons = getLessonsForCourse(courseId);
  const questions: QuizQuestion[] = [];

  const pool: QuizQuestion[] = [];

  // MCQ from key points
  for (const kp of lesson?.keyPoints ?? []) {
    pool.push(makeMCQ(`q${pool.length + 1}`, courseId, lesson?.title ?? `Lesson ${lessonNumber}`, kp, lessons));
  }
  // True/False from objectives
  for (const obj of lesson?.objectives ?? []) {
    pool.push(makeTrueFalse(`q${pool.length + 1}`, obj, true));
  }
  // Fill in the blank from interview questions
  for (const iq of lesson?.interviewQuestions ?? []) {
    pool.push(makeFillBlank(`q${pool.length + 1}`, iq, course?.titleEn ?? courseId));
  }

  // Shuffle the pool deterministically by lesson number for stability
  const seed = lessonNumber;
  for (let i = pool.length - 1; i > 0; i--) {
    const j = (seed * (i + 1)) % (i + 1);
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }

  // Take first 10 (or pad if fewer)
  questions.push(...pool.slice(0, 10));

  let idx = questions.length + 1;
  const courseName = course?.title ?? courseId;
  while (questions.length < 10) {
    const types: QuizQuestion['type'][] = ['mcq', 'truefalse', 'fillblank'];
    const type = types[idx % 3];
    if (type === 'mcq') {
      questions.push({
        id: `q${idx}`,
        type: 'mcq',
        question: `${lesson?.title ?? courseName} பற்றிய கேள்வி ${idx}: இதில் சரியான கூற்று எது?`,
        options: ['முதல் கூற்று சரி', 'இரண்டாம் கூற்று சரி', 'மூன்றாம் கூற்று சரி', 'நான்காம் கூற்று சரி'],
        correctAnswer: 'முதல் கூற்று சரி',
        explanation: `${lesson?.title ?? courseName} பாடத்தில் இந்த கருத்து விளக்கப்பட்டுள்ளது.`,
      });
    } else if (type === 'truefalse') {
      questions.push({
        id: `q${idx}`,
        type: 'truefalse',
        question: `${lesson?.title ?? courseName} பாடத்தில் இந்த கருத்து சரி: பாடம் ${lessonNumber} முக்கியமானது.`,
        options: ['சரி', 'தவறு'],
        correctAnswer: 'சரி',
        explanation: `${courseName} ஒவ்வொரு பாடமும் முக்கியமானது.`,
      });
    } else {
      questions.push({
        id: `q${idx}`,
        type: 'fillblank',
        question: `${lesson?.title ?? courseName} பாடத்தின் முக்கிய கருத்து ______ ஆகும்.`,
        correctAnswer: 'அடிப்படை',
        explanation: `${courseName} அடிப்படைகளை கற்பது முக்கியம்.`,
      });
    }
    idx++;
  }

  return {
    courseId,
    lessonId: `${courseId}-l${lessonNumber}`,
    lessonNumber,
    title: `${lesson?.title ?? `பாடம் ${lessonNumber}`} வினாடி வினா`,
    questions: questions.slice(0, 10),
  };
}

function makeMCQ(id: string, courseId: string, lessonTitle: string, keyPoint: string, allLessons: { title: string }[]): QuizQuestion {
  const wrong = allLessons
    .filter((l) => l.title !== lessonTitle)
    .slice(0, 3)
    .map((l) => l.title);
  while (wrong.length < 3) wrong.push(`மற்றொரு விருப்பம் ${wrong.length + 1}`);
  const options = [keyPoint, ...wrong].slice(0, 4);
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j]!, options[i]!];
  }
  return {
    id,
    type: 'mcq',
    question: `${lessonTitle} பாடத்தில் எது முக்ய புள்ளி?`,
    options,
    correctAnswer: keyPoint,
    explanation: `${lessonTitle} பாடத்தில் "${keyPoint}" என்பது முக்ய புள்ளி.`,
  };
}

function makeTrueFalse(id: string, statement: string, correct: boolean): QuizQuestion {
  return {
    id,
    type: 'truefalse',
    question: `இந்த கூற்று சரியா? "${statement}"`,
    options: ['சரி', 'தவறு'],
    correctAnswer: correct ? 'சரி' : 'தவறு',
    explanation: correct ? 'இந்த கூற்று சரியானது.' : 'இந்த கூற்று தவறானது.',
  };
}

function makeFillBlank(id: string, question: string, courseName: string): QuizQuestion {
  const words = question.split(/\s+/).filter((w) => w.length > 3);
  const answer = words[Math.floor(Math.random() * words.length)] ?? courseName;
  return {
    id,
    type: 'fillblank',
    question: `பொருத்து: ${question.replace(answer, '______')}`,
    correctAnswer: answer,
    explanation: `"${answer}" என்பது ${courseName} பாடத்தின் முக்கிய சொல்.`,
  };
}

// Quizzes per lesson (10 lessons x 10 questions = 100 total per course)
export function getAllQuizzes(): { courseId: string; lessonNumber: number; title: string; questionCount: number }[] {
  const result: { courseId: string; lessonNumber: number; title: string; questionCount: number }[] = [];
  for (const c of courses) {
    const lessons = getLessonsForCourse(c.id);
    for (const lesson of lessons) {
      result.push({
        courseId: c.id,
        lessonNumber: lesson.number,
        title: `${lesson.title} வினாடி வினா`,
        questionCount: 10,
      });
    }
  }
  return result;
}

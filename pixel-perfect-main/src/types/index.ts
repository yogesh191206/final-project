// Core domain types for TamilMathi

export type CategorySlug =
  | 'tamil'
  | 'coding'
  | 'history'
  | 'finance'
  | 'ai'
  | 'career'
  | 'traditional'
  | 'quiz'
  | 'news'
  | 'community';

export interface Category {
  slug: CategorySlug;
  name: string; // Tamil display name
  nameEn: string; // English name
  tagline: string; // Tamil short description
  description: string; // Tamil longer description
  icon: string; // lucide icon name
  color: string; // tailwind gradient classes
  order: number;
}

export interface Course {
  id: string; // unique slug e.g. 'html', 'sangam'
  categoryId: CategorySlug;
  title: string; // Tamil title
  titleEn: string; // English title
  description: string; // Tamil description
  icon: string; // lucide icon name
  level: 'ஆரம்பம்' | 'நடுநிலை' | 'மேம்பட்ட' | 'அனைத்து நிலைகளும்';
  durationLabel: string; // e.g. '10 பாடங்கள்'
  tags: string[];
  order: number;
}

export interface LessonSection {
  heading: string;
  body: string; // Tamil content, may include simple markdown-ish
}

export interface Lesson {
  id: string; // 'html-l1'
  courseId: string;
  number: number; // 1..N
  title: string; // Tamil
  titleEn: string; // English
  introduction: string; // Tamil
  objectives: string[]; // Tamil bullets
  notes: string; // Tamil complete notes (markdown-ish)
  explanation: string[]; // Tamil step-by-step
  examples: { title: string; content: string }[]; // real-world examples
  codeExamples: { language: string; code: string; output: string }[];
  practice: string[]; // Tamil practice tasks
  assignment: string; // Tamil assignment
  interviewQuestions: string[]; // Tamil/English mix
  faqs: { q: string; a: string }[];
  summary: string; // Tamil
  keyPoints: string[]; // Tamil bullets
}

export type QuestionType = 'mcq' | 'truefalse' | 'fillblank';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string; // Tamil
  options?: string[]; // for mcq / truefalse
  correctAnswer: string; // the exact option text or fill answer
  explanation: string; // Tamil
}

export interface Quiz {
  courseId: string;
  lessonId: string;
  lessonNumber: number;
  title: string;
  questions: QuizQuestion[];
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  body: string[];
}

export interface CommunityThread {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  category: string;
  replies: number;
  likes: number;
  createdAt: string;
  preview: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  joinedAt: string;
  bio: string;
  streak: number;
  completedLessons: string[];
  bookmarks: string[];
  achievements: string[];
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  completedAt?: string;
}

export interface CourseProgress {
  courseId: string;
  lessons: Record<string, boolean>;
  quizScore?: number;
  quizTakenAt?: string;
  lessonQuizScores?: Record<string, number>;
}

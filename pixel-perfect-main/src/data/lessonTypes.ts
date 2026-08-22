// Lesson seed: course-specific unique content for each of 10 lessons.
// The generator in lessons.ts wraps these into full Lesson objects.

export interface LessonSeed {
  number: number;
  title: string;
  titleEn: string;
  introduction: string;
  objectives: string[];
  notes: string;
  explanation: string[];
  examples: { title: string; content: string }[];
  codeExamples?: { language: string; code: string; output: string }[];
  practice: string[];
  assignment: string;
  interviewQuestions: string[];
  faqs: { q: string; a: string }[];
  summary: string;
  keyPoints: string[];
}

export interface CourseSeed {
  courseId: string;
  lessons: LessonSeed[];
}

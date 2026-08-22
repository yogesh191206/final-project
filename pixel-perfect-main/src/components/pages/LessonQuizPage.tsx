import { useParams, Link } from '@tanstack/react-router';
import { Lock, CheckCircle2, ArrowRight, Trophy, HelpCircle } from 'lucide-react';
import { getQuizForLesson } from '@/data/quizzes';
import { getCourse } from '@/data/courses';
import { getLesson } from '@/data/lessons';
import { QuizPlayer } from '@/components/QuizPlayer';
import { Breadcrumb } from '@/components/Breadcrumb';
import { useProgress } from '@/hooks/useProgress';

export function LessonQuizPage() {
  const { courseId, lessonNumber } = useParams({ from: '/course/$courseId/lesson/$lessonNumber/quiz' });
  const num = parseInt(lessonNumber, 10);
  const course = getCourse(courseId);
  const lesson = getLesson(`${courseId}-l${num}`);
  const quiz = getQuizForLesson(courseId, num);
  const { isLessonCompleted, saveLessonQuizScore, getLessonQuizScore, isQuizPassed, markLessonCompleted } = useProgress();

  if (!course || !lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">வினாடி வினா கிடைக்கவில்லை</h1>
        <Link to="/" className="btn-primary">முகப்புக்கு செல்</Link>
      </div>
    );
  }

  const lessonDone = isLessonCompleted(lesson.id);
  const previousScore = getLessonQuizScore(lesson.id);
  const passed = isQuizPassed(lesson.id);
  const totalLessons = 10;

  // Quiz is locked until the lesson is completed
  if (!lessonDone) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <Breadcrumb items={[
          { label: course.title, to: '/course/$courseId', params: { courseId } },
          { label: lesson.title, to: '/lesson/$lessonId', params: { lessonId: lesson.id } },
          { label: `வினாடி வினா ${num}` },
        ]} />

        <div className="card p-8 text-center mt-6 animate-fade-in">
          <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-ink-100 dark:bg-ink-800 text-ink-400">
            <Lock className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold mb-2">வினாடி வினா பூட்டப்பட்டுள்ளது</h1>
          <p className="text-ink-500 dark:text-ink-400 mb-6">
            பாடம் {num} முடித்த பிறகே இந்த வினாடி வினா திறக்கும்.
          </p>
          <Link to="/lesson/$lessonId" params={{ lessonId: lesson.id }} className="btn-primary">
            பாடம் {num} படிக்க
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[
        { label: course.title, to: '/course/$courseId', params: { courseId } },
        { label: lesson.title, to: '/lesson/$lessonId', params: { lessonId: lesson.id } },
        { label: `வினாடி வினா ${num}` },
      ]} />

      <div className="mt-4 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="badge bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">வினாடி வினா {num} / {totalLessons}</span>
          {passed && (
            <span className="badge bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
              <CheckCircle2 className="w-3.5 h-3.5" /> தேர்ச்சி
            </span>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">{quiz.title}</h1>
        <p className="text-ink-500 dark:text-ink-400">{quiz.questions.length} கேள்விகள்</p>
        {previousScore !== undefined && (
          <p className="text-sm text-brand-600 dark:text-brand-400 mt-1">சமீன மதிப்பெண்: {previousScore}%</p>
        )}
      </div>

      <QuizPlayer
        quiz={quiz}
        onComplete={(score) => {
          saveLessonQuizScore(lesson.id, score);
          if (score >= 60 && num < totalLessons) {
            markLessonCompleted(`${courseId}-l${num + 1}`);
          }
        }}
      />

      {/* Next step */}
      {passed && (
        <div className="card p-5 mt-6 bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800 animate-fade-in">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-green-500" />
              <div>
                <p className="font-semibold">வினாடி வினா முடிந்தது!</p>
                <p className="text-sm text-ink-500 dark:text-ink-400">
                  {num < totalLessons ? `பாடம் ${num + 1} திறக்கப்பட்டது` : 'எல்லா பாடங்களும் முடிந்தது!'}
                </p>
              </div>
            </div>
            {num < totalLessons ? (
              <Link to="/lesson/$lessonId" params={{ lessonId: `${courseId}-l${num + 1}` }} className="btn-primary">
                பாடம் {num + 1} படிக்க
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <Link to="/course/$courseId" params={{ courseId }} className="btn-primary">
                பாடநெறியை முடி
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

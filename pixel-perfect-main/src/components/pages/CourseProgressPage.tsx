import { useParams, Link } from '@tanstack/react-router';
import { Award, BarChart3, CheckCircle2, Circle, HelpCircle, Trophy } from 'lucide-react';
import { getCourse } from '@/data/courses';
import { getLessonsForCourse } from '@/data/lessons';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ProgressBar } from '@/components/ProgressBar';
import { useProgress } from '@/hooks/useProgress';

export function CourseProgressPage() {
  const { courseId } = useParams({ from: '/course/$courseId/progress' });
  const course = getCourse(courseId);
  const lessons = getLessonsForCourse(courseId);
  const { isLessonCompleted, getCourseProgress, progress, isQuizPassed, getLessonQuizScore } = useProgress();

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">பாடநெறி கிடைக்கவில்லை</h1>
        <Link to="/" className="btn-primary">முகப்புக்கு செல்</Link>
      </div>
    );
  }

  const pct = getCourseProgress(courseId, lessons.length);
  const completedCount = lessons.filter((l) => isLessonCompleted(l.id)).length;
  const quizPassedCount = lessons.filter((l) => isQuizPassed(l.id)).length;
  const avgQuizScore = (() => {
    const scores = lessons.map((l) => getLessonQuizScore(l.id)).filter((s): s is number => s !== undefined);
    return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : undefined;
  })();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[
        { label: course.title, to: '/course/$courseId', params: { courseId } },
        { label: 'முன்னேற்றம்' },
      ]} />

      <h1 className="text-2xl sm:text-3xl font-bold mt-4 mb-6 flex items-center gap-2">
        <BarChart3 className="w-7 h-7 text-brand-600 dark:text-brand-400" />
        {course.title} — முன்னேற்றம்
      </h1>

      {/* Overview cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="card p-5 text-center">
          <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{pct}%</p>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">மொத்த முன்னேற்றம்</p>
        </div>
        <div className="card p-5 text-center">
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{completedCount}/{lessons.length}</p>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">முடிந்த பாடங்கள்</p>
        </div>
        <div className="card p-5 text-center">
          <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{quizPassedCount}/{lessons.length}</p>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">வினாடி வினா தேர்ச்சி</p>
        </div>
      </div>

      <div className="mb-8">
        <ProgressBar value={pct} showLabel />
      </div>

      {/* Lesson breakdown */}
      <h2 className="font-bold text-lg mb-4">பாடங்கள் நிலை</h2>
      <div className="grid gap-2">
        {lessons.map((lesson) => {
          const done = isLessonCompleted(lesson.id);
          const passed = isQuizPassed(lesson.id);
          const score = getLessonQuizScore(lesson.id);
          return (
            <div key={lesson.id} className="card p-3 flex items-center gap-3">
              <Link to="/lesson/$lessonId" params={{ lessonId: lesson.id }} className="flex items-center gap-3 flex-1 hover:text-brand-600 dark:hover:text-brand-400 transition-colors min-w-0">
                {done ? <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> : <Circle className="w-5 h-5 text-ink-300 dark:text-ink-600 shrink-0" />}
                <span className="text-sm font-medium truncate">{lesson.title}</span>
                <span className="text-xs text-ink-400">பாடம் {lesson.number}</span>
              </Link>
              <Link to="/course/$courseId/lesson/$lessonNumber/quiz" params={{ courseId, lessonNumber: String(lesson.number) }} className={`text-xs font-medium px-2.5 py-1 rounded-md transition-colors shrink-0 ${passed ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' : done ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300' : 'bg-ink-100 dark:bg-ink-800 text-ink-400'}`}>
                {passed ? `வினா ${score}%` : done ? 'வினா' : 'பூட்டு'}
              </Link>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex gap-3">
        <Link to="/course/$courseId/quiz" params={{ courseId }} className="btn-primary">
          <Trophy className="w-5 h-5" />
          எல்லா வினாடி வினாக்களையும் பார்க்க
        </Link>
        <Link to="/course/$courseId" params={{ courseId }} className="btn-outline">
          பாடநெறிக்கு செல்
        </Link>
      </div>

      {pct === 100 && (
        <div className="mt-6 p-5 rounded-xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-amber-500" />
            <div>
              <p className="font-medium">வாழ்த்துகள்! சான்றிதழ் தயார்</p>
              <p className="text-sm text-ink-500 dark:text-ink-400">Your course certificate is ready</p>
            </div>
          </div>
          <Link to="/certificate/$courseId" params={{ courseId }} className="btn-primary">
            சான்றிதழைப் பெறு
          </Link>
        </div>
      )}
    </div>
  );
}

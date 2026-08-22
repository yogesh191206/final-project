import { useParams, Link } from '@tanstack/react-router';
import { Lock, CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';
import { getCourse } from '@/data/courses';
import { getLessonsForCourse } from '@/data/lessons';
import { Breadcrumb } from '@/components/Breadcrumb';
import { useProgress } from '@/hooks/useProgress';

export function QuizPage() {
  const { courseId } = useParams({ from: '/course/$courseId/quiz' });
  const course = getCourse(courseId);
  const lessons = getLessonsForCourse(courseId);
  const { isLessonCompleted, getLessonQuizScore, isQuizPassed } = useProgress();

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">பாடநெறி கிடைக்கவில்லை</h1>
        <Link to="/" className="btn-primary">முகப்புக்கு செல்</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[
        { label: course.title, to: '/course/$courseId', params: { courseId } },
        { label: 'வினாடி வினா' },
      ]} />

      <div className="mt-4 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">{course.title} — வினாடி வினா</h1>
            <p className="text-sm text-ink-500 dark:text-ink-400">ஒவ்வொரு பாடத்திற்கும் 10 கேள்விகள்</p>
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        {lessons.map((lesson) => {
          const lessonDone = isLessonCompleted(lesson.id);
          const score = getLessonQuizScore(lesson.id);
          const passed = isQuizPassed(lesson.id);
          return (
            <Link
              key={lesson.id}
              to="/course/$courseId/lesson/$lessonNumber/quiz"
              params={{ courseId, lessonNumber: String(lesson.number) }}
              className={`card card-hover p-4 flex items-center gap-4 group ${!lessonDone ? 'opacity-70' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                passed ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                  : lessonDone ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400'
                  : 'bg-ink-100 dark:bg-ink-800 text-ink-400'
              }`}>
                {passed ? <CheckCircle2 className="w-5 h-5" /> : !lessonDone ? <Lock className="w-5 h-5" /> : <HelpCircle className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  வினாடி வினா {lesson.number} / {lessons.length}
                </h3>
                <p className="text-sm text-ink-500 dark:text-ink-400">{lesson.title}</p>
                {score !== undefined && (
                  <p className="text-xs mt-1 font-medium text-brand-600 dark:text-brand-400">மதிப்பெண்: {score}%{passed ? ' — தேர்ச்சி' : ''}</p>
                )}
                {!lessonDone && (
                  <p className="text-xs text-ink-400 dark:text-ink-500 mt-1">பாடம் முடித்த பிறகு திறக்கும்</p>
                )}
              </div>
              <ArrowRight className="w-5 h-5 text-ink-300 dark:text-ink-600 group-hover:text-brand-500 transition-colors" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

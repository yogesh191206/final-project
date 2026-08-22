import { Link, useParams } from '@tanstack/react-router';
import { ArrowRight, BookOpen, HelpCircle, BarChart3, CheckCircle2, Circle, Lock, Trophy } from 'lucide-react';
import { getCourse } from '@/data/courses';
import { getLessonsForCourse } from '@/data/lessons';
import { getCategory } from '@/data/categories';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ProgressBar } from '@/components/ProgressBar';
import { getIcon } from '@/components/Icon';
import { useProgress } from '@/hooks/useProgress';

export function CoursePage() {
  const { courseId } = useParams({ from: '/course/$courseId/' });
  const course = getCourse(courseId);
  const lessons = getLessonsForCourse(courseId);
  const { isLessonCompleted, getCourseProgress, isQuizPassed, getLessonQuizScore } = useProgress();

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">பாடநெறி கிடைக்கவில்லை</h1>
        <Link to="/" className="btn-primary">முகப்புக்கு செல்</Link>
      </div>
    );
  }

  const category = getCategory(course.categoryId);
  const Icon = getIcon(course.icon);
  const progress = getCourseProgress(courseId, lessons.length);
  const completedCount = lessons.filter((l) => isLessonCompleted(l.id)).length;

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-ink-50 to-white dark:from-ink-900 dark:to-ink-950 border-b border-ink-200 dark:border-ink-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <Breadcrumb items={[
            { label: category?.name ?? 'பிரிவு', to: '/category/$slug', params: { slug: course.categoryId } },
            { label: course.title },
          ]} />
          <div className="flex items-start gap-4 mt-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white shrink-0">
              <Icon className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold mb-1">{course.title}</h1>
              <p className="text-ink-500 dark:text-ink-400 mb-3">{course.titleEn}</p>
              <p className="text-ink-600 dark:text-ink-300 mb-4">{course.description}</p>
              <div className="flex flex-wrap gap-2">
                <span className="badge bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">{course.level}</span>
                <span className="badge bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300">{course.durationLabel}</span>
                {course.tags.map((t) => (
                  <span key={t} className="badge bg-ink-100 dark:bg-ink-800 text-ink-500 dark:text-ink-400">#{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Progress overview */}
          <div className="mt-6 p-4 rounded-xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800">
            <ProgressBar value={progress} showLabel />
            <p className="text-sm text-ink-500 dark:text-ink-400 mt-2">{completedCount} / {lessons.length} பாடங்கள் முடிந்தது</p>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{lessons.filter((l) => isQuizPassed(l.id)).length} / {lessons.length} வினாடி வினா தேர்ச்சி</p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap gap-3 mt-4">
            <Link to="/course/$courseId/quiz" params={{ courseId }} className="btn-secondary">
              <HelpCircle className="w-5 h-5" />
              வினாடி வினா எழுது
            </Link>
            <Link to="/course/$courseId/progress" params={{ courseId }} className="btn-outline">
              <BarChart3 className="w-5 h-5" />
              முன்னேற்றம்
            </Link>
          </div>
        </div>
      </section>

      {/* Lesson list */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="section-title mb-6 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          பாடங்கள்
        </h2>
        <div className="grid gap-3">
          {lessons.map((lesson) => {
            const done = isLessonCompleted(lesson.id);
            const passed = isQuizPassed(lesson.id);
            const score = getLessonQuizScore(lesson.id);
            return (
              <div key={lesson.id} className="card p-4 flex items-center gap-4">
                <Link
                  to="/lesson/$lessonId"
                  params={{ lessonId: lesson.id }}
                  className="flex items-center gap-4 flex-1 min-w-0 group"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${done ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-ink-100 dark:bg-ink-800 text-ink-500'}`}>
                    {done ? <CheckCircle2 className="w-5 h-5" /> : <span className="font-semibold text-sm">{lesson.number}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{lesson.title}</h3>
                    <p className="text-sm text-ink-500 dark:text-ink-400">{lesson.titleEn}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-ink-300 dark:text-ink-600 group-hover:text-brand-500 transition-colors" />
                </Link>
                {/* Quiz button per lesson */}
                <Link
                  to="/course/$courseId/lesson/$lessonNumber/quiz"
                  params={{ courseId, lessonNumber: String(lesson.number) }}
                  className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    passed ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                      : done ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 hover:bg-brand-200 dark:hover:bg-brand-900/50'
                      : 'bg-ink-100 dark:bg-ink-800 text-ink-400 dark:text-ink-500 cursor-not-allowed'
                  }`}
                >
                  {passed ? <Trophy className="w-4 h-4" /> : !done ? <Lock className="w-4 h-4" /> : <HelpCircle className="w-4 h-4" />}
                  <span className="hidden sm:inline">{passed ? `${score}%` : !done ? 'பூட்டு' : 'வினா'}</span>
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import { Link } from '@tanstack/react-router';
import { Flame, BookOpen, Trophy, Bookmark, BarChart3, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';
import { useStreak } from '@/hooks/useStreak';
import { useBookmarks } from '@/hooks/useBookmarks';
import { courses } from '@/data/courses';
import { getLessonsForCourse } from '@/data/lessons';
import { getNewsById } from '@/data/news';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ProgressBar } from '@/components/ProgressBar';

export function DashboardPage() {
  const { progress, getCourseProgress } = useProgress();
  const { streak } = useStreak();
  const { bookmarks } = useBookmarks();

  const inProgressCourses = courses
    .map((c) => ({ course: c, pct: getCourseProgress(c.id, 10) }))
    .filter((x) => x.pct > 0)
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 6);

  const recentLessons = progress.completedLessons.slice(-5).reverse();
  const bookmarkedNews = bookmarks
    .map((id) => getNewsById(id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[{ label: 'முகப்பு', to: '/' }, { label: 'டாஷ்போர்டு' }]} />

      <h1 className="text-2xl sm:text-3xl font-bold mt-4 mb-6">என் டாஷ்போர்டு</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{streak}</p>
              <p className="text-sm text-ink-500 dark:text-ink-400">நாட்கள் streak</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{progress.completedLessons.length}</p>
              <p className="text-sm text-ink-500 dark:text-ink-400">முடிந்த பாடங்கள்</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{Object.keys(progress.quizScores).length + Object.keys(progress.lessonQuizScores).length}</p>
              <p className="text-sm text-ink-500 dark:text-ink-400">வினாடி வினா</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Bookmark className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{bookmarks.length}</p>
              <p className="text-sm text-ink-500 dark:text-ink-400">புக்மார்க்கள்</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* In-progress courses */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              தொடர்ந்து கற்பது
            </h2>
            {inProgressCourses.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-ink-500 dark:text-ink-400 mb-4">இன்னும் எந்த பாடநெறியும் தொடங்கவில்லை.</p>
                <Link to="/category/$slug" params={{ slug: 'coding' }} className="btn-primary">பாடநெறிகளை பார்க்க</Link>
              </div>
            ) : (
              <div className="grid gap-4">
                {inProgressCourses.map(({ course, pct }) => (
                  <Link key={course.id} to="/course/$courseId" params={{ courseId: course.id }} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{course.title}</h3>
                      <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">{pct}%</span>
                    </div>
                    <ProgressBar value={pct} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent activity */}
        <div>
          <div className="card p-6">
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              சமீன முன்னேற்றம்
            </h2>
            {recentLessons.length === 0 ? (
              <p className="text-sm text-ink-500 dark:text-ink-400">இன்னும் பாடங்கள் முடக்கப்படவில்லை.</p>
            ) : (
              <div className="space-y-3">
                {recentLessons.map((lid) => {
                  const lesson = getLessonsForCourse(/^(.*)-l\d+$/.exec(lid)?.[1] ?? '').find((l) => l.id === lid);
                  if (!lesson) return null;
                  const course = courses.find((c) => c.id === lesson.courseId);
                  return (
                    <Link key={lid} to="/lesson/$lessonId" params={{ lessonId: lid }} className="block group">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{lesson.title}</p>
                          <p className="text-xs text-ink-400">{course?.title}</p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bookmarked news */}
      {bookmarkedNews.length > 0 && (
        <div className="mt-6">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-sky-500" />
            புக்மார்க் செய்த செய்திகள்
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bookmarkedNews.map((a) => a && (
              <Link key={a.id} to="/news/$articleId" params={{ articleId: a.id }} className="card card-hover p-4 group">
                <h3 className="font-medium text-sm group-hover:text-brand-600 dark:group-hover:text-brand-400 line-clamp-2">{a.title}</h3>
                <p className="text-xs text-ink-400 mt-1">{a.category}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

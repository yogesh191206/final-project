import { Link } from '@tanstack/react-router';
import { ArrowRight, ChevronRight, Play, Flame } from 'lucide-react';
import { categories, getCategoryByOrder } from '@/data/categories';
import { courses } from '@/data/courses';
import { getIcon } from '@/components/Icon';
import { useProgress } from '@/hooks/useProgress';
import { useStreak } from '@/hooks/useStreak';
import { getLessonsForCourse } from '@/data/lessons';
import boyReading from '@/assets/boy-reading.png';

/**
 * Mobile-only home screen — app-style layout matching the TamilMathi
 * reference design. Uses the same data + routes as the desktop home page.
 */
export function MobileHome() {
  const { streak } = useStreak();
  const { getCourseProgress } = useProgress();

  const continueCourse =
    courses.find((c) => {
      const total = getLessonsForCourse(c.id).length;
      const pct = getCourseProgress(c.id, total);
      return pct > 0 && pct < 100;
    }) ?? courses.find((c) => c.id === 'python') ?? courses[0]!;
  const continueTotal = getLessonsForCourse(continueCourse.id).length;
  const continuePct = getCourseProgress(continueCourse.id, continueTotal);

  const featured = courses.filter((c) =>
    ['html', 'python', 'ai-basics', 'savings', 'cholas', 'tamil-basics'].includes(c.id),
  );

  return (
    <div className="px-4 pb-6 pt-3">
      {/* ===== Banner ===== */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-700 via-brand-600 to-sky-brand-600 p-5 text-white shadow-lift">
        <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold leading-snug">
              இன்றே கற்போம்
              <br />
              நாளை மாற்றுவோம்!
            </h2>
            <p className="mt-2 max-w-[13rem] text-xs leading-relaxed text-white/80">
              தமிழ்மதியுடன் உங்கள் அறிவு பயணத்தை தொடருங்கள்.
            </p>
            <Link
              to="/quiz"
              className="mt-3 inline-flex items-center gap-1.5 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-brand-700 active:scale-95"
            >
              தொடங்கு <ArrowRight className="h-4 w-4" />
            </Link>
            {streak > 0 && (
              <span className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-amber-200">
                <Flame className="h-3.5 w-3.5" /> {streak} நாட்கள் streak!
              </span>
            )}
          </div>
          <img
            src={boyReading}
            alt="புத்தகம் படிக்கும் மாணவன்"
            className="w-28 h-28 shrink-0 object-contain drop-shadow-lg sm:w-36 sm:h-36"
          />
        </div>
      </section>

      {/* ===== Category grid ===== */}
      <section className="mt-6">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h3 className="text-base font-bold">பிரிவுகள்</h3>
          <Link to="/quiz" className="flex items-center gap-0.5 text-xs font-semibold text-brand-600 dark:text-brand-400">
            அனைத்தையும் காண்க <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-4 gap-x-2 gap-y-4">
          {getCategoryByOrder()
            .slice(0, 8)
            .map((cat) => {
              const Icon = getIcon(cat.icon);
              return (
                <Link
                  key={cat.slug}
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  className="flex flex-col items-center gap-1.5 active:scale-95"
                >
                  <span
                    className={`grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br ${cat.color} text-white shadow-soft`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="line-clamp-2 text-center text-[10px] font-semibold leading-tight text-ink-600 dark:text-ink-300">
                    {cat.name}
                  </span>
                </Link>
              );
            })}
        </div>
      </section>

      {/* ===== Continue learning ===== */}
      <section className="mt-7">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h3 className="text-base font-bold">தொடர்ந்து படிக்கவும்</h3>
          <Link
            to="/dashboard"
            className="flex items-center gap-0.5 text-xs font-semibold text-brand-600 dark:text-brand-400"
          >
            அனைத்தையும் காண்க <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <Link
          to="/course/$courseId"
          params={{ courseId: continueCourse.id }}
          className="card flex items-center gap-3 p-3 active:scale-[0.99]"
        >
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand-600 to-sky-brand-500 text-white">
            {(() => {
              const Icon = getIcon(continueCourse.icon);
              return <Icon className="h-7 w-7" />;
            })()}
          </span>
          <span className="min-w-0 flex-1">
            <span className="mb-1 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
              {categories.find((c) => c.slug === continueCourse.categoryId)?.name ?? continueCourse.titleEn}
            </span>
            <span className="block truncate text-sm font-bold">{continueCourse.title}</span>
            <span className="mt-1.5 flex items-center gap-2">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-200 dark:bg-ink-800">
                <span className="block h-full rounded-full bg-brand-500" style={{ width: `${continuePct}%` }} />
              </span>
              <span className="shrink-0 text-[10px] font-bold text-ink-500 dark:text-ink-400">{continuePct}%</span>
            </span>
          </span>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
            <Play className="h-4 w-4 fill-current" />
          </span>
        </Link>
      </section>

      {/* ===== Featured courses ===== */}
      <section className="mt-7">
        <h3 className="mb-3 text-base font-bold">சிறப்பு பாடநெறிகள்</h3>
        <ul className="space-y-2.5">
          {featured.map((c) => {
            const Icon = getIcon(c.icon);
            return (
              <li key={c.id}>
                <Link
                  to="/course/$courseId"
                  params={{ courseId: c.id }}
                  className="card flex items-center gap-3 p-3 active:scale-[0.99]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{c.title}</span>
                    <span className="block truncate text-xs text-ink-500 dark:text-ink-400">{c.durationLabel}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-ink-400" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

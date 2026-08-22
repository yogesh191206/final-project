import { useMemo } from 'react';
import { Link, useSearch } from '@tanstack/react-router';
import { Search as SearchIcon, BookOpen, FileText } from 'lucide-react';
import { courses } from '@/data/courses';
import { getLessonsForCourse } from '@/data/lessons';
import { categories } from '@/data/categories';
import { Breadcrumb } from '@/components/Breadcrumb';
import { getIcon } from '@/components/Icon';

export function SearchPage() {
  const { q } = useSearch({ from: '/search' });
  const query = (q ?? '').toLowerCase();

  const results = useMemo(() => {
    if (!query) return { courses: [], lessons: [] };
    const matchedCourses = courses.filter((c) =>
      c.title.toLowerCase().includes(query) ||
      c.titleEn.toLowerCase().includes(query) ||
      c.description.includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(query))
    );
    const matchedLessons: { courseId: string; lessonTitle: string; lessonId: string; lessonNumber: number }[] = [];
    for (const c of courses) {
      const lessons = getLessonsForCourse(c.id);
      for (const l of lessons) {
        if (l.title.toLowerCase().includes(query) || l.titleEn.toLowerCase().includes(query) || l.introduction.includes(q)) {
          matchedLessons.push({ courseId: c.id, lessonTitle: l.title, lessonId: l.id, lessonNumber: l.number });
        }
      }
    }
    return { courses: matchedCourses, lessons: matchedLessons.slice(0, 20) };
  }, [query]);

  const total = results.courses.length + results.lessons.length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[{ label: 'முகப்பு', to: '/' }, { label: 'தேடல்' }]} />

      <h1 className="text-2xl font-bold mt-4 mb-2">தேடல் முடிவுகள்</h1>
      <p className="text-ink-500 dark:text-ink-400 mb-6">"{q}" — {total} முடிவுகள்</p>

      {total === 0 && (
        <div className="text-center py-16">
          <SearchIcon className="w-12 h-12 text-ink-300 dark:text-ink-600 mx-auto mb-4" />
          <p className="text-ink-500 dark:text-ink-400">எந்த முடிவும் கிடைக்கவில்லை.</p>
        </div>
      )}

      {results.courses.length > 0 && (
        <section className="mb-8">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            பாடநெறிகள் ({results.courses.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {results.courses.map((c) => {
              const Icon = getIcon(c.icon);
              const cat = categories.find((cat) => cat.slug === c.categoryId);
              return (
                <Link key={c.id} to="/course/$courseId" params={{ courseId: c.id }} className="card card-hover p-4 flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{c.title}</h3>
                    <p className="text-xs text-ink-400">{cat?.name}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {results.lessons.length > 0 && (
        <section>
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            பாடங்கள் ({results.lessons.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {results.lessons.map((l) => {
              const course = courses.find((c) => c.id === l.courseId);
              return (
                <Link key={l.lessonId} to="/lesson/$lessonId" params={{ lessonId: l.lessonId }} className="card card-hover p-3 flex items-center gap-3 group">
                  <span className="w-8 h-8 rounded-full bg-ink-100 dark:bg-ink-800 flex items-center justify-center text-sm font-semibold shrink-0">{l.lessonNumber}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{l.lessonTitle}</h3>
                    <p className="text-xs text-ink-400">{course?.title}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

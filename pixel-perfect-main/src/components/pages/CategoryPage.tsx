import { useState, useMemo } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { getCategory } from '@/data/categories';
import { getCoursesByCategory } from '@/data/courses';
import { CourseCard } from '@/components/CourseCard';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SearchBar } from '@/components/SearchBar';
import { FilterBar } from '@/components/FilterBar';
import { getIcon } from '@/components/Icon';

export function CategoryPage() {
  const { slug } = useParams({ from: '/category/$slug' });
  const category = getCategory(slug);
  const courses = getCoursesByCategory(slug);
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('அனைத்தும்');

  const levels = useMemo(() => {
    const set = new Set(courses.map((c) => c.level));
    return ['அனைத்தும்', ...Array.from(set)];
  }, [courses]);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchSearch = !search ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.titleEn.toLowerCase().includes(search.toLowerCase()) ||
        c.description.includes(search) ||
        c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchLevel = levelFilter === 'அனைத்தும்' || c.level === levelFilter;
      return matchSearch && matchLevel;
    });
  }, [courses, search, levelFilter]);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">பிரிவு கிடைக்கவில்லை</h1>
        <Link to="/" className="btn-primary">முகப்புக்கு செல்</Link>
      </div>
    );
  }

  const Icon = getIcon(category.icon);

  return (
    <div>
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${category.color}`}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 text-white">
          <Breadcrumb items={[{ label: 'முகப்பு', to: '/' }, { label: category.nameEn }]} />
          <div className="flex items-center gap-4 mt-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{category.name}</h1>
              <p className="text-white/80 mt-1 text-sm font-normal">{category.nameEn}</p>
            </div>
          </div>
          <p className="mt-4 text-lg text-white/90 max-w-2xl">{category.description}</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder={`${category.name} தேடுங்கள்...`} />
          </div>
        </div>
        {levels.length > 1 && (
          <div className="mb-6">
            <FilterBar options={levels} active={levelFilter} onChange={setLevelFilter} />
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-ink-500 dark:text-ink-400">எந்த பாடநெறியும் கிடைக்கவில்லை.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

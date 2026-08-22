import { useState, useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import { HelpCircle, Search as SearchIcon, ChevronRight } from 'lucide-react';
import { courses } from '@/data/courses';
import { categories } from '@/data/categories';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SearchBar } from '@/components/SearchBar';
import { FilterBar } from '@/components/FilterBar';
import { getIcon } from '@/components/Icon';

export function QuizHubPage() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('அனைத்தும்');

  const catOptions = useMemo(() => ['அனைத்தும்', ...categories.map((c) => c.nameEn)], []);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchSearch = !search ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.titleEn.toLowerCase().includes(search.toLowerCase());
      const cat = categories.find((cat) => cat.slug === c.categoryId);
      const matchCat = catFilter === 'அனைத்தும்' || cat?.nameEn === catFilter;
      return matchSearch && matchCat;
    });
  }, [search, catFilter]);

  return (
    <div>
      {/* ===== Mobile app-style categories screen ===== */}
      <div className="px-4 pb-4 pt-3 md:hidden">
        <h1 className="mb-3 text-center text-lg font-bold">பிரிவுகள்</h1>
        <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {catOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setCatFilter(opt)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                catFilter === opt
                  ? 'bg-brand-600 text-white'
                  : 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <ul className="space-y-2.5">
          {filtered.map((c) => {
            const Icon = getIcon(c.icon);
            return (
              <li key={c.id}>
                <Link
                  to="/course/$courseId/quiz"
                  params={{ courseId: c.id }}
                  className="card flex items-center gap-3 p-3 active:scale-[0.99]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand-600 to-sky-brand-500 text-white">
                    <Icon className="h-5.5 w-5.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{c.title}</span>
                    <span className="line-clamp-2 text-xs leading-snug text-ink-500 dark:text-ink-400">
                      {c.description}
                    </span>
                    <span className="mt-0.5 block text-[10px] font-semibold text-ink-400">10 கேள்விகள்</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-ink-400" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="hidden md:block">
      <section className="bg-gradient-to-br from-indigo-500 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <Breadcrumb items={[{ label: 'முகப்பு', to: '/' }, { label: 'வினாடி வினா' }]} />
          <div className="flex items-center gap-4 mt-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <HelpCircle className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">வினாடி வினா</h1>
              <p className="text-white/80 mt-1">ஒவ்வொரு பாடத்திற்கும் 10 கேள்விகள்</p>
            </div>
          </div>
          <p className="mt-4 text-lg text-white/90 max-w-2xl">MCQ, True/False, Fill in the Blanks — உடனடி மதிப்பெண், சரியான பதில், விளக்கம் மற்றும் மீண்டும் முயற்சிக்கும் வசதி.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder="பாடநெறி தேடுங்கள்..." />
          </div>
        </div>
        <div className="mb-6">
          <FilterBar options={catOptions} active={catFilter} onChange={setCatFilter} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => {
            const Icon = getIcon(c.icon);
            return (
              <Link key={c.id} to="/course/$courseId/quiz" params={{ courseId: c.id }} className="card card-hover p-5 group block">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{c.title}</h3>
                    <p className="text-xs text-ink-500 dark:text-ink-400">10 கேள்விகள்</p>
                  </div>
                </div>
                <p className="text-sm text-ink-500 dark:text-ink-400 line-clamp-2">{c.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
      </div>
    </div>
  );
}

import { useState, useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import { Newspaper, Bookmark, BookmarkCheck, Clock } from 'lucide-react';
import { newsArticles, newsCategories } from '@/data/news';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SearchBar } from '@/components/SearchBar';
import { FilterBar } from '@/components/FilterBar';
import { useBookmarks } from '@/hooks/useBookmarks';
import { formatDate } from '@/lib/storage';

export function NewsPage() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('அனைத்தும்');
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const filtered = useMemo(() => {
    return newsArticles.filter((a) => {
      const matchSearch = !search || a.title.includes(search) || a.excerpt.includes(search);
      const matchCat = catFilter === 'அனைத்தும்' || a.category === catFilter;
      return matchSearch && matchCat;
    });
  }, [search, catFilter]);

  return (
    <div>
      <section className="bg-gradient-to-br from-sky-500 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <Breadcrumb items={[{ label: 'முகப்பு', to: '/' }, { label: 'செய்திகள்' }]} />
          <div className="flex items-center gap-4 mt-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Newspaper className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">செய்திகள்</h1>
              <p className="text-white/80 mt-1">கல்வி சார்ந்த புதிய செய்திகள்</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder="செய்தி தேடுங்கள்..." />
          </div>
        </div>
        <div className="mb-6">
          <FilterBar options={newsCategories} active={catFilter} onChange={setCatFilter} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((a) => (
            <article key={a.id} className="card card-hover overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <button
                  onClick={() => toggleBookmark(a.id)}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-white/80 dark:bg-ink-900/80 backdrop-blur hover:bg-white dark:hover:bg-ink-900 transition-colors"
                  aria-label="புக்மார்க்"
                >
                  {isBookmarked(a.id) ? <BookmarkCheck className="w-5 h-5 text-brand-500" /> : <Bookmark className="w-5 h-5 text-ink-600 dark:text-ink-300" />}
                </button>
                <span className="absolute bottom-3 left-3 badge bg-brand-600 text-white">{a.category}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-ink-400 mb-2">
                  <span>{formatDate(a.date)}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{a.readTime}</span>
                </div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{a.title}</h3>
                <p className="text-sm text-ink-500 dark:text-ink-400 line-clamp-2 mb-3">{a.excerpt}</p>
                <Link to="/news/$articleId" params={{ articleId: a.id }} className="text-sm font-medium text-brand-600 dark:text-brand-400 hover:underline">
                  மேலும் படிக்க →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

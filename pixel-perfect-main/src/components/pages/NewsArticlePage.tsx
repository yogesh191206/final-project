import { useParams, Link } from '@tanstack/react-router';
import { Clock, Bookmark, BookmarkCheck, ArrowLeft } from 'lucide-react';
import { getNewsById } from '@/data/news';
import { Breadcrumb } from '@/components/Breadcrumb';
import { useBookmarks } from '@/hooks/useBookmarks';
import { formatDate } from '@/lib/storage';

export function NewsArticlePage() {
  const { articleId } = useParams({ from: '/news/$articleId' });
  const article = getNewsById(articleId);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">செய்தி கிடைக்கவில்லை</h1>
        <Link to="/news" className="btn-primary">செய்திகளுக்கு செல்</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[
        { label: 'முகப்பு', to: '/' },
        { label: 'செய்திகள்', to: '/news' },
        { label: article.category },
      ]} />

      <article className="mt-4">
        <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden mb-6">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3 text-sm text-ink-400">
            <span className="badge bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">{article.category}</span>
            <span>{formatDate(article.date)}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{article.readTime}</span>
          </div>
          <button onClick={() => toggleBookmark(article.id)} className="btn-outline text-sm">
            {isBookmarked(article.id) ? <BookmarkCheck className="w-5 h-5 text-brand-500" /> : <Bookmark className="w-5 h-5" />}
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold mb-4">{article.title}</h1>

        <div className="prose-tamil space-y-4">
          {article.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-8">
          <Link to="/news" className="btn-secondary">
            <ArrowLeft className="w-5 h-5" />
            செய்திகளுக்கு செல்
          </Link>
        </div>
      </article>
    </div>
  );
}

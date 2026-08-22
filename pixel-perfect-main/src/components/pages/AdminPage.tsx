import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { LayoutDashboard, BookOpen, HelpCircle, FolderTree, Users, ShieldAlert } from 'lucide-react';
import { categories } from '@/data/categories';
import { courses } from '@/data/courses';
import { getLessonsForCourse } from '@/data/lessons';
import { useAuth } from '@/hooks/useAuth';
import { Breadcrumb } from '@/components/Breadcrumb';
import { getIcon } from '@/components/Icon';

export function AdminPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'overview' | 'lessons' | 'quiz' | 'categories' | 'users'>('overview');

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-4">அணுகல் மறுக்கப்பட்டது</h1>
        <p className="text-ink-500 dark:text-ink-400 mb-4">நிர்வாக பலகத்தை அணுக நிர்வாக கணக்கு தேவை.</p>
        <Link to="/login" className="btn-primary">உள்நுழையவும்</Link>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'மேலோட்டம்', icon: LayoutDashboard },
    { id: 'lessons', label: 'பாடங்கள்', icon: BookOpen },
    { id: 'quiz', label: 'வினாடி வினா', icon: HelpCircle },
    { id: 'categories', label: 'பிரிவுகள்', icon: FolderTree },
    { id: 'users', label: 'பயனர்கள்', icon: Users },
  ] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[{ label: 'முகப்பு', to: '/' }, { label: 'நிர்வாகம்' }]} />

      <h1 className="text-2xl sm:text-3xl font-bold mt-4 mb-6">நிர்வாக பலகம்</h1>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                tab === t.id ? 'bg-brand-600 text-white' : 'bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300 hover:bg-ink-200 dark:hover:bg-ink-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card p-5">
            <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{categories.length}</p>
            <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">பிரிவுகள்</p>
          </div>
          <div className="card p-5">
            <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{courses.length}</p>
            <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">பாடநெறிகள்</p>
          </div>
          <div className="card p-5">
            <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{courses.length * 10}</p>
            <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">பாடங்கள்</p>
          </div>
          <div className="card p-5">
            <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{courses.length * 100}</p>
            <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">வினாக்கள்</p>
          </div>
        </div>
      )}

      {/* Lessons management */}
      {tab === 'lessons' && (
        <div className="card p-6">
          <h2 className="font-bold text-lg mb-4">பாடங்கள் மேலாண்மை</h2>
          <div className="space-y-4">
            {courses.slice(0, 20).map((c) => {
              const lessons = getLessonsForCourse(c.id);
              return (
                <div key={c.id} className="border border-ink-200 dark:border-ink-800 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{c.title}</h3>
                    <span className="text-sm text-ink-400">{lessons.length} பாடங்கள்</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {lessons.map((l) => (
                      <Link key={l.id} to="/lesson/$lessonId" params={{ lessonId: l.id }} className="badge bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300 hover:bg-brand-100 dark:hover:bg-brand-900/30 transition-colors">
                        {l.number}. {l.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quiz management */}
      {tab === 'quiz' && (
        <div className="card p-6">
          <h2 className="font-bold text-lg mb-4">வினாடி வினா மேலாண்மை</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((c) => (
              <Link key={c.id} to="/course/$courseId/quiz" params={{ courseId: c.id }} className="border border-ink-200 dark:border-ink-800 rounded-xl p-4 hover:border-brand-300 dark:hover:border-brand-700 transition-colors">
                <h3 className="font-semibold mb-1">{c.title}</h3>
                <p className="text-sm text-ink-400">100 கேள்விகள்</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Categories management */}
      {tab === 'categories' && (
        <div className="card p-6">
          <h2 className="font-bold text-lg mb-4">பிரிவுகள் மேலாண்மை</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const Icon = getIcon(cat.icon);
              const count = courses.filter((c) => c.categoryId === cat.slug).length;
              return (
                <Link key={cat.slug} to="/category/$slug" params={{ slug: cat.slug }} className="border border-ink-200 dark:border-ink-800 rounded-xl p-4 hover:border-brand-300 dark:hover:border-brand-700 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold leading-tight">{cat.name}</h3>
                      <p className="text-xs text-ink-400 dark:text-ink-500 font-normal">{cat.nameEn}</p>
                      <p className="text-xs text-ink-400 mt-1">{count} பாடநெறிகள்</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Users management */}
      {tab === 'users' && (
        <div className="card p-6">
          <h2 className="font-bold text-lg mb-4">பயனர்கள் மேலாண்மை</h2>
          <p className="text-sm text-ink-500 dark:text-ink-400 mb-4">பதிவு செய்த பயனர்கள் இங்கே காட்டப்படுவார்கள்.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-200 dark:border-ink-800 text-left">
                  <th className="py-2 pr-4">பெயர்</th>
                  <th className="py-2 pr-4">மின்னஞ்சல்</th>
                  <th className="py-2">பங்கு</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink-100 dark:border-ink-900">
                  <td className="py-3 pr-4 font-medium">{user.name}</td>
                  <td className="py-3 pr-4 text-ink-500 dark:text-ink-400">{user.email}</td>
                  <td className="py-3"><span className="badge bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">நிர்வாகம்</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

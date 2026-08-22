import { useState, useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import { Users, MessageCircle, Heart, Reply, Plus, Trophy, Award, Flame, Star, BookOpen } from 'lucide-react';
import { communityThreads, communityCategories, achievements } from '@/data/community';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SearchBar } from '@/components/SearchBar';
import { FilterBar } from '@/components/FilterBar';
import { getIcon } from '@/components/Icon';
import { useAuth } from '@/hooks/useAuth';
import { useProgress } from '@/hooks/useProgress';
import { useStreak } from '@/hooks/useStreak';
import { formatDate } from '@/lib/storage';

export function CommunityPage() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('அனைத்தும்');
  const [tab, setTab] = useState<'discussions' | 'profile' | 'achievements'>('discussions');
  const { user } = useAuth();
  const { progress } = useProgress();
  const { streak } = useStreak();

  const filtered = useMemo(() => {
    return communityThreads.filter((t) => {
      const matchSearch = !search || t.title.includes(search) || t.preview.includes(search);
      const matchCat = catFilter === 'அனைத்தும்' || t.category === catFilter;
      return matchSearch && matchCat;
    });
  }, [search, catFilter]);

  return (
    <div>
      <section className="bg-gradient-to-br from-violet-500 to-purple-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <Breadcrumb items={[{ label: 'முகப்பு', to: '/' }, { label: 'சமூகம்' }]} />
          <div className="flex items-center gap-4 mt-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">சமூகம்</h1>
              <p className="text-white/80 mt-1">கற்போர் சமூகத்துடன் இணையுங்கள்</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="flex gap-2 border-b border-ink-200 dark:border-ink-800">
          {[
            { id: 'discussions', label: 'விவாதங்கள்', icon: MessageCircle },
            { id: 'profile', label: 'ப்ரொஃபைல்', icon: Users },
            { id: 'achievements', label: 'சாதனைகள்', icon: Trophy },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as typeof tab)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  tab === t.id
                    ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                    : 'border-transparent text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {tab === 'discussions' && (
          <div>
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <SearchBar value={search} onChange={setSearch} placeholder="விவாதம் தேடுங்கள்..." />
              </div>
              <button className="btn-primary shrink-0">
                <Plus className="w-5 h-5" />
                புதிய விவாதம்
              </button>
            </div>
            <div className="mb-6">
              <FilterBar options={communityCategories} active={catFilter} onChange={setCatFilter} />
            </div>
            <div className="grid gap-4">
              {filtered.map((t) => (
                <div key={t.id} className="card card-hover p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-semibold shrink-0">
                      {t.author[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="badge bg-ink-100 dark:bg-ink-800 text-ink-500 dark:text-ink-400">{t.category}</span>
                        <span className="text-sm text-ink-400">{formatDate(t.createdAt)}</span>
                      </div>
                      <h3 className="font-semibold text-lg mb-1 hover:text-brand-600 dark:hover:text-brand-400 cursor-pointer">{t.title}</h3>
                      <p className="text-sm text-ink-500 dark:text-ink-400 mb-3">{t.preview}</p>
                      <div className="flex items-center gap-4 text-sm text-ink-400">
                        <span className="flex items-center gap-1"><Heart className="w-4 h-4" />{t.likes}</span>
                        <span className="flex items-center gap-1"><Reply className="w-4 h-4" />{t.replies} பதில்கள்</span>
                        <span>எழுதியவர்: {t.author}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'profile' && (
          <div className="max-w-2xl mx-auto">
            <div className="card p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center text-2xl font-bold">
                  {(user?.name ?? 'வ')[0]}
                </div>
                <div>
                  <h2 className="text-xl font-bold">{user?.name ?? 'பயனர்'}</h2>
                  <p className="text-ink-500 dark:text-ink-400">{user?.email ?? 'பதிவு செய்யவும்'}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 rounded-xl bg-ink-50 dark:bg-ink-900">
                  <Flame className="w-6 h-6 text-brand-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold">{streak}</p>
                  <p className="text-xs text-ink-400">நாட்கள் streak</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-ink-50 dark:bg-ink-900">
                  <BookOpen className="w-6 h-6 text-green-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold">{progress.completedLessons.length}</p>
                  <p className="text-xs text-ink-400">முடிந்த பாடங்கள்</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-ink-50 dark:bg-ink-900">
                  <Trophy className="w-6 h-6 text-amber-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold">{Object.keys(progress.quizScores).length + Object.keys(progress.lessonQuizScores).length}</p>
                  <p className="text-xs text-ink-400">வினாடி வினா</p>
                </div>
              </div>
              {!user && (
                <div className="text-center">
                  <Link to="/signup" className="btn-primary">பதிவு செய்யுங்கள்</Link>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'achievements' && (
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {achievements.map((a) => {
                const Icon = getIcon(a.icon);
                const earned =
                  (a.id === 'a1' && progress.completedLessons.length >= 1) ||
                  (a.id === 'a2' && streak >= 7) ||
                  (a.id === 'a3' && (Object.keys(progress.quizScores).length + Object.keys(progress.lessonQuizScores).length) >= 1) ||
                  (a.id === 'a4' && progress.completedLessons.length >= 10) ||
                  (a.id === 'a5' && progress.completedLessons.length >= 100) ||
                  (a.id === 'a6' && !!user);
                return (
                  <div key={a.id} className={`card p-5 flex items-center gap-4 ${earned ? 'border-brand-300 dark:border-brand-700' : 'opacity-50'}`}>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${earned ? 'bg-gradient-to-br from-brand-500 to-brand-700 text-white' : 'bg-ink-100 dark:bg-ink-800 text-ink-400'}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{a.name}</h3>
                      <p className="text-sm text-ink-500 dark:text-ink-400">{a.description}</p>
                      {earned && <span className="text-xs text-brand-600 dark:text-brand-400 font-medium">சாதிக்கப்பட்டது!</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

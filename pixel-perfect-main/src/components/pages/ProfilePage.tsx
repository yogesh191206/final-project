import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { User, Mail, Save, Flame, BookOpen, Trophy } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useProgress } from '@/hooks/useProgress';
import { useStreak } from '@/hooks/useStreak';
import { Breadcrumb } from '@/components/Breadcrumb';

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { progress } = useProgress();
  const { streak } = useStreak();
  const [name, setName] = useState(user?.name ?? '');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[{ label: 'முகப்பு', to: '/' }, { label: 'ப்ரொஃபைல்' }]} />

      <div className="flex items-center gap-4 mt-4 mb-8">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center text-3xl font-bold">
          {(user?.name ?? 'வ')[0]}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{user?.name ?? 'பயனர்'}</h1>
          <p className="text-ink-500 dark:text-ink-400">{user?.email ?? 'பதிவு செய்யவும்'}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card p-4 text-center">
          <Flame className="w-6 h-6 text-brand-500 mx-auto mb-1" />
          <p className="text-xl font-bold">{streak}</p>
          <p className="text-xs text-ink-400">streak</p>
        </div>
        <div className="card p-4 text-center">
          <BookOpen className="w-6 h-6 text-green-500 mx-auto mb-1" />
          <p className="text-xl font-bold">{progress.completedLessons.length}</p>
          <p className="text-xs text-ink-400">பாடங்கள்</p>
        </div>
        <div className="card p-4 text-center">
          <Trophy className="w-6 h-6 text-amber-500 mx-auto mb-1" />
          <p className="text-xl font-bold">{Object.keys(progress.quizScores).length + Object.keys(progress.lessonQuizScores).length}</p>
          <p className="text-xs text-ink-400">வினாடி வினா</p>
        </div>
      </div>

      {/* Edit form */}
      {user && (
        <form onSubmit={handleSave} className="card p-6 space-y-4">
          <h2 className="font-bold text-lg mb-2">ப்ரொஃபைல் திருத்தம்</h2>
          <div>
            <label className="block text-sm font-medium mb-1.5">பெயர்</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input pl-11" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">மின்னஞ்சல்</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input type="email" value={user.email} disabled className="input pl-11 opacity-60" />
            </div>
          </div>
          <button type="submit" className="btn-primary">
            <Save className="w-5 h-5" />
            சேமி
          </button>
          {saved && <p className="text-sm text-green-600 dark:text-green-400">சேமிக்கப்பட்டது!</p>}
        </form>
      )}

      {!user && (
        <div className="card p-6 text-center">
          <p className="text-ink-500 dark:text-ink-400 mb-4">ப்ரொஃபைல் பார்க்க உள்நுழையவும்.</p>
          <Link to="/login" className="btn-primary">உள்நுழையவும்</Link>
        </div>
      )}
    </div>
  );
}

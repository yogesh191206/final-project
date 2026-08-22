import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Logo } from '@/components/Logo';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (result.ok) navigate({ to: '/dashboard' });
    else setError(result.error ?? 'பிழை ஏற்பட்டது');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo showText={false} className="justify-center mb-4 scale-150 mb-6" />
          <h1 className="text-2xl font-bold">உள்நுழையவும்</h1>
          <p className="text-sm text-ink-400 dark:text-ink-500">Sign in</p>
          <p className="text-ink-500 dark:text-ink-400 mt-1">தமிழ்மதி கணக்கிற்கு உள்நுழையுங்கள்</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-1.5">மின்னஞ்சல் <span className="text-xs font-normal text-ink-400">Email</span></label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input pl-11" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">கடவுச்சொல் <span className="text-xs font-normal text-ink-400">Password</span></label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="input pl-11" placeholder="••••••••" />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">உள்நுழை <span className="text-xs font-normal opacity-80">Sign in</span></button>
          <div className="text-center text-sm">
            <Link to="/forgot-password" className="text-brand-600 dark:text-brand-400 hover:underline">கடவுச்சொல் மறந்தீர்களா? <span className="text-xs text-ink-400">Forgot password?</span></Link>
          </div>
        </form>

        <p className="text-center text-sm mt-4 text-ink-500 dark:text-ink-400">
          கணக்கு இல்லையா? <Link to="/signup" className="text-brand-600 dark:text-brand-400 hover:underline font-medium">பதிவு செய்யுங்கள் <span className="text-xs font-normal text-ink-400">Sign up</span></Link>
        </p>

        <div className="mt-6 p-3 rounded-lg bg-ink-100 dark:bg-ink-900 text-xs text-ink-500 dark:text-ink-400 text-center">
          நிர்வாக கணக்கு: admin@tamilmathi.com / admin123
        </div>
      </div>
    </div>
  );
}

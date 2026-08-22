import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { User, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Logo } from '@/components/Logo';

export function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('கடவுச்சொல் குறைந்தது 6 எழுத்துக்கள் இருக்க வேண்டும்.');
      return;
    }
    const result = signup(name, email, password);
    if (result.ok) navigate({ to: '/dashboard' });
    else setError(result.error ?? 'பிழை ஏற்பட்டது');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo showText={false} className="justify-center scale-150 mb-6" />
          <h1 className="text-2xl font-bold">பதிவு செய்யுங்கள்</h1>
          <p className="text-sm text-ink-400 dark:text-ink-500">Create your account</p>
          <p className="text-ink-500 dark:text-ink-400 mt-1">தமிழ்மதியில் இணைந்து கற்க தொடங்குங்கள்</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-1.5">பெயர் <span className="text-xs font-normal text-ink-400">Name</span></label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="input pl-11" placeholder="உங்கள் பெயர்" />
            </div>
          </div>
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
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="input pl-11" placeholder="குறைந்தது 6 எழுத்துக்கள்" />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">பதிவு செய் <span className="text-xs font-normal opacity-80">Sign up</span></button>
        </form>

        <p className="text-center text-sm mt-4 text-ink-500 dark:text-ink-400">
          ஏற்கனவே கணக்கு உள்ளதா? <Link to="/login" className="text-brand-600 dark:text-brand-400 hover:underline font-medium">உள்நுழையுங்கள் <span className="text-xs font-normal text-ink-400">Sign in</span></Link>
        </p>
      </div>
    </div>
  );
}

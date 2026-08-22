import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Mail, CheckCircle2 } from 'lucide-react';
import { Logo } from '@/components/Logo';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo showText={false} className="justify-center scale-150 mb-6" />
          <h1 className="text-2xl font-bold">கடவுச்சொல் மறந்தீர்களா?</h1>
          <p className="text-ink-500 dark:text-ink-400 mt-1">உங்கள் மின்னஞ்சலை உள்ளிடவும்</p>
        </div>

        {sent ? (
          <div className="card p-6 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <p className="font-semibold mb-2">மின்னஞ்சல் அனுப்பப்பட்டது!</p>
            <p className="text-sm text-ink-500 dark:text-ink-400 mb-4">{email} முகவரிக்கு கடவுச்சொல் மீட்டெடுப்பு இணைப்பு அனுப்பப்பட்டது.</p>
            <Link to="/login" className="btn-primary">உள்நுழையவும்</Link>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="card p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">மின்னஞ்சல்</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input pl-11" placeholder="you@example.com" />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full">மீட்டெடுப்பு இணைப்பு அனுப்பு</button>
          </form>
        )}

        <p className="text-center text-sm mt-4 text-ink-500 dark:text-ink-400">
          <Link to="/login" className="text-brand-600 dark:text-brand-400 hover:underline font-medium">உள்நுழையவும்</Link>
        </p>
      </div>
    </div>
  );
}

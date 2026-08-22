import { Link } from '@tanstack/react-router';
import { Github, Mail, Heart } from 'lucide-react';
import { categories } from '@/data/categories';
import { Logo } from '@/components/Logo';

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-ink-200/70 bg-white dark:border-ink-800 dark:bg-ink-950">
      <div className="pointer-events-none absolute -top-24 left-1/3 h-56 w-56 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-ink-400">
              தமிழில் கற்பதற்கான நவீன தளம். நிரலாக்கம், வரலாறு, நிதி, AI, தொழில், சமூகம் மற்றும்
              செய்திகள் — அனைத்தும் இலவசம்.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href="#"
                className="grid h-10 w-10 place-items-center rounded-2xl bg-ink-100 text-ink-600 transition-all hover:bg-brand-600 hover:text-white dark:bg-ink-800 dark:text-ink-300"
                aria-label="GitHub"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a
                href="#"
                className="grid h-10 w-10 place-items-center rounded-2xl bg-ink-100 text-ink-600 transition-all hover:bg-brand-600 hover:text-white dark:bg-ink-800 dark:text-ink-300"
                aria-label="Email"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-ink-100">பிரிவுகள்</h3>
            <ul className="space-y-2.5">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to="/category/$slug"
                    params={{ slug: cat.slug }}
                    className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-ink-100">தளம்</h3>
            <ul className="space-y-2.5">
              <li><Link to="/dashboard" className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400">டாஷ்போர்டு</Link></li>
              <li><Link to="/quiz" className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400">வினாடி வினா</Link></li>
              <li><Link to="/news" className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400">செய்திகள்</Link></li>
              <li><Link to="/community" className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400">சமூகம்</Link></li>
              <li><Link to="/profile" className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400">சுயவிவரம்</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink-200 pt-6 dark:border-ink-800 sm:flex-row">
          <p className="text-sm text-ink-400">© {new Date().getFullYear()} தமிழ்மதி — TamilMathi</p>
          <p className="flex items-center gap-1.5 text-sm text-ink-400">
            தமிழுக்காக <Heart className="h-4 w-4 fill-current text-danger-500" /> உடன் உருவாக்கப்பட்டது
          </p>
        </div>
      </div>
    </footer>
  );
}

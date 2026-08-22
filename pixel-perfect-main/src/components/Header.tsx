import { Link, useNavigate } from '@tanstack/react-router';
import { Moon, Sun, Menu, X, Search, LayoutDashboard, LogOut, UserPlus, LogIn, Bell, User } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { categories } from '@/data/categories';
import { Logo } from '@/components/Logo';
import logoUrl from '@/assets/tamilmathi-logo.png';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate({ to: '/search', search: { q: query } });
      setSearchOpen(false);
      setMobileOpen(false);
      setQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 glass border-x-0 border-t-0 border-b border-ink-200/70 dark:border-ink-700/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* ===== Mobile app-style header (matches TamilMathi app design) ===== */}
        <div className="md:hidden">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 py-2.5">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="grid h-10 w-10 place-items-center rounded-xl text-ink-700 active:scale-95 dark:text-ink-200"
              aria-label="மெனு"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            <Link to="/" className="flex min-w-0 items-center gap-2">
              <img
                src={logoUrl}
                alt="TamilMathi"
                className="aspect-square h-9 w-9 shrink-0 rounded-full bg-white object-contain ring-1 ring-brand-200/70 dark:ring-brand-500/30"
              />
              <span className="min-w-0">
                <span className="block truncate text-lg font-bold leading-tight">
                  தமிழ்<span className="text-brand-600 dark:text-brand-400">மதி</span>
                </span>
                <span className="block truncate text-[10px] font-medium tracking-wide text-ink-400 dark:text-ink-500">
                  அறிவு ∞ ஆற்றல்
                </span>
              </span>
            </Link>

            <div className="flex shrink-0 items-center gap-0.5">
              <button
                onClick={toggleTheme}
                className="grid h-10 w-10 place-items-center rounded-xl text-ink-600 active:scale-95 dark:text-ink-300"
                aria-label="கருப்பொருள்"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <Link
                to="/news"
                className="relative grid h-10 w-10 place-items-center rounded-xl text-ink-600 active:scale-95 dark:text-ink-300"
                aria-label="அறிவிப்புகள்"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger-500 ring-2 ring-white dark:ring-ink-900" />
              </Link>
              <Link
                to={user ? '/profile' : '/login'}
                className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white active:scale-95"
                aria-label="சுயவிவரம்"
              >
                {user?.name ? user.name.trim().charAt(0).toUpperCase() : <User className="h-4.5 w-4.5" />}
              </Link>
            </div>
          </div>

          <form onSubmit={handleSearch} className="pb-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="எதை கற்க விரும்புகிறீர்கள்?"
                className="input h-12 rounded-2xl pl-12 text-sm"
              />
            </div>
          </form>
        </div>

        <div className="hidden h-16 items-center justify-between gap-3 sm:h-18 md:flex">
          <Link to="/" className="shrink-0 rounded-2xl">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                to="/category/$slug"
                params={{ slug: cat.slug }}
                className="whitespace-nowrap rounded-2xl px-3 py-2 text-sm font-semibold text-ink-600 transition-all hover:bg-brand-50 hover:text-brand-700 dark:text-ink-300 dark:hover:bg-brand-500/10 dark:hover:text-brand-300"
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="grid h-10 w-10 place-items-center rounded-2xl text-ink-600 transition-all hover:bg-ink-100 hover:text-brand-600 active:scale-95 dark:text-ink-300 dark:hover:bg-ink-800"
              aria-label="தேடல்"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              onClick={toggleTheme}
              className="grid h-10 w-10 place-items-center rounded-2xl text-ink-600 transition-all hover:bg-ink-100 hover:text-brand-600 active:scale-95 dark:text-ink-300 dark:hover:bg-ink-800"
              aria-label="கருப்பொருள்"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            {user ? (
              <div className="hidden items-center gap-2 sm:flex">
                <Link to="/dashboard" className="btn-secondary px-4 py-2 text-sm">
                  <LayoutDashboard className="h-4 w-4" />
                  டாஷ்போர்டு
                </Link>
                <button onClick={logout} className="btn-outline px-4 py-2 text-sm" aria-label="வெளியேறு">
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Link to="/login" className="btn-ghost px-4 py-2 text-sm">உள்நுழை</Link>
                <Link to="/signup" className="btn-primary px-4 py-2 text-sm">பதிவு செய்</Link>
              </div>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="grid h-10 w-10 place-items-center rounded-2xl text-ink-600 transition-all hover:bg-ink-100 active:scale-95 dark:text-ink-300 dark:hover:bg-ink-800 xl:hidden"
              aria-label="மெனு"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4 animate-fade-in">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="பாடங்கள், பாடநெறிகள் தேடுங்கள்..."
                  className="input pl-12"
                />
              </div>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="pb-4 animate-fade-in xl:hidden">
            <nav className="flex flex-col gap-1">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 transition-colors hover:bg-ink-100 dark:hover:bg-ink-800"
                >
                  <span className="text-sm font-bold leading-tight">{cat.name}</span>
                  <span className="ml-2 text-xs font-medium text-ink-400 dark:text-ink-500">{cat.nameEn}</span>
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-ink-200 pt-3 dark:border-ink-700">
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="btn-secondary text-sm">
                  <LayoutDashboard className="h-4 w-4" /> டாஷ்போர்டு
                </Link>
                {user ? (
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="btn-outline text-sm">
                    <LogOut className="h-4 w-4" /> வெளியேறு
                  </button>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-outline text-sm">
                      <LogIn className="h-4 w-4" /> உள்நுழை
                    </Link>
                    <Link to="/signup" onClick={() => setMobileOpen(false)} className="btn-primary text-sm">
                      <UserPlus className="h-4 w-4" /> பதிவு செய்
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

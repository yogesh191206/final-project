import { Link } from '@tanstack/react-router';
import { Home, LayoutGrid, Award, Bookmark, User } from 'lucide-react';

const items = [
  { to: '/', label: 'முகப்பு', icon: Home, exact: true },
  { to: '/quiz', label: 'பிரிவுகள்', icon: LayoutGrid },
  { to: '/dashboard', label: 'சான்றிதழ்', icon: Award },
  { to: '/community', label: 'பதிவுகள்', icon: Bookmark },
  { to: '/profile', label: 'சுயவிவரம்', icon: User },
] as const;

/** Fixed app-like bottom navigation — mobile only. */
export function MobileNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200/80 bg-white/95 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/95 md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="முதன்மை வழிசெலுத்தல்"
    >
      <ul className="grid grid-cols-5">
        {items.map(({ to, label, icon: Icon, ...rest }) => (
          <li key={to}>
            <Link
              to={to}
              activeOptions={{ exact: 'exact' in rest ? true : false }}
              className="flex flex-col items-center gap-1 py-2 text-[10px] font-medium text-ink-500 transition-colors dark:text-ink-400"
              activeProps={{ className: 'text-brand-600 dark:text-brand-400' }}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="truncate">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

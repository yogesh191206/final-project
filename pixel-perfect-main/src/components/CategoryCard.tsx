import { Link } from '@tanstack/react-router';
import type { Category } from '@/types';
import { getIcon } from './Icon';
import { ArrowUpRight } from 'lucide-react';

export function CategoryCard({ category }: { category: Category }) {
  const Icon = getIcon(category.icon);
  return (
    <Link
      to="/category/$slug"
      params={{ slug: category.slug }}
      className="card card-hover group relative block overflow-hidden p-6 animate-fade-in"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-brand-500/20" />
      <div className="relative flex items-start justify-between">
        <div
          className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br ${category.color} text-white shadow-lift transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
        >
          <Icon className="h-7 w-7" />
        </div>
        <ArrowUpRight className="h-5 w-5 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-500 dark:text-ink-600" />
      </div>
      <h3 className="relative mt-4 text-lg font-bold leading-tight transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-400">
        {category.name}
      </h3>
      <p className="relative mb-1 text-xs font-medium text-ink-400 dark:text-ink-500">{category.nameEn}</p>
      <p className="relative line-clamp-2 text-sm text-ink-500 dark:text-ink-400">{category.tagline}</p>
    </Link>
  );
}

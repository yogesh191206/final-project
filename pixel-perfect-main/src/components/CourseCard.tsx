import { Link } from '@tanstack/react-router';
import type { Course } from '@/types';
import { getIcon } from './Icon';
import { ProgressBar } from './ProgressBar';
import { useProgress } from '@/hooks/useProgress';
import { BookOpen, Clock, Star, Users, ArrowRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const Icon = getIcon(course.icon);
  const { getCourseProgress } = useProgress();
  const progress = getCourseProgress(course.id, 10);

  // deterministic pseudo-stats derived from the course id (presentation only)
  const seed = course.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const rating = (4.3 + (seed % 7) / 10).toFixed(1);
  const students = 800 + (seed % 47) * 137;

  return (
    <Link
      to="/course/$courseId"
      params={{ courseId: course.id }}
      className="card card-hover group relative block overflow-hidden p-0 animate-fade-in"
    >
      {/* Thumbnail band */}
      <div className="relative h-28 overflow-hidden bg-linear-to-br from-brand-600 via-brand-500 to-sky-brand-500">
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/15 blur-xl transition-transform duration-500 group-hover:scale-125" />
        <div className="absolute -bottom-10 left-6 h-24 w-24 rounded-full bg-accent-teal-400/25 blur-xl" />
        <div className="absolute inset-0 flex items-center justify-between px-5">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/20 text-white ring-1 ring-white/40 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Icon className="h-7 w-7" />
          </div>
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/30 backdrop-blur-md">
            {course.level}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="mb-1 text-lg font-bold leading-tight transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-400">
          {course.title}
        </h3>
        <p className="line-clamp-2 min-h-10 text-sm text-ink-500 dark:text-ink-400">{course.description}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-500 dark:text-ink-400">
          <span className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            {course.durationLabel}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            ~2 மணி
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 shrink-0" />
            {students.toLocaleString('en-IN')}
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-warn-500">
            <Star className="h-3.5 w-3.5 shrink-0 fill-current" />
            {rating}
          </span>
        </div>

        {progress > 0 && (
          <div className="mt-4">
            <ProgressBar value={progress} showLabel />
          </div>
        )}

        <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
          {progress > 0 ? 'தொடர்ந்து கற்க' : 'கற்க தொடங்கு'}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

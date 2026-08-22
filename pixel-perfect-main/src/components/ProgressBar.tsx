interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({ value, className = '', showLabel = false }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="mb-1.5 flex justify-between text-xs">
          <span className="font-medium text-ink-500 dark:text-ink-400">முன்னேற்றம்</span>
          <span className="font-bold text-brand-600 dark:text-brand-400">{pct}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-ink-200 dark:bg-ink-700/70">
        <div
          className="h-full rounded-full bg-linear-to-r from-brand-600 via-sky-brand-500 to-accent-teal-500 transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

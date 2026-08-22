interface FilterBarProps {
  options: string[];
  active: string;
  onChange: (v: string) => void;
}

export function FilterBar({ options, active, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            active === opt
              ? 'bg-brand-600 text-white shadow-md'
              : 'bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300 hover:bg-ink-200 dark:hover:bg-ink-700'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

import logoUrl from '@/assets/tamilmathi-logo.png';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src={logoUrl}
        alt="TamilMathi Logo"
        className="aspect-square h-9 w-9 shrink-0 rounded-full bg-white object-contain ring-1 ring-brand-200/70 dark:ring-brand-500/30"
      />
      {showText && (
        <span className="text-xl font-bold tracking-tight">
          தமிழ்<span className="text-brand-600 dark:text-brand-400">மதி</span>
        </span>
      )}
    </div>
  );
}

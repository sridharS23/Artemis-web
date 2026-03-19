interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ variant = 'light', size = 'md' }: LogoProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  const colorClass = variant === 'light' ? 'text-white' : 'text-[#3A0CA3]';

  return (
    <div className="flex items-center gap-3">
      <div className={`${sizes[size]} relative`}>
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M20 2L35 10V30L20 38L5 30V10L20 2Z"
            fill="url(#gradient)"
            stroke="currentColor"
            strokeWidth="1.5"
            className={colorClass}
          />
          <path
            d="M20 12L28 17V27L20 32L12 27V17L20 12Z"
            fill="currentColor"
            className={colorClass}
            opacity="0.6"
          />
          <circle cx="20" cy="20" r="3" fill="#00D2FF" />
          <defs>
            <linearGradient id="gradient" x1="5" y1="2" x2="35" y2="38">
              <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00D2FF" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <span className={`font-bold tracking-tight ${textSizes[size]} ${colorClass}`}>
        Artemis
      </span>
    </div>
  );
}

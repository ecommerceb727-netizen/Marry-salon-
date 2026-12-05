import {useBrand} from '../context/BrandContext';

interface SalonLogoProps {
  variant?: 'light' | 'dark' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function SalonLogo({
  variant = 'light',
  size = 'md',
  showWordmark = true,
}: SalonLogoProps) {
  const {config} = useBrand();

  const imgHeightClass =
    size === 'lg' ? 'h-16 sm:h-20' : size === 'sm' ? 'h-8' : 'h-10';

  const textColorClass =
    variant === 'dark'
      ? 'text-[#1C161A]'
      : variant === 'gold'
        ? 'text-[#E7CFA5]'
        : 'text-[#FCF9F4]';

  const emblemStroke =
    variant === 'dark' ? '#4A1424' : variant === 'gold' ? '#E7CFA5' : '#D8B780';

  if (config.customLogoUrl) {
    return (
      <span className="inline-flex items-center gap-3 shrink-0">
        <img
          src={config.customLogoUrl}
          alt={`${config.brandName} logo`}
          className={`${imgHeightClass} w-auto max-w-[200px] object-contain shrink-0`}
        />
        {showWordmark && (
          <span
            className={`font-display text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap ${textColorClass}`}
          >
            {config.brandName}
          </span>
        )}
      </span>
    );
  }

  const iconSize = size === 'lg' ? 48 : size === 'sm' ? 28 : 34;

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="24" cy="24" r="21" stroke={emblemStroke} strokeWidth="1.25" />
        <path
          d="M24 8C27.5 16 32 20.5 38 24C32 27.5 27.5 32 24 40C20.5 32 16 27.5 10 24C16 20.5 20.5 16 24 8Z"
          stroke={emblemStroke}
          strokeWidth="1.2"
        />
        <circle cx="24" cy="24" r="3" fill={emblemStroke} />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap ${textColorClass}`}
        >
          {config.brandName}
        </span>
      )}
    </span>
  );
}

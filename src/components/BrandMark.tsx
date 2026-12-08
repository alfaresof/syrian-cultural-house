interface BrandMarkProps {
  variant?: 'color' | 'cream';
  className?: string;
}

export function BrandMark({ variant = 'color', className = 'w-10 h-10' }: BrandMarkProps) {
  const petalFill = variant === 'cream' ? '#FCF8F2' : '#6D1B30';
  const armFill = variant === 'cream' ? '#FCF8F2' : '#1C6B63';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 24 C22 22 24 20 26 20 L48 20 L55 52 C55.5 54 54 55.5 52 55 L20 48 L20 26 C20 24 21 22 22 24 Z"
        fill={petalFill}
      />
      <path
        d="M98 24 C98 22 96 20 94 20 L72 20 L65 52 C64.5 54 66 55.5 68 55 L100 48 L100 26 C100 24 99 22 98 24 Z"
        fill={petalFill}
      />
      <path
        d="M22 96 C22 98 24 100 26 100 L48 100 L55 68 C55.5 66 54 64.5 52 65 L20 72 L20 94 C20 96 21 98 22 96 Z"
        fill={petalFill}
      />
      <path
        d="M98 96 C98 98 96 100 94 100 L72 100 L65 68 C64.5 66 66 64.5 68 65 L100 72 L100 94 C100 96 99 98 98 96 Z"
        fill={petalFill}
      />
      <path d="M60 6 L69 16 L62 49 C61.5 51 58.5 51 58 49 L51 16 Z" fill={armFill} />
      <path d="M60 114 L69 104 L62 71 C61.5 69 58.5 69 58 71 L51 104 Z" fill={armFill} />
      <path d="M6 60 L16 51 L49 58 C51 58.5 51 61.5 49 62 L16 69 Z" fill={armFill} />
      <path d="M114 60 L104 51 L71 58 C69 58.5 69 61.5 71 62 L104 69 Z" fill={armFill} />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const markSize = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const titleSize =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
        ? 'text-3xl sm:text-4xl'
        : 'text-xl sm:text-2xl';
  const subtitleSize = size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-sm' : 'text-[11px]';

  return (
    <div className="inline-flex items-center gap-3">
      <BrandMark variant={isLight ? 'cream' : 'color'} className={markSize} />
      <div className="flex flex-col leading-tight">
        <span
          className={`font-editorial font-bold tracking-tight ${titleSize} ${
            isLight ? 'text-[#FCF8F2]' : 'text-[#380915]'
          }`}
        >
          البيت الثقافي السوري
        </span>
        <span
          dir="ltr"
          className={`font-sans tracking-[0.14em] uppercase ${subtitleSize} ${
            isLight ? 'text-[#E8DCC8]/80' : 'text-[#6D1B30]/75'
          }`}
        >
          Syrian Cultural House
        </span>
      </div>
    </div>
  );
}

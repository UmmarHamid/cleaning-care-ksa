import Image from 'next/image';

export type BrandLogoSize = 'header' | 'footer' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';

export interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: BrandLogoSize;
  className?: string;
  height?: number;
  width?: number;
  priority?: boolean;
}

// Aspect ratio of the vector logo is 400.5 / 404 ≈ 0.9913 (width / height)
const ASPECT_RATIO = 400.5 / 403.99998;

const SIZE_PRESETS: Record<Exclude<BrandLogoSize, 'custom'>, { height: number; width: number }> = {
  header: { height: 92, width: 91 },
  footer: { height: 112, width: 111 },
  sm: { height: 44, width: 44 },
  md: { height: 68, width: 67 },
  lg: { height: 96, width: 95 },
  xl: { height: 120, width: 119 },
};

export function BrandLogo({
  variant = 'light',
  size = 'header',
  className = '',
  height,
  width,
  priority = true,
}: BrandLogoProps) {
  const isDark = variant === 'dark';
  const logoSrc = isDark ? '/assets/logo-white.svg' : '/assets/logo.svg';

  const preset = size !== 'custom' ? SIZE_PRESETS[size] : null;
  const resolvedHeight = height ?? preset?.height ?? 76;
  const resolvedWidth =
    width ?? (height ? Math.round(height * ASPECT_RATIO) : (preset?.width ?? 84));

  return (
    <span
      className={`inline-flex items-center shrink-0 ${className}`.trim()}
      style={{
        height: `${resolvedHeight}px`,
        width: `${resolvedWidth}px`,
        aspectRatio: '400.5 / 404',
      }}
      aria-label='Cleaning Care Trading Co.'
    >
      <Image
        src={logoSrc}
        alt='Cleaning Care Trading Co. — Wholesale Cleaning & Hygiene Supplies Riyadh logo'
        width={resolvedWidth}
        height={resolvedHeight}
        priority={priority}
        className='w-auto h-full max-h-full max-w-full object-contain block transition-transform duration-200'
      />
    </span>
  );
}

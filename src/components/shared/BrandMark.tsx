import { LOGO_ASSET_SRC, PROJECT_IDENTITY } from '@/data';
import { cn } from '@/lib/cn';

interface BrandMarkProps {
  readonly className?: string;
  readonly showText?: boolean;
  readonly inverse?: boolean;
}

export function BrandMark({
  className,
  showText = true,
  inverse = false,
}: BrandMarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-white p-1.5 ring-1 ring-pine-teal/20">
        <img
          src={LOGO_ASSET_SRC}
          alt="Logotipo oficial PPS"
          width={40}
          height={41}
          className="h-full w-full object-contain"
        />
      </span>
      {showText ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display text-lg font-bold tracking-tight',
              inverse ? 'text-white' : 'text-onyx',
            )}
          >
            {PROJECT_IDENTITY.acronym}
          </span>
          <span
            className={cn(
              'pps-mono mt-1 text-xs',
              inverse ? 'text-alice-blue/80' : 'text-pine-teal',
            )}
          >
            Tijolo Ecológico
          </span>
        </span>
      ) : null}
    </span>
  );
}

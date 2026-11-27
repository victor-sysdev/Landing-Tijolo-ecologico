import type { ProjectImageAsset } from '@/types';
import { cn } from '@/lib/cn';

interface OptimizedImageProps {
  readonly asset: ProjectImageAsset;
  readonly sizes?: string;
  readonly priority?: boolean;
  readonly className?: string;
}

const POSITION_CLASS: Record<'center' | 'top' | 'bottom', string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
};

export function OptimizedImage({
  asset,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className,
}: OptimizedImageProps) {
  const srcSetValue = asset.srcSet
    ? asset.srcSet.map((variant) => `${variant.src} ${String(variant.width)}w`).join(', ')
    : undefined;

  const positionClass = POSITION_CLASS[asset.objectPosition ?? 'center'];

  return (
    <img
      src={asset.src}
      srcSet={srcSetValue}
      sizes={srcSetValue ? sizes : undefined}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      className={cn('h-full w-full object-cover', positionClass, className)}
    />
  );
}

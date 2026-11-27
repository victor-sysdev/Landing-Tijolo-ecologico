import { cn } from '@/lib/cn';
import type { DocumentaryPhotoSpec } from './problemData';

interface DocumentaryFigureProps {
  readonly photo: DocumentaryPhotoSpec;
  readonly aspectClassName: string;
  readonly className?: string;
}

export function DocumentaryFigure({
  photo,
  aspectClassName,
  className,
}: DocumentaryFigureProps) {
  return (
    <figure className={cn('space-y-3', className)}>
      <div
        data-reveal-photo="up"
        className={cn(
          'relative overflow-hidden border border-pine-teal/20 bg-onyx/5',
          aspectClassName,
        )}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <figcaption className="border-t border-pine-teal/20 pt-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <p className="text-xs leading-relaxed text-onyx/80 sm:max-w-[54ch]">
            <span className="mr-2 font-mono text-xs font-semibold tracking-[0.04em] text-pine-teal">
              {photo.figCode}
            </span>
            {photo.caption}
          </p>

          <p className="font-mono text-xs leading-relaxed tracking-[0.01em] text-onyx/65 sm:max-w-[34ch] sm:text-right">
            {photo.sourceTag} · {photo.attribution} ({photo.licenseLabel})
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

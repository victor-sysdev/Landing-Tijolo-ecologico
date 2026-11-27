import { cn } from '@/lib/cn';

interface SectionHeaderProps {
  readonly indexCode: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
  readonly inverse?: boolean;
  /** `stacked`: título e descrição em coluna. `split`: descrição alinhada à base, à direita. */
  readonly layout?: 'stacked' | 'split';
  /** Escala do título: `h2` (padrão), `compact` (colunas estreitas) ou `display` (conclusões). */
  readonly titleScale?: 'h2' | 'compact' | 'display';
  readonly className?: string;
}

/**
 * Cabeçalho editorial: folha corrida (régua + código + seção) seguida do título.
 * O título é montado dentro de uma máscara para a revelação tipográfica (`data-reveal-title`).
 */
export function SectionHeader({
  indexCode,
  eyebrow,
  title,
  description,
  inverse = false,
  layout = 'stacked',
  titleScale = 'h2',
  className,
}: SectionHeaderProps) {
  const isSplit = layout === 'split';

  return (
    <header className={cn('space-y-8 sm:space-y-10', className)}>
      <div
        className={cn(
          'pps-folio',
          inverse ? 'border-alice-blue/35 text-alice-blue/80' : 'border-pine-teal/35 text-pine-teal',
        )}
      >
        <span className="font-semibold">[{indexCode}]</span>
        <span>{eyebrow}</span>
      </div>

      <div className={cn(isSplit && 'grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12')}>
        <h2
          data-reveal-title
          className={cn(
            titleScale === 'display' ? 'pps-display' : 'pps-h2',
            titleScale === 'compact' && 'pps-h2-compact',
            isSplit && 'lg:col-span-8',
            inverse ? 'text-white' : 'text-onyx',
          )}
        >
          <span className="pps-mask">
            <span data-title-line className="block">
              {title}
            </span>
          </span>
        </h2>

        {description ? (
          <p
            className={cn(
              'max-w-[50ch] text-base leading-relaxed sm:text-lg',
              isSplit ? 'lg:col-span-4' : 'mt-6 sm:mt-8',
              inverse ? 'text-alice-blue/85' : 'text-onyx/80',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}

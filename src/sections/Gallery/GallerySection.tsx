import { useRef, useState, type CSSProperties } from 'react';
import { OptimizedImage } from '@/components/shared';
import { Container, SectionHeader } from '@/components/ui';
import { PROJECT_MEDIA } from '@/data';
import { useEditorialMotion } from '@/hooks';
import { cn } from '@/lib/cn';
import type { MediaCategory, ProjectImageAsset } from '@/types';

type GalleryFilter = 'all' | MediaCategory;

const FILTER_LABELS: ReadonlyArray<{ readonly id: GalleryFilter; readonly label: string }> = [
  { id: 'all', label: 'Todos (14)' },
  { id: 'coleta-pet', label: 'Coleta PET' },
  { id: 'fabricacao', label: 'Fabricação' },
  { id: 'prototipos', label: 'Protótipos' },
  { id: 'testes', label: 'Testes' },
];

interface Placement {
  readonly item: ProjectImageAsset;
  readonly catalogNumber: string;
  readonly colStart: number;
  readonly span: number;
  readonly spanMd: number;
  readonly offset: string;
}

/** Largura em colunas (de 12) decidida pela proporção real da fotografia. */
function spansFor(ratio: number): { readonly span: number; readonly spanMd: number } {
  if (ratio >= 1.1) {
    return { span: 7, spanMd: 12 };
  }
  if (ratio >= 0.7) {
    return { span: 5, spanMd: 6 };
  }
  return { span: 4, spanMd: 6 };
}

/**
 * Empacota as fotografias em linhas de 12 colunas, alternando o lado do espaço negativo
 * e deslocando verticalmente itens alternados — composição de catálogo, não de miniaturas.
 */
function composeGallery(items: readonly ProjectImageAsset[]): readonly Placement[] {
  const placements: Placement[] = [];
  let rowIndex = 0;
  let rowItems: Array<{ item: ProjectImageAsset; span: number; spanMd: number }> = [];
  let used = 0;

  const flushRow = () => {
    // Fotografia paisagem isolada na linha: ocupa 8 colunas, deixando 4 de espaço negativo intencional
    const [only] = rowItems;
    if (rowItems.length === 1 && only && only.span === 7 && used === 7) {
      only.span = 8;
      used = 8;
    }
    const leftover = 12 - used;
    let cursor = rowIndex % 2 === 0 ? 1 : 1 + leftover;
    rowItems.forEach((entry, position) => {
      placements.push({
        item: entry.item,
        catalogNumber: String(PROJECT_MEDIA.findIndex((media) => media.id === entry.item.id) + 1).padStart(2, '0'),
        colStart: cursor,
        span: entry.span,
        spanMd: entry.spanMd,
        offset: position % 2 === 1 ? '4.5rem' : '0',
      });
      cursor += entry.span;
    });
    rowIndex += 1;
    rowItems = [];
    used = 0;
  };

  for (const item of items) {
    const { span, spanMd } = spansFor(item.width / item.height);
    if (used + span > 12) {
      flushRow();
    }
    rowItems.push({ item, span, spanMd });
    used += span;
  }
  if (rowItems.length > 0) {
    flushRow();
  }

  return placements;
}

function placementStyle(placement: Placement): CSSProperties {
  return {
    '--pps-col-start': placement.colStart,
    '--pps-span': placement.span,
    '--pps-span-md': placement.spanMd,
    '--pps-offset': placement.offset,
  } as CSSProperties;
}

interface GalleryGridProps {
  readonly items: readonly ProjectImageAsset[];
}

/** Remontada a cada filtro: as fotografias reaparecem pela mesma revelação por recorte. */
function GalleryGrid({ items }: GalleryGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  useEditorialMotion(gridRef);

  return (
    <div ref={gridRef} data-motion-scope className="grid grid-cols-12 items-start gap-x-6 gap-y-14 sm:gap-x-8 lg:gap-x-10 lg:gap-y-20">
      {composeGallery(items).map((placement) => (
        <figure
          key={placement.item.id}
          style={placementStyle(placement)}
          className="pps-gallery-item"
        >
          <div
            data-reveal-photo="up"
            style={{ aspectRatio: placement.item.aspectRatio }}
            className="w-full overflow-hidden bg-alice-blue/10"
          >
            <OptimizedImage
              asset={placement.item}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline gap-4 border-t border-alice-blue/30 pt-3">
            <span className="pps-mono shrink-0 text-lime-moss">{placement.catalogNumber}</span>
            <span className="flex-1 text-sm leading-snug text-alice-blue/90">{placement.item.title}</span>
            <span className="pps-mono shrink-0 text-alice-blue/65">{placement.item.category}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  useEditorialMotion(sectionRef);

  const visibleMedia =
    activeFilter === 'all'
      ? PROJECT_MEDIA.slice(0, 6)
      : PROJECT_MEDIA.filter((item) => item.category === activeFilter);

  return (
    <section
      id="galeria"
      ref={sectionRef}
      className="bg-onyx py-[var(--pps-space-section-lg)] text-alice-blue"
    >
      <Container>
        <SectionHeader
          indexCode="06"
          eyebrow="Acervo Fotográfico"
          title="Registros reais de bancada e oficina"
          description="Pré-visualização estruturada das fotografias WebP otimizadas em public/assets/optimized/, organizadas por etapa."
          layout="split"
          inverse
        />

        <div
          role="group"
          aria-label="Filtrar galeria por etapa"
          className="mt-14 mb-14 flex flex-wrap gap-x-8 gap-y-3 border-b border-alice-blue/25 sm:mt-20 sm:mb-16"
        >
          {FILTER_LABELS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveFilter(filter.id);
                }}
                className={cn(
                  'relative -mb-px border-b-[3px] pb-3 font-display text-base font-semibold tracking-tight transition-colors duration-300',
                  isActive
                    ? 'border-lime-moss text-white'
                    : 'border-transparent text-alice-blue/70 hover:border-alice-blue/50 hover:text-white',
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <GalleryGrid key={activeFilter} items={visibleMedia} />
      </Container>
    </section>
  );
}

import { useRef } from 'react';
import { OptimizedImage } from '@/components/shared';
import { Container, SectionHeader } from '@/components/ui';
import { PROJECT_MEDIA } from '@/data';
import { useEditorialMotion } from '@/hooks';
import { cn } from '@/lib/cn';

interface StageLayout {
  readonly figure: string;
  readonly image: string;
  readonly caption: string;
  readonly reveal: 'up' | 'left';
  readonly sizes: string;
}

/**
 * Composição de cada etapa, guiada pela proporção real da fotografia:
 * paisagem larga, retrato estreito e retrato médio, alternando lados.
 */
const STAGE_LAYOUTS: readonly StageLayout[] = [
  {
    figure: 'lg:items-start',
    image: 'lg:col-span-8 lg:col-start-5',
    caption: 'lg:col-span-4 lg:col-start-1 lg:row-start-1',
    reveal: 'left',
    sizes: '(max-width: 1024px) 100vw, 60vw',
  },
  {
    figure: 'lg:items-end',
    image: 'lg:col-span-3 lg:col-start-3',
    caption: 'lg:col-span-5 lg:col-start-7 lg:row-start-1',
    reveal: 'up',
    sizes: '(max-width: 1024px) 80vw, 24vw',
  },
  {
    figure: 'lg:items-start',
    image: 'lg:col-span-5 lg:col-start-7',
    caption: 'lg:col-span-4 lg:col-start-2 lg:row-start-1',
    reveal: 'up',
    sizes: '(max-width: 1024px) 90vw, 40vw',
  },
];

export function MethodologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  const stageImages = PROJECT_MEDIA.filter((item) => item.featuredIn?.includes('methodology'));

  return (
    <section
      id="metodologia"
      ref={sectionRef}
      className="border-b border-pine-teal/25 bg-paper py-[var(--pps-space-section-lg)]"
    >
      <Container>
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-9 lg:col-start-4">
            <SectionHeader
              indexCode="03"
              eyebrow="Metodologia & Segurança"
              title="Beneficiamento, fusão térmica (250–300 °C) e cura"
              description="Módulo estrutural preparado para o fluxo interativo das etapas experimentais em molde de alumínio (19 × 8 cm) com controle térmico e EPIs."
            />
          </div>
        </div>

        {/* Fio do processo — desenhado conforme a rolagem */}
        <ol data-scrub-root className="relative mt-20 space-y-24 pl-6 sm:mt-28 sm:space-y-32 lg:pl-10">
          <span aria-hidden="true" className="absolute top-0 left-0 h-full w-px bg-pine-teal/15" />
          <span
            aria-hidden="true"
            data-scrub-line
            className="absolute top-0 left-0 h-full w-px bg-pine-teal"
          />

          {stageImages.map((img, index) => {
            const layout = STAGE_LAYOUTS[index % STAGE_LAYOUTS.length];
            if (!layout) {
              return null;
            }
            const stageNumber = String(index + 1).padStart(2, '0');

            return (
              <li key={img.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[calc(1.5rem+3px)] h-[7px] w-[7px] bg-pine-teal lg:-left-[calc(2.5rem+3px)]"
                />
                <figure className={cn('grid gap-6 lg:grid-cols-12 lg:gap-10', layout.figure)}>
                  <div
                    data-reveal-photo={layout.reveal}
                    style={{ aspectRatio: img.aspectRatio }}
                    className={cn('w-full overflow-hidden bg-alice-blue/40', layout.image)}
                  >
                    <OptimizedImage asset={img} sizes={layout.sizes} />
                  </div>

                  <figcaption className={cn('space-y-4', layout.caption)}>
                    <span className="pps-numeral block text-[clamp(3.5rem,2rem+5vw,6.5rem)] text-pine-teal">
                      {stageNumber}
                    </span>
                    <span className="pps-h3 block max-w-[22ch] text-onyx">{img.title}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

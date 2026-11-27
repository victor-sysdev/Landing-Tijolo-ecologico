import { ArrowDownRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { OptimizedImage } from '@/components/shared';
import { Container } from '@/components/ui';
import { PROJECT_IDENTITY, PROJECT_MEDIA, VERIFIED_METRICS } from '@/data';
import { useEditorialMotion } from '@/hooks';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  const heroImage = PROJECT_MEDIA.find((item) => item.id === 'hero-permeabilidade-comparativo');

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-x-clip border-b border-pine-teal/25 bg-paper pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <Container>
        <div className="pps-folio flex-col !gap-1 border-pine-teal/35 text-pine-teal sm:flex-row sm:!gap-6">
          <span>Engenharia Sustentável · {PROJECT_IDENTITY.year}</span>
          <span className="sm:text-right">{PROJECT_IDENTITY.institution}</span>
        </div>

        <h1
          data-reveal-title
          className="pps-display mt-8 text-onyx sm:mt-10 lg:mt-12"
        >
          <span className="pps-mask">
            <span data-title-line className="block">
              Construindo um futuro
            </span>
          </span>{' '}
          <span className="pps-mask">
            <span data-title-line className="block">
              <span className="font-editorial font-medium italic tracking-[-0.035em] text-pine-teal">
                mais resistente
              </span>
              .
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 flex flex-col gap-10 lg:order-1 lg:col-span-4 lg:justify-between">
            <div className="space-y-8">
              <p className="pps-lead text-onyx/80">
                Pesquisa aplicada no desenvolvimento de tijolo ecológico a partir de garrafas PET
                recicladas, pó de brita e serragem — unindo resistência mecânica e
                impermeabilidade sem queima em fornos.
              </p>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <a href="#resultados" className="pps-btn-solid">
                  <span>Ver dados experimentais</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link to="/apoiar" className="pps-link text-pine-teal">
                  <span>Apoiar a pesquisa</span>
                </Link>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
              {VERIFIED_METRICS.map((metric) => (
                <div key={metric.id} className="space-y-2 border-t border-pine-teal/35 pt-3">
                  <dt className="text-[0.8125rem] leading-snug text-onyx/70">{metric.label}</dt>
                  <dd className="pps-numeral text-[1.375rem] text-pine-teal">
                    {metric.value}
                    {metric.unit ? (
                      <>
                        {' '}
                        <span className="pps-mono tracking-normal text-onyx/70">{metric.unit}</span>
                      </>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-8">
            {heroImage ? (
              <figure>
                <div data-reveal-photo="left" className="aspect-[4/3] overflow-hidden bg-alice-blue/50 sm:aspect-[16/10]">
                  <OptimizedImage
                    asset={heroImage}
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
                <figcaption className="pps-mono mt-3 flex items-baseline justify-between gap-4 border-t border-pine-teal/35 pt-3 text-pine-teal">
                  <span>Ensaio de Permeabilidade · PPS vs. Cerâmico</span>
                  <span className="shrink-0 text-onyx/60">1600×1200 WebP</span>
                </figcaption>
              </figure>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

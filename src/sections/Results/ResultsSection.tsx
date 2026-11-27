import { useRef } from 'react';
import { Container, SectionHeader } from '@/components/ui';
import { VERIFIED_METRICS } from '@/data';
import { useEditorialMotion } from '@/hooks';
import { cn } from '@/lib/cn';
import type { ScientificMetric } from '@/types';

/** Valores longos (intervalos) recebem escala menor para nunca quebrar a linha do número. */
function numeralScale(metric: ScientificMetric): string {
  return metric.value.length > 6
    ? 'text-[clamp(2rem,1rem+2.4vw,3.1rem)]'
    : 'text-[length:var(--pps-text-numeral-lg)]';
}

export function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  const [lead, ...supporting] = VERIFIED_METRICS;

  return (
    <section
      id="resultados"
      ref={sectionRef}
      className="border-b border-pine-teal/25 bg-paper-alt py-[var(--pps-space-section-lg)]"
    >
      <Container>
        <div className="max-w-[62rem]">
          <SectionHeader
            indexCode="04"
            eyebrow="Resultados Experimentais"
            title="Desempenho mecânico e impermeabilidade comprovados"
            description="Espaço reservado para os gráficos comparativos de compressão simples (8,79 MPa) e absorção hídrica monitorada via Labdisc."
            titleScale="compact"
          />
        </div>

        {/* Resultado principal — escala de relatório científico */}
        {lead ? (
          <article className="mt-16 grid gap-8 border-t border-pine-teal/40 pt-8 sm:mt-24 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p className="pps-h3 text-onyx">{lead.label}</p>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-6 text-pine-teal">
                <span className="pps-numeral text-[length:var(--pps-text-numeral-xl)]">
                  {lead.value}
                </span>
                {lead.unit ? (
                  <span className="pps-numeral text-[clamp(2rem,1rem+4vw,4.5rem)]">{lead.unit}</span>
                ) : null}
              </p>
            </div>

            <div className="flex flex-col justify-end gap-6 lg:col-span-4">
              <p className="text-base leading-relaxed text-onyx/85 sm:text-lg">{lead.detail}</p>
              <p className="pps-mono border-t border-pine-teal/30 pt-3 text-onyx/70">
                Fonte: {lead.source}
              </p>
            </div>
          </article>
        ) : null}

        {/* Indicadores de apoio — tabela ruled, sem cartões */}
        <div
          data-reveal-rows
          className="mt-16 grid border-t border-pine-teal/40 sm:mt-20 md:grid-cols-3"
        >
          {supporting.map((metric, index) => (
            <article
              key={metric.id}
              data-row
              className={cn(
                'flex flex-col gap-6 border-b border-pine-teal/25 py-8 md:border-b-0 md:py-10',
                index > 0 && 'md:border-l md:pl-8 lg:pl-10',
                index < supporting.length - 1 && 'md:pr-8 lg:pr-10',
              )}
            >
              <p className="font-display text-lg font-semibold leading-snug text-onyx">
                {metric.label}
              </p>

              <p className="space-y-2 text-pine-teal">
                <span className={cn('pps-numeral block', numeralScale(metric))}>{metric.value}</span>
                {metric.unit ? (
                  <span className="pps-mono block text-sm text-onyx/75">{metric.unit}</span>
                ) : null}
              </p>

              <p className="text-sm leading-relaxed text-onyx/80">{metric.detail}</p>

              <p className="pps-mono mt-auto border-t border-pine-teal/25 pt-3 text-onyx/65">
                Fonte: {metric.source}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { useRef } from 'react';
import { Container, SectionHeader } from '@/components/ui';
import { useEditorialMotion } from '@/hooks';
import { cn } from '@/lib/cn';

interface MaterialSpec {
  readonly code: string;
  readonly amount: string;
  readonly designation: string;
  readonly amountClassName: string;
  readonly toneClassName: string;
}

/** Especificação de materiais — a matriz polimérica lidera a hierarquia. */
const MATERIALS: readonly MaterialSpec[] = [
  {
    code: '01 / MATRIZ POLIMÉRICA',
    amount: '15',
    designation: 'garrafas PET (1 L)',
    amountClassName: 'text-[clamp(5.5rem,2rem+12vw,13rem)]',
    toneClassName: 'text-lime-moss',
  },
  {
    code: '02 / AGREGADO MIÚDO',
    amount: '500',
    designation: 'mL de pó de brita',
    amountClassName: 'text-[clamp(3.75rem,1.5rem+7.5vw,8.5rem)]',
    toneClassName: 'text-alice-blue',
  },
  {
    code: '03 / LIGANTE FIBROSO',
    amount: '500',
    designation: 'mL de serragem',
    amountClassName: 'text-[clamp(3.75rem,1.5rem+7.5vw,8.5rem)]',
    toneClassName: 'text-medium-jungle',
  },
];

export function SolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  return (
    <section
      id="solucao"
      ref={sectionRef}
      className="pps-tech-grid-dark bg-onyx py-[var(--pps-space-section-lg)] text-alice-blue"
    >
      <Container>
        <SectionHeader
          indexCode="02"
          eyebrow="Solução Proposta"
          title="Compósito polimérico sem queima em fornos"
          description="Estrutura reservada para detalhar a sinergia entre PET fundido (impermeabilidade), pó de brita (compactação e resistência) e serragem (coesão e leveza)."
          layout="split"
          inverse
        />

        <div className="mt-16 sm:mt-24">
          <div data-reveal-line className="pps-draw h-px w-full bg-alice-blue/40" />

          <ol data-reveal-rows>
            {MATERIALS.map((material) => (
              <li
                key={material.code}
                data-row
                className="grid gap-5 border-b border-alice-blue/20 py-8 sm:py-12 lg:grid-cols-12 lg:items-end lg:gap-10"
              >
                <p className={cn('pps-mono lg:col-span-4 lg:self-start lg:pt-3', material.toneClassName)}>
                  {material.code}
                </p>

                <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 lg:col-span-8 lg:justify-end">
                  <span className={cn('pps-numeral', material.amountClassName, material.toneClassName)}>
                    {material.amount}
                  </span>
                  <span className="pps-h3 text-white">{material.designation}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

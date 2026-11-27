import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container, SectionHeader } from '@/components/ui';
import { useEditorialMotion } from '@/hooks';

export function SupportSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  return (
    <section
      id="apoiar"
      ref={sectionRef}
      className="bg-pine-teal pt-[var(--pps-space-section-xl)] text-white"
    >
      <Container>
        <SectionHeader
          indexCode="08"
          eyebrow="Continuidade Científica"
          title="Apoie a próxima fase de ensaios e isolamento térmico"
          description="Espaço institucional destinado a parcerias técnicas, laboratórios e apoio à pesquisa aplicada (sem fluxo de pagamento nesta etapa)."
          titleScale="display"
          inverse
        />
      </Container>

      {/* Chamada em faixa de largura total — fecha a página com o maior contraste de superfície */}
      <Link
        to="/apoiar"
        className="group mt-[var(--pps-space-section-md)] block bg-lime-moss text-onyx transition-colors duration-300 hover:bg-white"
      >
        <Container className="flex items-center justify-between gap-6 py-8 sm:py-12 lg:py-14">
          <span className="font-display text-[clamp(1.6rem,1rem+3vw,3.5rem)] font-bold leading-none tracking-[-0.04em]">
            Acessar página de apoio
          </span>
          <ArrowRight
            className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2 sm:h-12 sm:w-12"
            aria-hidden="true"
          />
        </Container>
      </Link>
    </section>
  );
}

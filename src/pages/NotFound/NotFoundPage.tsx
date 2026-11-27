import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container, SectionHeader } from '@/components/ui';
import { PROJECT_IDENTITY } from '@/data';
import { useDocumentTitle } from '@/hooks';

export function NotFoundPage() {
  useDocumentTitle(`Página não encontrada — ${PROJECT_IDENTITY.acronym}`);

  return (
    <section className="bg-paper py-[var(--pps-space-section-lg)]">
      <Container className="space-y-12">
        <SectionHeader
          indexCode="404"
          eyebrow="Rota não encontrada"
          title="O endereço solicitado não existe"
          description="Verifique a URL informada ou retorne para a página institucional principal do projeto PPS."
          layout="split"
        />

        <Link to="/" className="pps-btn-solid">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retornar ao início</span>
        </Link>
      </Container>
    </section>
  );
}

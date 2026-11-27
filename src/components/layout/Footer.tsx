import { Link } from 'react-router-dom';
import { BrandMark } from '@/components/shared';
import { Container } from '@/components/ui';
import { PROJECT_IDENTITY } from '@/data';

export function Footer() {
  return (
    <footer className="bg-onyx pt-14 pb-10 text-alice-blue">
      <Container>
        <div className="grid gap-10 border-t border-alice-blue/30 pt-8 md:grid-cols-12 md:items-end">
          <div className="space-y-5 md:col-span-7">
            <BrandMark inverse />
            <p className="max-w-xl text-sm leading-relaxed text-alice-blue/80">
              {PROJECT_IDENTITY.researchTitle} — {PROJECT_IDENTITY.institution}.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:col-span-5 md:items-end">
            <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link to="/" className="pps-link text-alice-blue hover:text-lime-moss">
                Início
              </Link>
              <Link to="/apoiar" className="pps-link text-alice-blue hover:text-lime-moss">
                Apoiar Pesquisa
              </Link>
            </nav>
            <p className="pps-mono text-alice-blue/65">Fundação Técnica · {PROJECT_IDENTITY.year}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

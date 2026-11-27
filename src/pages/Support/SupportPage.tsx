import { ArrowLeft } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Container, SectionHeader } from '@/components/ui';
import { PROJECT_DOCUMENTS, PROJECT_IDENTITY } from '@/data';
import { useDocumentTitle, useEditorialMotion } from '@/hooks';

export function SupportPage() {
  useDocumentTitle(`Apoiar Pesquisa — ${PROJECT_IDENTITY.acronym}`);
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  return (
    <section ref={sectionRef} className="bg-paper py-[var(--pps-space-section-md)]">
      <Container className="space-y-16 sm:space-y-24">
        <div className="space-y-10">
          <Link to="/" className="pps-link text-pine-teal">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para a página inicial</span>
          </Link>

          <SectionHeader
            indexCode="APOIO"
            eyebrow="Fomento & Parcerias"
            title="Apoiar a pesquisa do Tijolo Ecológico PPS"
            description="Estrutura base para futuras parcerias laboratoriais, fornecimento de insumos e financiamento da pesquisa com fibras naturais. Nenhum gateway de pagamento está ativo nesta etapa."
            layout="split"
          />

          <Badge tone="alice">{PROJECT_IDENTITY.institution}</Badge>
        </div>

        <div data-reveal-rows className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <article data-row className="border-t border-pine-teal/40 pt-5 lg:col-span-7">
            <h2 className="pps-h3 text-onyx">Frentes técnicas previstas nos documentos</h2>
            <ul className="mt-8 divide-y divide-pine-teal/20 border-y border-pine-teal/20 text-base leading-relaxed text-onyx/85">
              <li className="py-4">
                Otimização da composição com fibras naturais de coco e cana-de-açúcar.
              </li>
              <li className="py-4">
                Ensaios complementares de durabilidade, segurança e desempenho térmico.
              </li>
              <li className="py-4">Documentação aberta para economia circular na construção civil.</li>
            </ul>
          </article>

          <article data-row className="border-t border-pine-teal/40 pt-5 lg:col-span-5">
            <h2 className="pps-h3 text-onyx">Documentação de referência</h2>
            <ul className="mt-8 space-y-4 text-base">
              {PROJECT_DOCUMENTS.map((doc) => (
                <li key={doc.id}>
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-pine-teal underline decoration-1 underline-offset-4 transition-colors hover:text-onyx hover:decoration-2"
                  >
                    {doc.title} ({doc.sizeLabel})
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}

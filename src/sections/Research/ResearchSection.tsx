import { useRef } from 'react';
import { Container, SectionHeader } from '@/components/ui';
import { PROJECT_DOCUMENTS } from '@/data';
import { useEditorialMotion } from '@/hooks';

export function ResearchSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  return (
    <section
      id="pesquisa"
      ref={sectionRef}
      className="border-b border-pine-teal/25 bg-paper py-[var(--pps-space-section-md)]"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeader
            indexCode="05"
            eyebrow="Acervo Documental"
            title="Documentação científica e continuidade da pesquisa"
            description="Acesso direto aos documentos oficiais do projeto e às frentes futuras investigadas com fibras naturais de coco e cana-de-açúcar."
            titleScale="compact"
          />
        </div>

        {/* Índice documental */}
        <ul data-reveal-rows className="border-b border-pine-teal/40 lg:col-span-7">
          {PROJECT_DOCUMENTS.map((doc, index) => (
            <li key={doc.id} data-row>
              <a
                href={doc.href}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-x-8 gap-y-4 border-t border-pine-teal/40 px-0 py-8 transition-colors duration-300 hover:bg-white sm:grid-cols-12 sm:py-10 sm:hover:px-4"
              >
                <span className="pps-mono text-pine-teal sm:col-span-1">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="block space-y-3 sm:col-span-8">
                  <span className="pps-h3 block text-onyx transition-transform duration-300 group-hover:translate-x-1">
                    {doc.title}
                  </span>
                  <span className="block text-[0.9375rem] leading-relaxed text-onyx/80">
                    {doc.subtitle}
                  </span>
                </span>

                <span className="pps-mono flex flex-wrap gap-x-4 gap-y-1 text-onyx/70 sm:col-span-3 sm:flex-col sm:items-end sm:text-right">
                  <span>{doc.pages} pág.</span>
                  <span>{doc.sizeLabel}</span>
                  <span className="mt-1 font-semibold text-pine-teal underline decoration-1 underline-offset-4 group-hover:decoration-2">
                    Abrir documento →
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

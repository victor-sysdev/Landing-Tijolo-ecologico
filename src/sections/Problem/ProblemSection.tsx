import { useRef } from 'react';
import { useEditorialMotion } from '@/hooks';
import { DocumentaryFigure } from './DocumentaryFigure';
import { PROBLEM_DOCUMENTARY_PHOTOS, VERIFIED_SDGS } from './problemData';

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  return (
    <section
      id="problema"
      ref={sectionRef}
      aria-labelledby="problema-titulo-ato-1"
      className="relative overflow-x-clip border-b border-pine-teal/20 bg-surface-base text-onyx"
    >
      {/* Cabeçalho curatorial da exposição em três atos */}
      <div className="border-b border-pine-teal/15 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.01em] text-medium-jungle">
              [EXPOSIÇÃO CONTEXTUAL]
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-pine-teal/25" />
            <span className="font-mono text-xs tracking-[0.01em] text-pine-teal">
              Do Resíduo ao Recurso
            </span>
          </div>

          <nav
            aria-label="Atos do contexto ambiental"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-[0.01em] text-onyx/65"
          >
            <a href="#ato-problema-ambiental" className="transition-colors hover:text-pine-teal">
              01 · O Problema Ambiental
            </a>
            <a href="#ato-modelo-convencional" className="transition-colors hover:text-pine-teal">
              02 · O Modelo Convencional
            </a>
            <a href="#ato-alinhamento-global" className="transition-colors hover:text-pine-teal">
              03 · Compromissos Globais
            </a>
          </nav>
        </div>
      </div>

      {/* ATO 01 — O PROBLEMA AMBIENTAL */}
      <div
        id="ato-problema-ambiental"
        className="mx-auto max-w-[1440px] px-5 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:px-12 lg:pt-28 lg:pb-32"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Coluna editorial (5/12) */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5 lg:pt-2">
            <div className="space-y-6">
              <p className="font-mono text-xs font-medium tracking-[0.01em] text-pine-teal">
                [01 — DELIMITAÇÃO DO PROBLEMA]
              </p>

              <h2
                id="problema-titulo-ato-1"
                data-reveal-title
                className="pps-h2 text-onyx"
              >
                <span className="pps-mask">
                  <span data-title-line className="block">
                    O custo invisível
                  </span>
                </span>
                <span className="pps-mask">
                  <span data-title-line className="block text-pine-teal">
                    do plástico.
                  </span>
                </span>
              </h2>

              <p className="max-w-[42ch] text-base leading-relaxed text-onyx/80 sm:text-lg">
                O descarte inadequado de garrafas PET contribui para a poluição ambiental. O acúmulo
                desses resíduos pode comprometer sistemas de drenagem e afetar rios, solos e
                oceanos.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div data-reveal-line className="pps-draw h-px w-full bg-pine-teal/35" />

              <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="space-y-1.5">
                  <dt className="font-mono text-xs tracking-[0.01em] text-onyx/55">
                    Consequência Urbana
                  </dt>
                  <dd className="text-sm leading-relaxed text-onyx/85">
                    Obstrução de bueiros e redes de drenagem, potencializando enchentes e
                    contaminação hídrica.
                  </dd>
                </div>

                <div className="space-y-1.5">
                  <dt className="font-mono text-xs tracking-[0.01em] text-onyx/55">
                    Matéria-Prima Investigada
                  </dt>
                  <dd className="text-sm leading-relaxed text-onyx/85">
                    Politereftalato de etileno (PET) recuperado como matriz polimérica impermeável.
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Coluna fotográfica dominante (~58% no desktop: 7/12) */}
          <div className="lg:col-span-7">
            <DocumentaryFigure
              photo={PROBLEM_DOCUMENTARY_PHOTOS.petPollution}
              aspectClassName="aspect-[4/3]"
            />
          </div>
        </div>
      </div>

      {/* Linha divisória estrutural */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div data-reveal-line className="pps-draw h-px w-full bg-pine-teal/30" />
      </div>

      {/* ATO 02 — O MODELO CONVENCIONAL */}
      <div
        id="ato-modelo-convencional"
        className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
      >
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.01em] text-pine-teal">
              [02 — CONTEXTO PRODUTIVO]
            </p>

            <h2
              data-reveal-title
              className="pps-h2 pps-h2-compact text-onyx"
            >
              <span className="pps-mask">
                <span data-title-line className="block">
                  Produzir também tem um custo.
                </span>
              </span>
            </h2>
          </div>

          <p className="max-w-[46ch] text-sm leading-relaxed text-onyx/75 sm:text-base lg:col-span-5">
            A motivação do PPS nasce na interseção entre dois passivos ambientais paralelos: o
            acúmulo urbano de plásticos e o impacto da fabricação cerâmica convencional.
          </p>
        </div>

        {/* Linha gráfica conectando os dois problemas (A ↔ B) */}
        <div className="mb-12 grid gap-6 border-y border-pine-teal/20 py-8 md:grid-cols-12 md:items-center">
          <div className="space-y-2 md:col-span-5">
            <span className="font-mono text-xs font-semibold tracking-[0.01em] text-medium-jungle">
              Eixo A · Pós-Consumo
            </span>
            <h3 className="font-display text-lg font-semibold text-onyx">
              Descarte de resíduos plásticos
            </h3>
            <p className="text-sm leading-relaxed text-onyx/75">
              Embalagens PET de lenta degradação permanecem dispersas no solo, nos cursos d’água e
              nos sistemas de drenagem quando não reinseridas na economia circular.
            </p>
          </div>

          <div className="hidden md:col-span-2 md:flex md:items-center md:justify-center">
            <div className="flex w-full items-center gap-2">
              <span className="h-2 w-2 shrink-0 bg-pine-teal" aria-hidden="true" />
              <div data-reveal-line className="pps-draw h-[2px] w-full bg-pine-teal/40" />
              <span className="h-2 w-2 shrink-0 bg-lime-moss" aria-hidden="true" />
            </div>
          </div>

          <div className="space-y-2 md:col-span-5">
            <span className="font-mono text-xs font-semibold tracking-[0.01em] text-pine-teal">
              Eixo B · Produção Tradicional
            </span>
            <h3 className="font-display text-lg font-semibold text-onyx">
              Extração de argila e queima cerâmica
            </h3>
            <p className="text-sm leading-relaxed text-onyx/75">
              A olaria convencional envolve extração de argila — associada à degradação de solos,
              retirada de vegetação ciliar e lixiviação — além de processos térmicos intensivos.
            </p>
          </div>
        </div>

        {/* Composição horizontal assimétrica: fotografia cerâmica + faixa técnica de temperatura */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <DocumentaryFigure
              photo={PROBLEM_DOCUMENTARY_PHOTOS.brickKiln}
              aspectClassName="aspect-[3/2]"
            />
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="font-mono text-xs tracking-[0.01em] text-onyx/60">
                Processo Térmico na Cerâmica Vermelha
              </p>
              <p className="text-base leading-relaxed text-onyx/80">
                Na fabricação de tijolos cerâmicos tradicionais, após a extração e moldagem da
                argila, os blocos passam por cozimento prolongado em fornos — frequentemente
                alimentados com lenha — para atingir solidificação estrutural.
              </p>
            </div>

            {/* Destaque técnico do dado térmico em IBM Plex Mono (sem universalizar) */}
            <aside
              aria-label="Parâmetro térmico citado no relatório do PPS"
              className="border-l-[3px] border-lime-moss bg-onyx p-6 text-alice-blue sm:p-8"
            >
              <p className="font-mono text-xs tracking-[0.01em] text-lime-moss">
                Dado Documentado · Relatório PPS
              </p>
              <p className="mt-3 font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                800 °C — 1.100 °C
              </p>
              <p className="mt-3 text-sm leading-relaxed text-alice-blue/80">
                Intervalo de temperatura citado no Plano de Pesquisa e no Relatório do PPS para a
                queima em fornos de tijolos cerâmicos convencionais, etapa associada ao consumo de
                lenha e à emissão de gases de efeito estufa (GEE).
              </p>
            </aside>
          </div>
        </div>
      </div>

      {/* ATO 03 — OBJETIVOS DE DESENVOLVIMENTO SUSTENTÁVEL */}
      <div
        id="ato-alinhamento-global"
        className="border-t border-pine-teal/20 bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.01em] text-pine-teal">
                [03 — ALINHAMENTO GLOBAL]
              </p>

              <h2
                data-reveal-title
                className="pps-h2 pps-h2-compact text-onyx"
              >
                <span className="pps-mask">
                  <span data-title-line className="block">
                    Um desafio local conectado
                  </span>
                </span>
                <span className="pps-mask">
                  <span data-title-line className="block text-pine-teal">
                    a objetivos globais.
                  </span>
                </span>
              </h2>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <p className="text-sm leading-relaxed text-onyx/80 sm:text-base">
                Os relatórios do PPS (Seção 3.2 do Plano de Pesquisa e Seção 3.5 do Relatório
                Técnico) e o texto introdutório do pôster FENIIC vinculam a pesquisa a{' '}
                <strong className="font-semibold text-onyx">
                  sete Objetivos de Desenvolvimento Sustentável (ODS 6, 7, 8, 9, 11, 12 e 15)
                </strong>{' '}
                da Agenda 2030 da ONU.
              </p>
              <p className="font-mono text-xs leading-relaxed text-onyx/55">
                Nota documental: a faixa gráfica do rodapé do pôster FENIIC exibiu 6 selos (7, 8, 9,
                11, 12 e 15), mas o ODS 6 consta expressamente no texto do próprio pôster e nas
                seções específicas de ambos os relatórios escritos.
              </p>
            </div>
          </div>

          <div data-reveal-line className="pps-draw mb-10 h-px w-full bg-pine-teal/30" />

          {/* Grade editorial dos 7 ODS oficiais */}
          <ol
            data-reveal-rows
            className="grid grid-cols-1 border-t border-l border-pine-teal/20 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7"
          >
            {VERIFIED_SDGS.map((sdg) => (
              <li
                key={sdg.number}
                data-row
                className="group relative flex flex-col justify-between border-r border-b border-pine-teal/20 bg-surface-base/45 p-5 transition-colors duration-200 hover:bg-alice-blue/35"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.01em] text-pine-teal">
                      {sdg.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-pine-teal/30 transition-colors group-hover:bg-medium-jungle"
                    />
                  </div>

                  <div className="w-20 shrink-0 sm:w-22 xl:w-full xl:max-w-[112px]">
                    <img
                      src={sdg.iconSrc}
                      alt={sdg.iconAlt}
                      width={112}
                      height={112}
                      loading="lazy"
                      decoding="async"
                      className="aspect-square h-auto w-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-sm font-semibold leading-snug text-onyx">
                    {sdg.name}
                  </h3>
                </div>

                <p className="mt-4 border-t border-pine-teal/15 pt-3 text-xs leading-relaxed text-onyx/75">
                  {sdg.ppsRelation}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-6 font-mono text-xs tracking-[0.1em] text-onyx/55">
            Ícones oficiais: Nações Unidas Brasil (brasil.un.org/pt-br/sdgs) · Relação com o
            projeto extraída do Relatório PPS (Seção 3.5).
          </p>
        </div>
      </div>
    </section>
  );
}

import { useLayoutEffect, type RefObject } from 'react';
import { ensureGsapRegistered, prefersReducedMotion, ScrollTrigger } from '@/lib/gsap';

/**
 * Linguagem de movimento única do PPS. Cada gesto tem uma função editorial:
 *
 *  - `[data-reveal-photo="up|left"]`  fotografia revelada por recorte (clip-path)
 *  - `[data-reveal-title]`            título revelado por máscara de linha (`[data-title-line]`)
 *  - `[data-reveal-line]`             régua que se desenha da esquerda para a direita
 *  - `[data-reveal-rows]`             lista cujas linhas (`[data-row]`) entram em sequência curta
 *  - `[data-scrub-root]`              container de uma régua vertical (`[data-scrub-line]`)
 *                                     desenhada conforme a rolagem — o fio do processo
 *
 * Escopos aninhados: um descendente marcado com `[data-motion-scope]` (por exemplo, a grade
 * da galeria, remontada a cada filtro) é animado apenas pelo próprio hook, nunca pelo pai.
 *
 * Os estados iniciais são definidos exclusivamente pelo GSAP: sem JavaScript ou com
 * `prefers-reduced-motion`, todo o conteúdo permanece visível e legível.
 */
export function useEditorialMotion(containerRef: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const gsap = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    const owned = (selector: string): HTMLElement[] =>
      gsap.utils.toArray<HTMLElement>(selector, root).filter((element) => {
        const scope = element.closest('[data-motion-scope]');
        return scope === null || scope === root;
      });

    const ctx = gsap.context(() => {
      mm.add(
        {
          isDesktop: '(min-width: 768px)',
        },
        (context) => {
          const isDesktop = context.conditions?.['isDesktop'] ?? true;
          const photoDuration = isDesktop ? 1.1 : 0.8;
          const titleDuration = isDesktop ? 0.85 : 0.65;
          const lineDuration = isDesktop ? 0.9 : 0.65;

          // Fotografias — recorte controlado, sem zoom
          for (const wrapper of owned('[data-reveal-photo]')) {
            const fromLeft = wrapper.dataset['revealPhoto'] === 'left';
            gsap.fromTo(
              wrapper,
              { clipPath: fromLeft ? 'inset(0% 100% 0% 0%)' : 'inset(100% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: photoDuration,
                ease: 'power3.inOut',
                clearProps: 'clipPath',
                scrollTrigger: { trigger: wrapper, start: 'top 88%', once: true },
              },
            );
          }

          // Títulos — máscara de linha
          for (const block of owned('[data-reveal-title]')) {
            const lines = gsap.utils.toArray<HTMLElement>('[data-title-line]', block);
            if (lines.length === 0) {
              continue;
            }
            gsap.fromTo(
              lines,
              { yPercent: 108 },
              {
                yPercent: 0,
                duration: titleDuration,
                stagger: 0.1,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: { trigger: block, start: 'top 90%', once: true },
              },
            );
          }

          // Réguas técnicas
          for (const line of owned('[data-reveal-line]')) {
            gsap.fromTo(
              line,
              { scaleX: 0 },
              {
                scaleX: 1,
                transformOrigin: 'left center',
                duration: lineDuration,
                ease: 'power2.inOut',
                clearProps: 'transform',
                scrollTrigger: { trigger: line, start: 'top 92%', once: true },
              },
            );
          }

          // Listas: entrada sequencial curta e sem opacidade total
          for (const list of owned('[data-reveal-rows]')) {
            const rows = gsap.utils.toArray<HTMLElement>('[data-row]', list);
            if (rows.length === 0) {
              continue;
            }
            gsap.fromTo(
              rows,
              { y: isDesktop ? 28 : 16, opacity: 0.001 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: { trigger: list, start: 'top 85%', once: true },
              },
            );
          }

          // Fio do processo — única animação ligada à rolagem
          for (const scrubRoot of owned('[data-scrub-root]')) {
            const scrubLine = scrubRoot.querySelector<HTMLElement>('[data-scrub-line]');
            if (!scrubLine) {
              continue;
            }
            gsap.fromTo(
              scrubLine,
              { scaleY: 0 },
              {
                scaleY: 1,
                transformOrigin: 'top center',
                ease: 'none',
                scrollTrigger: {
                  trigger: scrubRoot,
                  start: 'top 70%',
                  end: 'bottom 70%',
                  scrub: 0.4,
                },
              },
            );
          }
        },
      );
    }, root);

    // Webfonts alteram a métrica do texto: recalcula os gatilhos quando estiverem prontas
    let disposed = false;
    void document.fonts.ready.then(() => {
      if (!disposed) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      disposed = true;
      mm.revert();
      ctx.revert();
    };
  }, [containerRef]);
}

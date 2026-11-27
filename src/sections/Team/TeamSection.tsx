import { useRef } from 'react';
import { Badge, Container, SectionHeader } from '@/components/ui';
import { PROJECT_IDENTITY, PROJECT_TEAM } from '@/data';
import { useEditorialMotion } from '@/hooks';
import { cn } from '@/lib/cn';
import type { TeamMember } from '@/types';

interface CreditGroup {
  readonly role: TeamMember['role'];
  readonly columns: string;
  readonly nameClassName: string;
}

/** Autoria em destaque; orientação e coorientação em hierarquia decrescente. */
const CREDIT_GROUPS: readonly CreditGroup[] = [
  {
    role: 'Estudante',
    columns: 'lg:col-span-6',
    nameClassName: 'text-[clamp(1.6rem,1rem+2.3vw,2.9rem)] leading-[1.05]',
  },
  {
    role: 'Orientador(a)',
    columns: 'lg:col-span-3',
    nameClassName: 'text-[clamp(1.2rem,1rem+0.9vw,1.6rem)] leading-tight',
  },
  {
    role: 'Coorientador(a)',
    columns: 'lg:col-span-3',
    nameClassName: 'text-[clamp(1.2rem,1rem+0.9vw,1.6rem)] leading-tight',
  },
];

export function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialMotion(sectionRef);

  return (
    <section
      id="equipe"
      ref={sectionRef}
      className="border-b border-pine-teal/25 bg-paper py-[var(--pps-space-section-md)]"
    >
      <Container>
        <SectionHeader
          indexCode="07"
          eyebrow="Autoria & Orientação"
          title="Equipe pesquisadora e instituição"
          description={`${PROJECT_IDENTITY.institution} · Início documentado em ${PROJECT_IDENTITY.startDate}.`}
          layout="split"
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {PROJECT_IDENTITY.events.map((eventName) => (
            <Badge key={eventName} tone="jungle">
              {eventName}
            </Badge>
          ))}
        </div>

        <div data-reveal-rows className="mt-16 grid gap-14 sm:mt-24 lg:grid-cols-12 lg:gap-12">
          {CREDIT_GROUPS.map((group) => (
            <section
              key={group.role}
              data-row
              aria-label={group.role}
              className={cn('border-t border-pine-teal/40 pt-4', group.columns)}
            >
              <h3 className="pps-mono font-medium text-pine-teal">{group.role}</h3>
              <ul className="mt-6 space-y-5">
                {PROJECT_TEAM.filter((member) => member.role === group.role).map((member) => (
                  <li
                    key={member.name}
                    className={cn(
                      'font-display font-semibold tracking-[-0.03em] text-onyx',
                      group.nameClassName,
                    )}
                  >
                    {member.name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}

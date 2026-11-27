import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeTone = 'pine' | 'jungle' | 'moss' | 'alice' | 'onyx';

interface BadgeProps {
  readonly children: ReactNode;
  readonly tone?: BadgeTone;
  readonly className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  pine: 'border-pine-teal/40 text-pine-teal',
  jungle: 'border-medium-jungle/60 text-pine-teal',
  moss: 'border-lime-moss bg-lime-moss/25 text-onyx',
  alice: 'border-pine-teal/30 text-onyx',
  onyx: 'border-onyx bg-onyx text-alice-blue',
};

/** Selo plano, de uso restrito — apenas onde identifica uma instituição ou evento. */
export function Badge({ children, tone = 'pine', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'pps-mono inline-flex items-center gap-1.5 border px-2.5 py-1 font-medium',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

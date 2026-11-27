import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface ContainerProps {
  readonly children: ReactNode;
  readonly className?: string;
}

/** Contêiner editorial de largura controlada (1440 px) com margens que crescem por breakpoint. */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12', className)}>
      {children}
    </div>
  );
}

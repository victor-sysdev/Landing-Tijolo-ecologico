import { ArrowUpRight } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BrandMark } from '@/components/shared';
import { Container } from '@/components/ui';
import { PRIMARY_NAVIGATION } from '@/data';
import { cn } from '@/lib/cn';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-pine-teal/25 bg-paper/92 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link to="/" aria-label="PPS — Página inicial" className="focus-visible:outline-offset-4">
          <BrandMark />
        </Link>

        <nav aria-label="Navegação principal" className="flex items-center gap-5 sm:gap-8">
          {PRIMARY_NAVIGATION.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'pps-link text-sm',
                  isActive ? 'text-pine-teal' : 'text-onyx/75 hover:text-pine-teal',
                  isActive ? 'bg-[length:100%_3px]' : 'bg-[length:0%_1px] hover:bg-[length:100%_2px]',
                )
              }
            >
              <span>{item.label}</span>
              {item.to === '/apoiar' ? (
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              ) : null}
            </NavLink>
          ))}
        </nav>
      </Container>
    </header>
  );
}

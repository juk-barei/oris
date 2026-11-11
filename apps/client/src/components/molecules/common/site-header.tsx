import { Link } from '@tanstack/react-router';
import { cn } from 'cn';

export interface SiteHeaderProps {
  active?: 'games' | 'overview';
  className?: string;
}

const navLinkClassName = 'text-xs text-gray-600 hover:text-gray-900';
const activeNavLinkClassName = 'text-xs font-semibold text-primary';

export function SiteHeader({ active = 'games', className }: SiteHeaderProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-10 border-b border-gray-200 bg-white',
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-sm font-bold text-white">
            O
          </span>
          <span className="text-sm font-bold tracking-tight">Oris</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-5">
          <Link
            to="/games"
            className={
              active === 'games' ? activeNavLinkClassName : navLinkClassName
            }
          >
            Games
          </Link>
          <Link
            to="/"
            className={
              active === 'overview' ? activeNavLinkClassName : navLinkClassName
            }
          >
            Overview
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;

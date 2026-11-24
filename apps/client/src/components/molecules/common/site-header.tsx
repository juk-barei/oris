import { Link } from '@tanstack/react-router';
import { cn } from 'cn';
import { Badge, buttonVariants } from '@/components/atom';
import { en } from '@/i18n';

export interface SiteHeaderProps {
  active?: 'games' | 'overview';
  variant?: 'default' | 'landing';
  className?: string;
}

const navLinkClassName = 'text-xs text-ink-muted hover:text-ink';
const activeNavLinkClassName = 'text-xs font-semibold text-action';

export function SiteHeader({
  active = 'games',
  variant = 'default',
  className,
}: SiteHeaderProps) {
  if (variant === 'landing') {
    return (
      <header
        className={cn(
          'sticky top-0 z-10 border-b border-line bg-surface',
          className,
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-sm bg-action text-sm font-bold text-on-action"
            >
              O
            </span>
            <span className="text-sm font-bold tracking-tight">
              {en.landingNav.brand}
            </span>
            <Badge variant="outline" className="hidden sm:inline-flex">
              {en.landingNav.devBadge}
            </Badge>
          </Link>

          <nav
            aria-label="Landing sections"
            className="hidden items-center gap-6 md:flex"
          >
            <a href="#overview" className={navLinkClassName}>
              {en.landingNav.overview}
            </a>
            <a href="#games" className={navLinkClassName}>
              {en.landingNav.sampleGames}
            </a>
            <a href="#methodology" className={navLinkClassName}>
              {en.landingNav.methodology}
            </a>
          </nav>

          <Link
            to="/games"
            className={buttonVariants({
              size: 'sm',
              className: 'px-3 py-1.5 text-xs font-semibold',
            })}
          >
            {en.landingNav.exploreGames}
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-10 border-b border-line bg-surface',
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-sm bg-action text-sm font-bold text-on-action"
          >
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

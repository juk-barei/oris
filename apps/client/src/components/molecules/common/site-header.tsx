import { Link } from '@tanstack/react-router';
import { cn } from 'cn';
import { Badge, buttonVariants } from '@/components/atom';
import { useLanguage } from '@/i18n';

export interface SiteHeaderProps {
  active?: 'games' | 'overview';
  variant?: 'default' | 'landing';
  className?: string;
}

const navLinkClassName = 'text-xs text-ink-muted hover:text-ink';
const activeNavLinkClassName = 'text-xs font-semibold text-action';

function LanguageSwitcher() {
  const { language, dict, setLanguage } = useLanguage();
  const isKhmer = language === 'km';
  const currentLabel = isKhmer ? dict.language.khmer : dict.language.english;

  return (
    <div className="flex items-center gap-1.5" data-slot="language-switcher">
      <span
        aria-hidden="true"
        className={cn(
          'text-[10px] font-semibold',
          isKhmer ? 'text-ink-subtle' : 'text-ink',
        )}
      >
        EN
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={isKhmer}
        aria-label={`${dict.language.label}: ${currentLabel}`}
        onClick={() => setLanguage(isKhmer ? 'en' : 'km')}
        className="relative inline-flex h-5 w-10 shrink-0 cursor-pointer items-center rounded-full border border-line-strong bg-line p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
      >
        <span
          aria-hidden="true"
          className={cn(
            'block h-4 w-4 rounded-full bg-action transition-transform duration-100',
            isKhmer ? 'translate-x-5' : 'translate-x-0.5',
          )}
        />
      </button>
      <span
        aria-hidden="true"
        className={cn(
          'text-[10px] font-semibold',
          isKhmer ? 'text-ink' : 'text-ink-subtle',
        )}
      >
        ខ្មែរ
      </span>
    </div>
  );
}

export function SiteHeader({
  active = 'games',
  variant = 'default',
  className,
}: SiteHeaderProps) {
  const { dict } = useLanguage();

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
              {dict.landingNav.brand}
            </span>
            <Badge variant="outline" className="hidden sm:inline-flex">
              {dict.landingNav.devBadge}
            </Badge>
          </Link>

          <nav
            aria-label={dict.landingNav.navLabel}
            className="hidden items-center gap-6 md:flex"
          >
            <a href="#overview" className={navLinkClassName}>
              {dict.landingNav.overview}
            </a>
            <a href="#games" className={navLinkClassName}>
              {dict.landingNav.sampleGames}
            </a>
            <a href="#methodology" className={navLinkClassName}>
              {dict.landingNav.methodology}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              to="/games"
              className={buttonVariants({
                size: 'sm',
                className: 'px-3 py-1.5 text-xs font-semibold',
              })}
            >
              {dict.landingNav.exploreGames}
            </Link>
          </div>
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
          <span className="text-sm font-bold tracking-tight">
            {dict.landingNav.brand}
          </span>
        </Link>

        <nav
          aria-label={dict.header.primaryNav}
          className="flex items-center gap-5"
        >
          <Link
            to="/games"
            className={
              active === 'games' ? activeNavLinkClassName : navLinkClassName
            }
          >
            {dict.header.games}
          </Link>
          <Link
            to="/"
            className={
              active === 'overview' ? activeNavLinkClassName : navLinkClassName
            }
          >
            {dict.landingNav.overview}
          </Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;

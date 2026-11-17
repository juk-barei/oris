import type { ReactNode } from 'react';
import { Link, type ErrorComponentProps } from '@tanstack/react-router';
import { Search, TriangleAlert, WifiOff } from 'lucide-react';
import { Button, buttonVariants } from '@/components/atom';
import {
  EmptyState,
  LoadingState,
  SiteFooter,
  SiteHeader,
} from '@/components/molecules/common';

function GamePageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader active="games" />

      <main className="mx-auto flex min-h-[calc(100vh-8.5rem)] max-w-6xl items-center justify-center px-5 py-10 md:py-14">
        {children}
      </main>

      <SiteFooter />
    </div>
  );
}

function GameStateActions({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {onRetry && (
        <Button
          type="button"
          size="sm"
          onClick={onRetry}
          className="text-xs font-semibold"
        >
          Try again
        </Button>
      )}
      <Link
        to="/games"
        className={buttonVariants({
          variant: onRetry ? 'outline' : 'default',
          size: 'sm',
          className: 'text-xs font-semibold',
        })}
      >
        Back to catalog
      </Link>
    </div>
  );
}

export function GameDetailLoading() {
  return (
    <GamePageShell>
      <LoadingState
        className="w-full max-w-md px-6"
        headingLevel={1}
        title="Loading game analysis"
        description="Fetching the reference figures and rule set for this game."
      />
    </GamePageShell>
  );
}

export interface GameDetailUnavailableProps {
  message?: string;
  onRetry?: () => void;
}

export function GameDetailUnavailable({
  message,
  onRetry,
}: GameDetailUnavailableProps) {
  return (
    <GamePageShell>
      <EmptyState
        className="w-full max-w-md px-6 py-12"
        headingLevel={1}
        icon={<WifiOff aria-hidden="true" className="h-5 w-5" />}
        title="Game analysis unavailable"
        description={
          message ??
          'No analysis is available for this game yet. It may still be processing, or the data service may be temporarily unavailable.'
        }
        action={<GameStateActions onRetry={onRetry} />}
      />
    </GamePageShell>
  );
}

export interface GameDetailInvalidProps {
  onRetry?: () => void;
}

export function GameDetailInvalid({ onRetry }: GameDetailInvalidProps) {
  return (
    <GamePageShell>
      <EmptyState
        className="w-full max-w-md px-6 py-12"
        headingLevel={1}
        icon={<TriangleAlert aria-hidden="true" className="h-5 w-5" />}
        title="Game analysis data is invalid"
        description="The analysis returned for this game is incomplete or malformed, so the page stopped before showing unreliable figures. Retry, or return to the catalog."
        action={<GameStateActions onRetry={onRetry} />}
      />
    </GamePageShell>
  );
}

export interface GameDetailNotFoundProps {
  slug: string;
}

export function GameDetailNotFound({ slug }: GameDetailNotFoundProps) {
  return (
    <GamePageShell>
      <EmptyState
        className="w-full max-w-md px-6 py-12"
        headingLevel={1}
        icon={<Search aria-hidden="true" className="h-5 w-5" />}
        title="Game not found"
        description={`No catalog entry exists for “${slug}”. It may have been renamed or removed from the mock data set.`}
        action={<GameStateActions />}
      />
    </GamePageShell>
  );
}

export function GameDetailError({ reset }: ErrorComponentProps) {
  return (
    <GamePageShell>
      <EmptyState
        className="w-full max-w-md px-6 py-12"
        headingLevel={1}
        icon={<TriangleAlert aria-hidden="true" className="h-5 w-5" />}
        title="This game page could not be displayed"
        description="An unexpected error stopped this page from rendering. Retry, or return to the catalog."
        action={<GameStateActions onRetry={reset} />}
      />
    </GamePageShell>
  );
}

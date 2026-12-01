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
import { interpolate, useLanguage } from '@/i18n';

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
  const { dict } = useLanguage();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {onRetry && (
        <Button
          type="button"
          size="sm"
          onClick={onRetry}
          className="text-xs font-semibold"
        >
          {dict.gameStates.tryAgain}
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
        {dict.gameStates.backToCatalog}
      </Link>
    </div>
  );
}

interface GameStatePanelProps {
  icon: ReactNode;
  title: string;
  description: ReactNode;
  onRetry?: () => void;
}

function GameStatePanel({
  icon,
  title,
  description,
  onRetry,
}: GameStatePanelProps) {
  return (
    <GamePageShell>
      <EmptyState
        className="w-full max-w-md px-6 py-12"
        headingLevel={1}
        icon={icon}
        title={title}
        description={description}
        action={<GameStateActions onRetry={onRetry} />}
      />
    </GamePageShell>
  );
}

export function GameDetailLoading() {
  const { dict } = useLanguage();

  return (
    <GamePageShell>
      <LoadingState
        className="w-full max-w-md px-6"
        headingLevel={1}
        title={dict.gameStates.loadingTitle}
        description={dict.gameStates.loadingDescription}
      />
    </GamePageShell>
  );
}

export interface GameDetailUnavailableProps {
  onRetry?: () => void;
}

export function GameDetailUnavailable({ onRetry }: GameDetailUnavailableProps) {
  const { dict } = useLanguage();

  return (
    <GameStatePanel
      icon={<WifiOff aria-hidden="true" className="h-5 w-5" />}
      title={dict.gameStates.unavailableTitle}
      description={dict.gameStates.unavailableDescription}
      onRetry={onRetry}
    />
  );
}

export interface GameDetailInvalidProps {
  onRetry?: () => void;
}

export function GameDetailInvalid({ onRetry }: GameDetailInvalidProps) {
  const { dict } = useLanguage();

  return (
    <GameStatePanel
      icon={<TriangleAlert aria-hidden="true" className="h-5 w-5" />}
      title={dict.gameStates.invalidTitle}
      description={dict.gameStates.invalidDescription}
      onRetry={onRetry}
    />
  );
}

export interface GameDetailNotFoundProps {
  slug: string;
}

export function GameDetailNotFound({ slug }: GameDetailNotFoundProps) {
  const { dict } = useLanguage();

  return (
    <GameStatePanel
      icon={<Search aria-hidden="true" className="h-5 w-5" />}
      title={dict.gameStates.notFoundTitle}
      description={interpolate(dict.gameStates.notFoundDescription, { slug })}
    />
  );
}

export function GameDetailError({ reset }: ErrorComponentProps) {
  const { dict } = useLanguage();

  return (
    <GameStatePanel
      icon={<TriangleAlert aria-hidden="true" className="h-5 w-5" />}
      title={dict.gameStates.errorTitle}
      description={dict.gameStates.errorDescription}
      onRetry={reset}
    />
  );
}

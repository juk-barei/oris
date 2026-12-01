import { Link } from '@tanstack/react-router';
import { buttonVariants } from '@/components/atom';
import { SiteFooter, SiteHeader } from '@/components/molecules/common';
import {
  CoverageSummary,
  CtaBanner,
  HouseEdgeCard,
  MethodologySection,
  SampleGamesTable,
  ValuePropositionStrip,
} from '@/components/molecules/landing';
import { useLanguage } from '@/i18n';
import { games, getGameBySlug } from '@/lib/games';

const landingGames = [
  { slug: 'blackjack-6d-s17', shortLabel: 'Blackjack' },
  { slug: 'european-roulette', shortLabel: 'Roulette' },
  { slug: 'jacks-or-better', shortLabel: 'Jacks or Better' },
  { slug: 'slots-sample-a', shortLabel: 'Slots A' },
  { slug: 'baccarat-banker', shortLabel: 'Baccarat' },
].flatMap(({ slug, shortLabel }) => {
  const game = getGameBySlug(slug);

  return game ? [{ game, shortLabel }] : [];
});

const sampleGames = landingGames.map(({ game }) => game);

const houseEdgeRows = landingGames.map(({ game, shortLabel }) => ({
  label: shortLabel,
  value: game.houseEdgePercent,
}));

export function LandingPage() {
  const { dict } = useLanguage();

  return (
    <div className="min-h-screen bg-surface text-ink">
      <SiteHeader variant="landing" />

      <main>
        <section
          id="overview"
          aria-label={dict.landingNav.overview}
          className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:pt-20"
        >
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h1 className="max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
                {dict.landingHero.title}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted">
                {dict.landingHero.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/games"
                  className={buttonVariants({ className: 'px-4 text-xs' })}
                >
                  {dict.landingHero.exploreGames}
                </Link>
                <a
                  href="#methodology"
                  className={buttonVariants({
                    variant: 'outline',
                    className: 'px-4 text-xs',
                  })}
                >
                  {dict.landingHero.readMethodology}
                </a>
              </div>
            </div>

            <HouseEdgeCard rows={houseEdgeRows} />
          </div>

          <ValuePropositionStrip />
        </section>

        <CoverageSummary gamesCount={games.length} />

        <SampleGamesTable games={sampleGames} />

        <MethodologySection />

        <CtaBanner />
      </main>

      <SiteFooter variant="landing" />
    </div>
  );
}

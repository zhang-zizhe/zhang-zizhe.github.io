import Link from 'next/link';
import DotCard from '../components/DotCard';
import SiteFrame from '../components/SiteFrame';
import { siteConfig } from '../data/siteConfig';

export const metadata = {
  title: `Board Games | ${siteConfig.profile.name}`,
  description: 'Play Salem 1692, Coup, and Avalon with friends in your browser, online or over a local network.',
  alternates: { canonical: '/board-games/' },
};

const games = [
  {
    slug: 'salem',
    title: 'Salem 1692',
    cover: 'town.webp',
    players: '2–12',
    minutes: '20–40',
    description: 'Put your neighbors on trial and expose the witches before you become one yourself.',
  },
  {
    slug: 'coup',
    title: 'Coup',
    cover: 'city.webp',
    players: '2–10',
    minutes: '15–30',
    description: 'Claim the Duke’s tax, even without the Duke. Who will risk calling your bluff?',
  },
  {
    slug: 'avalon',
    title: 'Avalon',
    cover: 'lake.svg',
    players: '5–10',
    minutes: '30–45',
    description: 'Choose who goes on each quest and keep Merlin’s identity from the assassin.',
  },
];

function GameCard({ game }) {
  const { slug, title, cover, players, minutes, description } = game;

  return (
    <DotCard className="h-full">
      <article className="group relative flex h-full flex-col border border-line/60 bg-panelSoft transition duration-300 hover:border-accent/55 focus-within:border-accent motion-safe:hover:-translate-y-1">
        <div className="aspect-video overflow-hidden border-b border-line/50 bg-panel">
          <img
            src={`${siteConfig.branding.siteUrl}/${slug}/public/art/${cover}`}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-user-group text-accent/90" aria-hidden="true" />
              {players} players
            </span>
            <span className="flex items-center gap-2">
              <i className="fa-regular fa-clock text-accent/90" aria-hidden="true" />
              {minutes} min
            </span>
          </div>
          <p className="mb-5 mt-4 text-sm leading-[1.7] text-muted/90">{description}</p>
          <div className="mt-auto flex items-center justify-between border-t border-line pt-3 text-sm">
            <a href={`/${slug}/`} aria-label={`Play ${title}`} className="font-semibold text-accent after:absolute after:inset-0 group-hover:text-ink">
              [Play →]
            </a>
            <a
              href={`${siteConfig.links.github}/${slug}`}
              aria-label={`${title} on GitHub`}
              className="theme-link relative z-10 py-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              [GitHub]
            </a>
          </div>
        </div>
      </article>
    </DotCard>
  );
}

export default function BoardGamesPage() {
  return (
    <SiteFrame>
      <main className="relative mx-auto flex min-h-[calc(100svh-8.25rem)] w-full max-w-6xl flex-col justify-center px-6 pb-14 pt-8 md:px-10 md:py-14 min-[1440px]:w-[60%] min-[1440px]:max-w-[965px]">
        <Link href="/#miscellaneous" className="theme-link mb-7 self-start text-sm">
          <span aria-hidden="true">← </span>{siteConfig.profile.name}
        </Link>
        <h1 className="flex items-baseline gap-3 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-ink md:text-4xl">
          <span className="code-marker" aria-hidden="true">#</span>
          Board Games
        </h1>
        <p className="mt-3 text-[15px] leading-[1.75] text-muted/90">
          <span className="code-marker" aria-hidden="true">// </span>
          One phone per player. Play online or over a local network.
        </p>
        <div className="mt-8 grid gap-8 min-[860px]:grid-cols-3 min-[860px]:gap-6">
          {games.map((game) => <GameCard key={game.slug} game={game} />)}
        </div>
        <p className="mt-10 text-xs leading-relaxed text-muted/75">
          Unofficial adaptations for personal, non-commercial play.
        </p>
      </main>
    </SiteFrame>
  );
}

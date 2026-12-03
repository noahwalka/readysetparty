import Image, { getImageProps } from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Gamepad2,
  Zap,
  Sparkles,
  UsersRound,
  MonitorSmartphone,
  ChevronRight,
  MoonStar,
} from "lucide-react";
import { categories, categorySlug, featured, games } from "@/lib/registry";
import GameCard from "@/components/game-card";
import { HomeGameSearch } from "@/components/game-search";
import Surprise from "@/components/surprise";
import Recent from "@/components/recent";
export default function Home() {
  const scene = { alt: "", loading: "eager", fetchPriority: "high" } as const;
  const { props: wideScene } = getImageProps({
    ...scene,
    src: "/art/party-lounge-hero.webp",
    width: 1672,
    height: 941,
    sizes: "73vw",
  });
  const { props: closeScene } = getImageProps({
    ...scene,
    src: "/art/party-lounge-focus.webp",
    width: 1080,
    height: 836,
    sizes: "100vw",
  });
  return (
    <div className="home">
      <section className="party-hero" aria-labelledby="party-tagline">
        <div className="party-scene" aria-hidden="true">
          <picture>
            <source
              media="(max-width: 700px)"
              srcSet={closeScene.srcSet}
              sizes={closeScene.sizes}
            />
            <img {...wideScene} alt="" />
          </picture>
        </div>
        <div className="party-hero-inner">
          <div className="party-hero-copy">
            <p className="party-count">
              <span />
              80+ PARTY GAMES
            </p>
            <h1 id="party-tagline">
              <span>Less scrolling.</span> <em>More laughing.</em>
            </h1>
            <p className="party-intro">
              Pick a game, gather your people, and turn any night into a good
              one.
            </p>
            <div className="party-actions">
              <Link className="primary" href="/games">
                <Gamepad2 aria-hidden="true" />
                Find a Game
                <ArrowRight aria-hidden="true" />
              </Link>
              <Surprise slugs={games.map((game) => game.slug)} hero />
            </div>
          </div>
          <ul className="party-benefits" aria-label="Ways to play">
            <li>
              <Zap aria-hidden="true" /> No setup needed
            </li>
            <li>
              <MonitorSmartphone aria-hidden="true" /> Works on any device
            </li>
            <li>
              <UsersRound aria-hidden="true" /> Perfect for any group
            </li>
          </ul>
        </div>
      </section>
      <div className="wrap home-library">
        <HomeGameSearch>
          <section className="section-block">
            <div className="section-heading">
              <div>
                <h2>
                  Featured games<span className="heading-dot">.</span>
                </h2>
              </div>
              <Link className="more-link" href="/games">
                View all games <ArrowRight size={16} />
              </Link>
            </div>
            <div className="card-grid">
              {featured.map((g) => (
                <GameCard game={g} key={g.slug} />
              ))}
            </div>
          </section>
        </HomeGameSearch>
        <section className="section-block">
          <div className="section-heading">
            <h2>Browse by category</h2>
          </div>
          <div className="category-grid">
            {categories.map((c) => (
              <Link href={"/categories/" + categorySlug(c)} key={c}>
                <Sparkles size={16} />
                {c}
                <ChevronRight size={16} />
              </Link>
            ))}
          </div>
        </section>
        <section className="after-promo" aria-labelledby="after-promo-title">
          <div className="after-promo-copy">
            <span className="after-kicker">
              <MoonStar size={15} />
              OPTIONAL 18+ DECKS
            </span>
            <h2 id="after-promo-title">
              After Dark<span>.</span>
            </h2>
            <p>
              For grown-up game nights: candid questions, sharper jokes, and a
              little more to talk about.
            </p>
            <Link href="/after-dark" className="secondary">
              Explore After Dark <ArrowRight size={16} />
            </Link>
          </div>
          <Image
            src="/art/after-dark.webp"
            width={780}
            height={520}
            sizes="(max-width:600px) 35vw, 400px"
            alt=""
          />
        </section>
        <Recent />
      </div>
    </div>
  );
}

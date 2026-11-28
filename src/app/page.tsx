import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  LayoutGrid,
  Sparkles,
  Users,
  MonitorSmartphone,
  ChevronRight,
} from "lucide-react";
import { categories, categorySlug, featured, games } from "@/lib/registry";
import GameCard from "@/components/game-card";
import Surprise from "@/components/surprise";
import Recent from "@/components/recent";
export default function Home() {
  return (
    <div className="wrap home">
      <section className="hero">
        <Image
          className="hero-art"
          alt=""
          src="/art/hero.webp"
          width={1200}
          height={800}
          priority
        />
        <div className="hero-copy">
          <div className="hero-tag">
            <span />
            80 PARTY GAMES
          </div>
          <h1>
            One phone.
            <br />
            <em>Everyone in.</em>
          </h1>
          <p>Pick a game, gather your people, and get the party started.</p>
          <div className="hero-actions">
            <Link className="primary" href="/games">
              <LayoutGrid size={17} />
              Find a game
              <ArrowRight size={16} />
            </Link>
            <Surprise slugs={games.map((g) => g.slug)} />
          </div>
          <div className="hero-spec">
            <span>
              <Users size={14} />
              In-person play
            </span>
            <i />
            <span>
              <MonitorSmartphone size={15} />
              One shared device
            </span>
          </div>
        </div>
      </section>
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
      <Recent />
    </div>
  );
}

"use client";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  Heart,
  Users,
  Smartphone,
  ArrowUpRight,
  MessagesSquare,
  Lightbulb,
  Zap,
  Drama,
  Puzzle,
  Fingerprint,
  Shapes,
  UsersRound,
  Pencil,
  Minus,
  MoonStar,
} from "lucide-react";
import type { Game } from "@/lib/types";
import {
  categorySlug,
  featuredNumbers,
  availableRatingsFor,
} from "@/lib/registry";
import { useSavedGames } from "./saved-games";
export const icons = {
  Conversation: MessagesSquare,
  People: UsersRound,
  "Word games": Zap,
  Acting: Drama,
  Creative: Lightbulb,
  Bluffing: Fingerprint,
  Puzzles: Puzzle,
  "Group games": Shapes,
};
export function FavButton({
  game,
  className,
}: {
  game: Game;
  className?: string;
}) {
  const { favorites, loading, toggleFavorite } = useSavedGames();
  const on = favorites.includes(game.slug);
  return (
    <button
      type="button"
      className={["favorite", on && "on", className].filter(Boolean).join(" ")}
      aria-label={`${on ? "Remove" : "Add"} ${game.name} ${on ? "from" : "to"} favorites`}
      aria-pressed={on}
      disabled={loading}
      onClick={() => toggleFavorite(game.slug)}
    >
      <Heart size={18} fill={on ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
export function GameArt({ game }: { game: Game }) {
  const index = featuredNumbers.indexOf(game.number),
    Icon = icons[game.category];
  return (
    <div className={"card-art " + categorySlug(game.category)}>
      {index >= 0 ? (
        <Image
          src={`/art/game-${index + 1}.webp`}
          fill
          sizes="(max-width:650px) 90vw, (max-width:1024px) 44vw, 280px"
          alt=""
        />
      ) : (
        <div className="symbol-art">
          <Icon size={70} strokeWidth={1.35} />
        </div>
      )}
    </div>
  );
}
export default function GameCard({
  game,
  details,
  actionLabel,
}: {
  game: Game;
  details?: ReactNode;
  actionLabel?: string;
}) {
  const Icon = icons[game.category];
  return (
    <article className={"game-card " + categorySlug(game.category)}>
      <Link className="card-link" href={"/games/" + game.slug}>
        <GameArt game={game} />
        <div className="card-copy">
          <div className="card-kicker">
            <span className="cat-label">
              <Icon size={13} />
              {game.category}
            </span>
            {availableRatingsFor(game.slug).includes("R") && (
              <span
                className="card-dark"
                title="Optional R-rated After Dark deck"
              >
                <MoonStar size={12} /> R deck
              </span>
            )}
          </div>
          <h3>
            {game.name}
            <ArrowUpRight size={16} />
          </h3>
          <p>{game.description}</p>
          {details}
          <div className="card-meta">
            <span title="Recommended group size">
              <Users size={14} />
              {game.players.join("–")} players
            </span>
            <span>
              <Smartphone size={13} />
              {game.pass ? "Pass & play" : "Shared screen"}
            </span>
          </div>
          <small className="gear">
            {game.equipment === "None" ? (
              <Minus size={13} />
            ) : (
              <Pencil size={13} />
            )}{" "}
            {game.equipment === "None" ? "No equipment" : game.equipment}
          </small>
          {actionLabel && <span className="more-link">{actionLabel}</span>}
        </div>
      </Link>
      <FavButton game={game} />
    </article>
  );
}

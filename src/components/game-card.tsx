"use client";
import Link from "next/link";
import Image from "next/image";
import {
  Bookmark,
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
  LockKeyhole,
  MoonStar,
} from "lucide-react";
import type { Game } from "@/lib/types";
import {
  categorySlug,
  featuredNumbers,
  availableRatingsFor,
} from "@/lib/registry";
import { favorite, usePrefs } from "@/lib/local";
import { useAccount } from "@/lib/account";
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
export function FavButton({ game }: { game: Game }) {
  const on = usePrefs().favorites.includes(game.slug);
  return (
    <button
      className={"favorite " + (on ? "on" : "")}
      aria-label={`${on ? "Remove" : "Save"} ${game.name} ${on ? "from" : "to"} favorites`}
      aria-pressed={on}
      onClick={() => favorite(game.slug)}
    >
      <Bookmark size={18} fill={on ? "currentColor" : "none"} />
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
export default function GameCard({ game }: { game: Game }) {
  const Icon = icons[game.category];
  const { account } = useAccount();
  const Mark = account?.verified && account.adult ? MoonStar : LockKeyhole;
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
                title="Optional After Dark deck for eligible adults"
              >
                <Mark size={12} /> 18+
              </span>
            )}
          </div>
          <h3>
            {game.name}
            <ArrowUpRight size={16} />
          </h3>
          <p>{game.description}</p>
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
        </div>
      </Link>
      <FavButton game={game} />
    </article>
  );
}

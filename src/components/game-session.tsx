"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ListChecks,
  Play,
  RotateCcw,
  Users,
  Smartphone,
  Pencil,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import type { RegisteredGame } from "@/lib/registry";
import type { Entry } from "@/lib/types";
import { type Rating, ratingInfo } from "@/lib/ratings";
import { preferRating, usePrefs } from "@/lib/local";
import { FavButton, GameArt } from "./game-card";
import { RatingPicker } from "./rating-picker";
import { RoundContent } from "./round-content";
import { useSavedGames } from "./saved-games";

const packs = {
  social: dynamic(() => import("@/packs/social/Play")),
  people: dynamic(() => import("@/packs/people/Play")),
  words: dynamic(() => import("@/packs/words/Play")),
  acting: dynamic(() => import("@/packs/acting/Play")),
  private: dynamic(() => import("@/packs/private/Play")),
  quiz: dynamic(() => import("@/packs/quiz/Play")),
};
type Round = { cards: Entry[]; rating: Rating };
export default function GameSession({ game }: { game: RegisteredGame }) {
  const prefs = usePrefs();
  const { recordPlay } = useSavedGames();
  const [phase, setPhase] = useState<"rules" | "play" | "finish">("rules");
  const [choice, setChoice] = useState<Rating | null>(null);
  const [round, setRound] = useState<Round | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);
  const rated = game.availableRatings.length > 0;
  const selected =
    choice ?? (game.availableRatings.includes(prefs.rating) ? prefs.rating : "G");
  const Component = packs[game.pack];
  useEffect(() => () => request.current?.abort(), []);
  function returnToRating() {
    request.current?.abort();
    setBusy(false);
    setRound(null);
    setPhase("rules");
    setError("");
  }
  function choose(r: Rating) {
    request.current?.abort();
    setBusy(false);
    setError("");
    setChoice(r);
    if (r !== "R") preferRating(r);
  }
  async function start() {
    const rating = selected;
    request.current?.abort();
    const ctrl = new AbortController();
    request.current = ctrl;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(
        "/api/decks/" + game.slug + "?rating=" + encodeURIComponent(rating),
        { cache: "no-store", signal: ctrl.signal },
      );
      if (!res.ok)
        throw Error(
          "Couldn’t open this deck. Try again or choose another rating.",
        );
      const data = await res.json();
      if (
        data.gameId !== game.slug ||
        data.rating !== rating ||
        !Array.isArray(data.cards) ||
        data.cards.some(
          (c: Entry) => c.gameId !== game.slug || c.rating !== rating,
        )
      )
        throw Error("This deck could not be loaded.");
      if (ctrl.signal.aborted) return;
      recordPlay(game.slug);
      setRound({ rating, cards: data.cards });
      setPhase("play");
    } catch (e) {
      if (!ctrl.signal.aborted)
        setError(
          e instanceof TypeError
            ? "Couldn’t connect. Check your connection and try again."
            : (e as Error).message,
        );
    } finally {
      if (!ctrl.signal.aborted) setBusy(false);
    }
  }
  return (
    <>
      <div className="game-heading">
        <div className="overline">
          <span />
          {game.category}
        </div>
        <h1>{game.name}</h1>
        <p>{game.description}</p>
      </div>
      {error && (
        <p role="alert" className="deck-error">
          {error}
        </p>
      )}
      {phase === "play" && round ? (
        <section className="live-game" aria-label="Game in progress">
          {rated && (
            <div className="round-rating" data-rating={round.rating}>
              <span />
              {round.rating} · {ratingInfo[round.rating].title}
            </div>
          )}
          <RoundContent.Provider value={round.cards}>
            <Component game={game} />
          </RoundContent.Provider>
          <div className="round-exits">
            <button
              className="finish"
              onClick={() => {
                setRound(null);
                setPhase("finish");
              }}
            >
              Finish game
            </button>
            {rated && (
              <button className="finish" onClick={returnToRating}>
                <SlidersHorizontal size={15} />
                Change rating
              </button>
            )}
          </div>
        </section>
      ) : phase === "finish" ? (
        <div className="play-panel end-panel">
          <Layers size={32} />
          <h2>Game finished</h2>
          <div className="actions">
            <button className="primary" onClick={start} disabled={busy}>
              <RotateCcw size={17} />
              Play again
            </button>
            <button onClick={returnToRating}>View rules</button>
            {rated && <button onClick={returnToRating}>Change rating</button>}
          </div>
        </div>
      ) : (
        <div className="game-intro">
          <div className="intro-main">
            <div className="rules-title">
              <ListChecks size={23} />
              <h2>How to play</h2>
            </div>
            <ol className="rules">
              {game.rules.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            {rated && (
              <RatingPicker
                ratings={game.availableRatings}
                value={selected}
                onChoose={choose}
              />
            )}
            <div className="actions">
              <button className="primary" disabled={busy} onClick={start}>
                <Play size={17} fill="currentColor" />
                {busy ? "Opening deck…" : "Start game"}
                <ArrowRight size={16} />
              </button>
              <FavButton game={game} className="game-detail-favorite" />
            </div>
          </div>
          <aside>
            <div className="intro-art">
              <GameArt game={game} />
            </div>
            <div className="facts">
              <span>
                <Users />
                Recommended <b>{game.players.join("–")} players</b>
              </span>
              <span>
                <Users />
                Minimum{" "}
                <b>
                  {game.min} player{game.min === 1 ? "" : "s"}
                </b>
              </span>
              <span>
                <Smartphone />
                Device <b>{game.pass ? "Pass and play" : "Shared screen"}</b>
              </span>
              <span>
                <Pencil />
                Equipment <b>{game.equipment}</b>
              </span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

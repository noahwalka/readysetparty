"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { consumeIntent, pendingIntent } from "@/lib/after-dark-intent";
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
import { recordRecent, preferRating, usePrefs } from "@/lib/local";
import { useAccount, accountSnapshot } from "@/lib/account";
import { FavButton, GameArt } from "./game-card";
import { RatingPicker, UnlockDialog } from "./rating-picker";
import { RoundContent } from "./round-content";

const packs = {
  social: dynamic(() => import("@/packs/social/Play")),
  people: dynamic(() => import("@/packs/people/Play")),
  words: dynamic(() => import("@/packs/words/Play")),
  acting: dynamic(() => import("@/packs/acting/Play")),
  private: dynamic(() => import("@/packs/private/Play")),
  quiz: dynamic(() => import("@/packs/quiz/Play")),
};
type Round = { cards: Entry[]; rating: Rating; owner: string | null };
type Selection = { rating: Rating; owner?: string };
function activeAdult() {
  const who = accountSnapshot().account;
  return who?.verified && who.adult ? who.id : null;
}
export default function GameSession({ game }: { game: RegisteredGame }) {
  const router = useRouter();
  const { account, refresh } = useAccount(),
    prefs = usePrefs();
  const [phase, setPhase] = useState<"rules" | "play" | "finish">("rules");
  const [choice, setChoice] = useState<Selection | null>(null);
  const [round, setRound] = useState<Round | null>(null);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [unlock, setUnlock] = useState(false);
  const request = useRef<AbortController | null>(null);
  const rated = game.availableRatings.length > 0;
  const eligible = Boolean(account?.verified && account?.adult);
  const publicDefault = game.availableRatings.includes(prefs.rating)
    ? prefs.rating
    : (game.availableRatings.find((r) => r !== "R") ?? "G");
  const selected: Rating =
    choice &&
    game.availableRatings.includes(choice.rating) &&
    (choice.rating !== "R" || (eligible && choice.owner === account?.id))
      ? choice.rating
      : publicDefault;
  const Component = packs[game.pack];
  useEffect(() => () => request.current?.abort(), []);
  const returnToRating = useCallback(() => {
    request.current?.abort();
    setBusy(false);
    setRound(null);
    setPhase("rules");
    setError("");
  }, []);
  // Discard private round state immediately when the validated identity changes.
  useEffect(() => {
    function changed() {
      if (
        (choice?.rating === "R" && choice.owner !== activeAdult()) ||
        (round?.owner && round.owner !== activeAdult())
      ) {
        returnToRating();
        setChoice(null);
      }
    }
    window.addEventListener("party-account-identity", changed);
    return () => window.removeEventListener("party-account-identity", changed);
  }, [choice, round, returnToRating]);
  useEffect(() => {
    if (
      !game.availableRatings.includes("R") ||
      !account ||
      new URLSearchParams(window.location.search).get("intent") !== "after-dark"
    )
      return;
    if (!eligible) {
      if (pendingIntent(game.slug))
        router.replace("/account?game=" + encodeURIComponent(game.slug));
      return;
    }
    if (consumeIntent(game.slug)) {
      queueMicrotask(() => setChoice({ rating: "R", owner: account.id }));
      const url = new URL(window.location.href);
      url.searchParams.delete("intent");
      window.history.replaceState(window.history.state, "", url);
    }
  }, [eligible, account, game.availableRatings, game.slug, router]);
  function choose(r: Rating) {
    request.current?.abort();
    setBusy(false);
    setError("");
    if (r === "R" && !eligible) {
      setUnlock(true);
      return;
    }
    setChoice({ rating: r, owner: r === "R" ? account?.id : undefined });
    if (r !== "R") preferRating(r);
  }
  async function start() {
    const rating = selected;
    const owner = rating === "R" ? activeAdult() : null;
    if (rating === "R" && !owner) {
      setUnlock(true);
      return;
    }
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
      if (res.status === 401 || res.status === 403) {
        setChoice(null);
        setPhase("rules");
        setUnlock(true);
        void refresh();
        return;
      }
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
      if (ctrl.signal.aborted || (owner && owner !== activeAdult())) return;
      recordRecent(game.slug);
      setRound({ rating, owner, cards: data.cards });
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
  const visibleRound =
    phase === "play" &&
    round &&
    (!round.owner || (eligible && round.owner === account?.id))
      ? round
      : null;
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
      {visibleRound ? (
        <section className="live-game" aria-label="Game in progress">
          {rated && (
            <div className="round-rating" data-rating={visibleRound.rating}>
              <span />
              {visibleRound.rating} · {ratingInfo[visibleRound.rating].title}
            </div>
          )}
          <RoundContent.Provider value={visibleRound.cards}>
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
                eligible={eligible}
                onChoose={choose}
              />
            )}
            <button className="primary" disabled={busy} onClick={start}>
              <Play size={17} fill="currentColor" />
              {busy ? "Opening deck…" : "Start game"}
              <ArrowRight size={16} />
            </button>
          </div>
          <aside>
            <div className="intro-art">
              <GameArt game={game} />
              <FavButton game={game} />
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
      {unlock && (
        <UnlockDialog
          slug={game.slug}
          account={account}
          close={() => setUnlock(false)}
        />
      )}
    </>
  );
}

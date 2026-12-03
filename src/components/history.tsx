"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, History as HistoryIcon, Trash2 } from "lucide-react";
import { formatLastPlayed } from "@/lib/play-history";
import { games } from "@/lib/registry";
import GameCard from "./game-card";
import { useSavedGames } from "./saved-games";
import "./history.css";

const gamesBySlug = new Map(games.map((game) => [game.slug, game]));

function ClearHistory({
  hasHistory,
  clearHistory,
  focusHeading,
}: {
  hasHistory: boolean;
  clearHistory: () => Promise<boolean>;
  focusHeading: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [clearing, setClearing] = useState(false);
  const [failed, setFailed] = useState(false);

  async function confirmClear() {
    setClearing(true);
    setFailed(false);
    try {
      if (await clearHistory()) {
        dialog.current?.close();
        focusHeading();
      } else {
        setFailed(true);
      }
    } catch {
      setFailed(true);
    } finally {
      setClearing(false);
    }
  }

  return (
    <>
      {hasHistory && (
        <button
          type="button"
          onClick={() => {
            setFailed(false);
            dialog.current?.showModal();
          }}
        >
          <Trash2 size={16} aria-hidden="true" /> Clear history
        </button>
      )}
      <dialog
        ref={dialog}
        className="history-clear-dialog"
        aria-labelledby="history-clear-title"
        aria-describedby="history-clear-description"
        onCancel={(event) => {
          if (clearing) event.preventDefault();
        }}
      >
        <h2 id="history-clear-title">Clear your play history?</h2>
        <p id="history-clear-description">Your favorites stay saved.</p>
        {failed && <p role="alert">Couldn’t clear your history. Try again.</p>}
        <div className="actions">
          <button
            type="button"
            disabled={clearing}
            onClick={() => dialog.current?.close()}
          >
            Cancel
          </button>
          <button
            type="button"
            className="primary"
            disabled={clearing}
            onClick={confirmClear}
          >
            {clearing ? "Clearing history…" : "Confirm clear history"}
          </button>
        </div>
      </dialog>
    </>
  );
}

export default function History() {
  const { account, accountEnabled, history, loading, clearHistory } =
    useSavedGames();
  const heading = useRef<HTMLHeadingElement>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const entries = history.flatMap(({ slug, lastPlayedAt }) => {
    const game = gamesBySlug.get(slug);
    return game ? [{ game, lastPlayedAt }] : [];
  });

  return (
    <div className="wrap library-page history-page">
      <div className="crumb">
        <Link href="/">Home</Link> / History
      </div>
      <div className="library-title">
        <div>
          <h1 ref={heading} tabIndex={-1}>
            History<span className="heading-dot" aria-hidden="true">.</span>
          </h1>
          {!loading && (
            <p>
              {account
                ? "Your play history syncs to your account."
                : "Your play history stays in this browser."}{" "}
              {!account && accountEnabled && (
                <Link href="/sign-in">Log in to sync across devices.</Link>
              )}
            </p>
          )}
        </div>
        {!loading && (
          <ClearHistory
            key={account?.id ?? "guest"}
            hasHistory={history.length > 0}
            clearHistory={clearHistory}
            focusHeading={() => heading.current?.focus()}
          />
        )}
      </div>
      {loading ? (
        <p role="status" className="history-loading">Loading play history…</p>
      ) : entries.length === 0 ? (
        <div className="empty">
          <HistoryIcon size={30} aria-hidden="true" />
          <h2>Your game nights start here</h2>
          <p>Games you play will appear here so you can jump back in.</p>
          <Link className="primary" href="/games">
            Browse games <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="card-grid">
          {entries.map(({ game, lastPlayedAt }) => {
            const { label, full } = formatLastPlayed(lastPlayedAt, now);
            return (
              <GameCard
                key={game.slug}
                game={game}
                actionLabel="Play again"
                details={
                  <time
                    className="history-play-time"
                    dateTime={lastPlayedAt}
                    title={full}
                  >
                    <span aria-hidden="true">{label}</span>
                    <span className="sr-only">{full}</span>
                  </time>
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

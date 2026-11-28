"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Clock3, Pause, Play, RotateCcw } from "lucide-react";
import { remainingMs, shuffle, validateNames } from "@/lib/play";

export function useDeck<T>(items: readonly T[]) {
  const signature = JSON.stringify(items);
  const [deck, setDeck] = useState(() => ({
    signature,
    cards: shuffle(items),
    index: 0,
  }));
  if (deck.signature !== signature)
    setDeck({ signature, cards: shuffle(items), index: 0 });
  return {
    card: deck.cards[deck.index],
    index: deck.index,
    total: deck.cards.length,
    next: () =>
      setDeck((d) => ({ ...d, index: Math.min(d.cards.length, d.index + 1) })),
    reshuffle: () => setDeck({ signature, cards: shuffle(items), index: 0 }),
  };
}
export function useConceal(hide: () => void) {
  const ref = useRef(hide);
  useLayoutEffect(() => {
    ref.current = hide;
  });
  useLayoutEffect(() => {
    // Commit before a hidden document freezes in the back/forward cache.
    const conceal = () => flushSync(() => ref.current());
    const onVisibility = () => {
      if (document.hidden) conceal();
    };
    const onRestore = (event: PageTransitionEvent) => {
      if (event.persisted) conceal();
    };
    window.addEventListener("pagehide", conceal);
    window.addEventListener("pageshow", onRestore);
    window.addEventListener("popstate", conceal);
    window.addEventListener("blur", conceal);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", conceal);
      window.removeEventListener("pageshow", onRestore);
      window.removeEventListener("popstate", conceal);
      window.removeEventListener("blur", conceal);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
}
export function Timer({
  seconds,
  autoStart = false,
  onExpire,
}: {
  seconds: number;
  autoStart?: boolean;
  onExpire?: () => void;
}) {
  return (
    <Clock
      key={seconds}
      seconds={seconds}
      autoStart={autoStart}
      onExpire={onExpire}
    />
  );
}
function Clock({
  seconds,
  autoStart,
  onExpire,
}: {
  seconds: number;
  autoStart: boolean;
  onExpire?: () => void;
}) {
  const [ms, setMs] = useState(seconds * 1000);
  const [deadline, setDeadline] = useState<number | null>(() =>
    autoStart ? Date.now() + seconds * 1000 : null,
  );
  const callback = useRef(onExpire);
  const completed = useRef<number | null>(null);
  useLayoutEffect(() => {
    callback.current = onExpire;
  });
  useEffect(() => {
    if (deadline === null) return;
    const tick = () => {
      const left = remainingMs(deadline);
      setMs(left);
      if (!left && completed.current !== deadline) {
        completed.current = deadline;
        setDeadline(null);
        callback.current?.();
      }
    };
    const interval = window.setInterval(tick, 100);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [deadline]);
  return (
    <div className="timer">
      <span className="clock-value" role="timer" aria-live="off">
        <Clock3 size={20} />
        {Math.ceil(ms / 1000)}s
      </span>
      <button
        type="button"
        disabled={!ms}
        onClick={() => {
          if (deadline !== null) {
            const left = remainingMs(deadline);
            setMs(left);
            setDeadline(null);
            if (!left && completed.current !== deadline) {
              completed.current = deadline;
              callback.current?.();
            }
          } else {
            completed.current = null;
            setDeadline(Date.now() + ms);
          }
        }}
      >
        {deadline !== null ? <Pause size={15} /> : <Play size={15} />}{" "}
        {deadline !== null ? "Pause" : "Start timer"}
      </button>
      <button
        type="button"
        onClick={() => {
          setDeadline(null);
          setMs(seconds * 1000);
        }}
      >
        <RotateCcw size={15} /> Reset timer
      </button>
      {ms === 0 && <span role="status">Time’s up!</span>}
    </div>
  );
}
export function PlayerSetup({
  min,
  max = 20,
  onStart,
  label = "Players",
}: {
  min: number;
  max?: number;
  onStart: (names: string[]) => void;
  label?: string;
}) {
  const [names, setNames] = useState(() =>
    Array.from({ length: min }, (_, i) => `Player ${i + 1}`),
  );
  const [error, setError] = useState("");
  return (
    <form
      className="play-panel setup"
      onSubmit={(e) => {
        e.preventDefault();
        const err = validateNames(names, min, max);
        setError(err);
        if (!err) onStart(names.map((n) => n.trim()));
      }}
    >
      <h2>{label}</h2>
      <p>Use the suggested names or enter your own.</p>
      {names.map((n, i) => (
        <label key={i}>
          Player {i + 1}
          <input
            maxLength={32}
            required
            value={n}
            onChange={(e) =>
              setNames(names.map((v, j) => (j === i ? e.target.value : v)))
            }
          />
        </label>
      ))}
      <div className="actions">
        {names.length < max && (
          <button
            type="button"
            onClick={() => setNames([...names, `Player ${names.length + 1}`])}
          >
            Add player
          </button>
        )}
        {names.length > min && (
          <button type="button" onClick={() => setNames(names.slice(0, -1))}>
            Remove last player
          </button>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
      <button className="primary">Start playing</button>
    </form>
  );
}
export function Scoreboard({ names }: { names: string[] }) {
  const [history, setHistory] = useState<number[][]>([]);
  const scores = history.at(-1) ?? names.map(() => 0);
  const adjust = (i: number, by: number) =>
    setHistory([...history, scores.map((v, j) => (i === j ? v + by : v))]);
  return (
    <details className="scoreboard">
      <summary>Scoreboard</summary>
      {names.map((n, i) => (
        <div className="score-row" key={i}>
          <span>{n}</span>
          <button
            aria-label={`Subtract point from ${n}`}
            onClick={() => adjust(i, -1)}
          >
            −
          </button>
          <b>{scores[i]}</b>
          <button aria-label={`Add point to ${n}`} onClick={() => adjust(i, 1)}>
            +
          </button>
        </div>
      ))}
      <button
        disabled={!history.length}
        onClick={() => setHistory(history.slice(0, -1))}
      >
        Undo score
      </button>
    </details>
  );
}

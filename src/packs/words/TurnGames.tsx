"use client";

import { useEffect, useReducer, useState } from "react";
import { Timer } from "@/components/game-tools";
import { freshFuse, randomFuseMs, updateFuse } from "./logic";
import type { WordCard } from "./content";

interface RoundProps {
  card: WordCard;
  names: string[];
  next: () => void;
}

export function CategoryRound({ card, names, next }: RoundProps) {
  const [active, setActive] = useState(names);
  const [turn, setTurn] = useState(0);
  const [changes, setChanges] = useState(0);
  const [timed, setTimed] = useState(false);
  const [elimination, setElimination] = useState<{
    roster: string[];
    turn: number;
  }>();
  function act(eliminate: boolean) {
    if (eliminate) {
      setElimination({ roster: active, turn });
      const rest = active.filter((_, index) => index !== turn);
      setActive(rest);
      setTurn(turn % rest.length);
    } else {
      setElimination(undefined);
      setTurn((turn + 1) % active.length);
    }
    setChanges((n) => n + 1);
  }
  function restore() {
    if (!elimination) return;
    setActive(elimination.roster);
    setTurn(elimination.turn);
    setElimination(undefined);
    setChanges((n) => n + 1);
  }
  return (
    <>
      <p className="eyebrow">
        {active.length === 1
          ? "Last player standing"
          : active.length + " still in"}
      </p>
      <h2 className="prompt">{card.text}</h2>
      {active.length === 1 ? (
        <p role="status">{active[0]} wins this round.</p>
      ) : (
        <>
          <p>
            Up next: <strong>{active[turn]}</strong>. Give one new answer.
          </p>
          <label>
            <input
              type="checkbox"
              checked={timed}
              onChange={(e) => setTimed(e.target.checked)}
            />{" "}
            Use a 10-second turn timer
          </label>
          {timed && <Timer key={changes} seconds={10} autoStart />}
          <div className="actions">
            <button className="primary" onClick={() => act(false)}>
              Valid answer
            </button>
            <button onClick={() => act(true)}>Eliminate {active[turn]}</button>
          </div>
        </>
      )}
      <div className="actions">
        {elimination && <button onClick={restore}>Undo elimination</button>}
        <button
          onClick={() => {
            if (active.length === 1) {
              setActive(names);
              setTurn(0);
            }
            setElimination(undefined);
            setChanges((n) => n + 1);
            next();
          }}
        >
          {active.length === 1 ? "New round" : "Skip category"}
        </button>
      </div>
    </>
  );
}

export function WordBomb({ card, names, next }: RoundProps) {
  const [state, dispatch] = useReducer(updateFuse, freshFuse);
  useEffect(() => {
    if (state.phase !== "running") return;
    const check = () => dispatch({ type: "check", now: Date.now() });
    const timeout = window.setTimeout(
      check,
      Math.max(state.deadline - Date.now(), 0),
    );
    document.addEventListener("visibilitychange", check);
    window.addEventListener("pageshow", check);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("pageshow", check);
    };
  }, [state.phase, state.deadline]);
  return (
    <>
      <p className="eyebrow">
        {state.phase === "expired" ? "Time is up!" : "Hidden countdown"}
      </p>
      <h2 className="prompt">{card.text}</h2>
      <p role="status">
        {state.phase === "expired"
          ? names[state.holder] + " was holding the phone."
          : "Holder: " + names[state.holder]}
      </p>
      <div className="actions">
        {state.phase === "idle" && (
          <button
            className="primary"
            onClick={() =>
              dispatch({
                type: "start",
                now: Date.now(),
                duration: randomFuseMs(),
              })
            }
          >
            Start hidden timer
          </button>
        )}
        {state.phase === "running" && (
          <>
            <button
              className="primary"
              onClick={() =>
                dispatch({
                  type: "pass",
                  now: Date.now(),
                  players: names.length,
                })
              }
            >
              Pass to {names[(state.holder + 1) % names.length]}
            </button>
            <button
              onClick={() => dispatch({ type: "pause", now: Date.now() })}
            >
              Pause
            </button>
          </>
        )}
        {state.phase === "paused" && (
          <>
            <button
              className="primary"
              onClick={() => dispatch({ type: "resume", now: Date.now() })}
            >
              Resume
            </button>
            <button onClick={() => dispatch({ type: "reset" })}>
              Reset timer
            </button>
          </>
        )}
        <button onClick={next}>
          {state.phase === "expired" ? "New round" : "Skip category"}
        </button>
      </div>
    </>
  );
}

export function MemoryChain({ card, names, next }: RoundProps) {
  const [length, setLength] = useState(0);
  const [over, setOver] = useState(false);
  const [best, setBest] = useState(0);
  return (
    <>
      <p className="eyebrow">Spoken memory chain</p>
      <h2 className="prompt">{card.text}</h2>
      <p role="status">
        {over
          ? "Chain ended at " + length + "."
          : names[length % names.length] +
            (length
              ? ": repeat the " +
                length +
                " previous " +
                (length === 1 ? "item" : "items") +
                ", then add one."
              : ": name the first item.")}
      </p>
      <div className="actions">
        {over ? (
          <>
            <button
              className="primary"
              onClick={() => {
                setLength(0);
                setOver(false);
              }}
            >
              Restart chain
            </button>
            <button onClick={() => setOver(false)}>Undo mistake</button>
          </>
        ) : (
          <>
            <button
              className="primary"
              onClick={() => {
                setLength(length + 1);
                setBest(Math.max(best, length + 1));
              }}
            >
              Successful turn
            </button>
            <button onClick={() => setOver(true)}>Mistake</button>
          </>
        )}
        <button onClick={next}>New category</button>
      </div>
      {!!best && <p>Longest chain on this card: {best}</p>}
    </>
  );
}

export function CountToTwenty() {
  const [count, setCount] = useState(0);
  const [previous, setPrevious] = useState<number>();
  function change(value: number) {
    setPrevious(count);
    setCount(value);
  }
  return (
    <>
      <p className="eyebrow">Count together</p>
      <h2 className="prompt" aria-live="polite">
        {count === 20 ? "All 20 together!" : "Say " + (count + 1)}
      </h2>
      <p>
        {count} of 20 clean numbers.{" "}
        {count < 20 && "Anyone can speak next, except the last speaker."}
      </p>
      <div className="actions">
        {count < 20 && (
          <button className="primary" onClick={() => change(count + 1)}>
            Count {count + 1}
          </button>
        )}
        <button onClick={() => change(0)}>
          {count === 20 ? "Play again" : "Restart count"}
        </button>
        {previous !== undefined && (
          <button
            onClick={() => {
              setCount(previous);
              setPrevious(undefined);
            }}
          >
            Undo
          </button>
        )}
      </div>
    </>
  );
}

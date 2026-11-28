"use client";

import { useState } from "react";
import { Timer } from "@/components/game-tools";
import { checkLink } from "./logic";
import type { WordCard } from "./content";

type CardProps = { card: WordCard; next: () => void };

export function AlphabetRace({ card, next }: CardProps) {
  const [progress, setProgress] = useState<boolean[]>([]);
  const letter = String.fromCharCode(65 + progress.length);
  const complete = progress.length === 26;
  return (
    <>
      <p className="eyebrow">Alphabet race · {card.text}</p>
      <h2 className="prompt">{complete ? "Alphabet complete" : letter}</h2>
      {complete ? (
        <p role="status">
          {progress.filter(Boolean).length} of 26 letters filled.
        </p>
      ) : (
        <p>
          Say something in this category that starts with{" "}
          <strong>{letter}</strong>.
        </p>
      )}
      <div className="actions">
        {!complete && (
          <>
            <button
              className="primary"
              onClick={() => setProgress([...progress, true])}
            >
              Accept answer
            </button>
            <button onClick={() => setProgress([...progress, false])}>
              Skip letter
            </button>
          </>
        )}
        {progress.length > 0 && (
          <button onClick={() => setProgress(progress.slice(0, -1))}>
            Undo last letter
          </button>
        )}
        <button onClick={next}>New category</button>
      </div>
    </>
  );
}

export function LastLetter({ card, next }: CardProps) {
  const [history, setHistory] = useState([card.text]);
  const [typed, setTyped] = useState("");
  const [error, setError] = useState("");
  const [themed, setThemed] = useState(false);
  const last = history[history.length - 1];
  return (
    <>
      <p className="eyebrow">Link {history.length} · Last word</p>
      <h2 className="prompt">{last}</h2>
      <label>
        <input
          type="checkbox"
          checked={themed}
          onChange={(e) => setThemed(e.target.checked)}
        />{" "}
        Restrict the chain to a category
      </label>
      {themed && (
        <p>
          Every answer must fit: <strong>{card.extra}</strong>. The group
          decides before accepting.
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const message = checkLink(last, typed, history);
          setError(message);
          if (!message) {
            setHistory([...history, typed.trim()]);
            setTyped("");
          }
        }}
      >
        <label>
          Next word starting with {last.slice(-1).toUpperCase()}
          <input
            autoComplete="off"
            maxLength={50}
            value={typed}
            onChange={(e) => {
              setTyped(e.target.value);
              setError("");
            }}
            required
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <div className="actions">
          <button className="primary" type="submit">
            Accept word
          </button>
        </div>
      </form>
      <div className="actions">
        {history.length > 1 && (
          <button
            onClick={() => {
              setHistory(history.slice(0, -1));
              setError("");
            }}
          >
            Undo word
          </button>
        )}
        <button onClick={next}>New seed</button>
      </div>
    </>
  );
}

export function WordRally({
  card,
  next,
  rhyme,
}: CardProps & { rhyme: boolean }) {
  const [links, setLinks] = useState(0);
  const [challenged, setChallenged] = useState(false);
  const [timed, setTimed] = useState(false);
  return (
    <>
      <p className="eyebrow">
        {rhyme ? "Rhyme with this seed" : "Association chain seed"}
      </p>
      <h2 className="prompt">{card.text}</h2>
      <p>
        {links} accepted {links === 1 ? "link" : "links"}.{" "}
        {rhyme
          ? "One new rhyme per turn."
          : "Link each new word to the one just spoken."}
      </p>
      {rhyme && (
        <label>
          <input
            type="checkbox"
            checked={timed}
            onChange={(e) => setTimed(e.target.checked)}
          />{" "}
          Use a 10-second turn timer
        </label>
      )}
      {timed && !challenged && <Timer key={links} seconds={10} autoStart />}
      {challenged && (
        <p role="status">
          Hear the speaker out. The group decides whether the answer counts.
        </p>
      )}
      <div className="actions">
        <button
          className="primary"
          onClick={() => {
            setLinks((n) => n + 1);
            setChallenged(false);
          }}
        >
          {challenged ? "Accept challenged answer" : "Valid answer"}
        </button>
        <button onClick={() => setChallenged(!challenged)}>
          {challenged ? "Try another answer" : "Challenge"}
        </button>
        <button onClick={next}>New seed</button>
      </div>
    </>
  );
}

export function JudgedChallenge({
  card,
  next,
  slug,
}: CardProps & { slug: string }) {
  const [seconds, setSeconds] = useState(20);
  const [result, setResult] = useState("");
  const nameFive = slug === "name-five";
  const noUm = slug === "no-um-allowed";
  return (
    <>
      <p className="eyebrow">
        {nameFive
          ? "Name five"
          : noUm
            ? "Speak for 30 seconds"
            : "Forbidden letter · " + card.extra}
      </p>
      <h2 className="prompt">{card.text}</h2>
      {!result && nameFive && (
        <label>
          Time limit
          <select
            value={seconds}
            onChange={(e) => setSeconds(Number(e.target.value))}
          >
            {[10, 20, 30, 60].map((n) => (
              <option key={n} value={n}>
                {n} seconds
              </option>
            ))}
          </select>
        </label>
      )}
      {!result && (nameFive || noUm) && (
        <Timer key={seconds} seconds={noUm ? 30 : seconds} />
      )}
      {result && <p role="status">{result}</p>}
      <div className="actions">
        {!result ? (
          <>
            <button
              className="primary"
              onClick={() =>
                setResult(nameFive ? "Five named!" : "Clean turn!")
              }
            >
              {nameFive ? "Got five" : "Clean turn"}
            </button>
            <button
              onClick={() =>
                setResult(
                  nameFive ? "Turn ended short of five." : "Slip marked.",
                )
              }
            >
              {nameFive ? "Fewer than five" : "Mark a slip"}
            </button>
          </>
        ) : (
          <button onClick={() => setResult("")}>Undo result</button>
        )}
        <button onClick={next}>{result ? "Next card" : "Skip card"}</button>
      </div>
    </>
  );
}

export function OppositeAttack({ card, next }: CardProps) {
  const [revealed, setRevealed] = useState(false);
  return (
    <>
      <p className="eyebrow">Say an opposite</p>
      <h2 className="prompt">{card.text}</h2>
      {revealed && (
        <p role="status">
          Possible opposites: <strong>{card.extra}</strong>
        </p>
      )}
      <div className="actions">
        {!revealed && (
          <button className="primary" onClick={() => setRevealed(true)}>
            Reveal opposites
          </button>
        )}
        <button onClick={next}>{revealed ? "Next word" : "Skip word"}</button>
      </div>
    </>
  );
}

export function Interview({ card, next }: CardProps) {
  const [guest, setGuest] = useState(1);
  const [outcome, setOutcome] = useState("");
  return (
    <>
      <p className="eyebrow">Guest turn {guest} · Avoid yes and no</p>
      <h2 className="prompt">{card.text}</h2>
      {!outcome ? (
        <>
          <Timer
            key={guest}
            seconds={30}
            onExpire={() =>
              setOutcome(
                "Time is up. Clean turn unless the group heard a slip.",
              )
            }
          />
          <div className="actions">
            <button className="primary" onClick={next}>
              Next question / skip
            </button>
            <button onClick={() => setOutcome("Slip marked.")}>
              Mark a slip
            </button>
          </div>
        </>
      ) : (
        <>
          <p role="status">{outcome}</p>
          <div className="actions">
            <button
              className="primary"
              onClick={() => {
                setGuest((n) => n + 1);
                setOutcome("");
                next();
              }}
            >
              Switch guest
            </button>
            <button
              onClick={() =>
                setOutcome(
                  outcome.startsWith("Slip") ? "Clean turn." : "Slip marked.",
                )
              }
            >
              Correct result
            </button>
          </div>
        </>
      )}
    </>
  );
}

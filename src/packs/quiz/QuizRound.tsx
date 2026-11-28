"use client";
import { SourceNote } from "./SourceNote";
import { useState } from "react";
import { Timer } from "@/components/game-tools";
import type { Entry } from "@/lib/types";
import { verdict } from "./logic";

export function QuizRound({
  slug,
  card,
  advance,
}: {
  slug: string;
  card: Entry;
  advance: () => void;
}) {
  const [revealed, setRevealed] = useState(false);
  const [choice, setChoice] = useState("");
  const [timed, setTimed] = useState(false);
  const binary = slug === "true-or-false";
  const compare = slug === "higher-or-lower";
  const options = binary
    ? ["True", "False"]
    : compare
      ? ["Higher", "Lower", "Equal"]
      : [];
  const answer = compare
    ? verdict(Number(card.a), Number(card.b))
    : String(card.answer);
  function choose(option: string) {
    setChoice(option);
    setRevealed(true);
  }
  return (
    <>
      {compare && (
        <p>
          First quantity · {String(card.left)}:{" "}
          <strong>
            {String(card.a)} {String(card.unit)}
          </strong>
        </p>
      )}
      {!!card.category && <p className="eyebrow">{String(card.category)}</p>}
      <h2 className="prompt">{card.text}</h2>
      {compare && (
        <p>
          Is this second quantity higher, lower or equal, in {String(card.unit)}
          ?
        </p>
      )}
      {slug === "riddle-race" &&
        !revealed &&
        (timed ? (
          <Timer seconds={30} autoStart />
        ) : (
          <button onClick={() => setTimed(true)}>Start 30-second race</button>
        ))}
      {revealed ? (
        <section aria-label="Answer" className="play-panel">
          {choice && (
            <p role="status">
              {choice === answer ? "Correct!" : `You chose ${choice}.`}
            </p>
          )}
          <p className="eyebrow">The answer</p>
          <h3 className="prompt">{answer}</h3>
          {compare && (
            <p>
              {String(card.left)}: {String(card.a)} {String(card.unit)}
              <br />
              {card.text}: {String(card.b)} {String(card.unit)}
            </p>
          )}
          <p>{String(card.explanation)}</p>
          <SourceNote card={card} />
        </section>
      ) : null}
      <div className="actions">
        {revealed ? (
          <button className="primary" onClick={advance}>
            Next round
          </button>
        ) : options.length ? (
          options.map((option) => (
            <button key={option} onClick={() => choose(option)}>
              {option}
            </button>
          ))
        ) : (
          <button className="primary" onClick={() => setRevealed(true)}>
            Reveal answer
          </button>
        )}
        {!revealed && <button onClick={advance}>Skip</button>}
      </div>
    </>
  );
}

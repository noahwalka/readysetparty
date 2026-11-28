"use client";
import { useState } from "react";
import { Handoff } from "./Handoff";
import { dealWords, outcome } from "./mechanics";

export function RoleRound({
  names,
  shared,
  alternate,
  next,
}: {
  names: string[];
  shared: string;
  alternate?: string;
  next: () => void;
}) {
  const [deal] = useState(() => dealWords(names.length, shared, alternate));
  const [reader, setReader] = useState(0);
  const [stage, setStage] = useState<
    "read" | "clue" | "vote" | "tied" | "revote" | "result"
  >("read");
  const [tied, setTied] = useState<number[]>([]);
  const [accused, setAccused] = useState<number | null>(null);
  const [revoted, setRevoted] = useState(false);

  function vote(index: number | null) {
    if (outcome(index, deal.outsider, revoted) === "revote") {
      setStage("tied");
      return;
    }
    setAccused(index);
    setStage("result");
  }
  if (stage === "read")
    return (
      <Handoff
        key={reader}
        to={names[reader]}
        onDone={() => {
          if (reader + 1 < names.length) setReader(reader + 1);
          else setStage("clue");
        }}
      >
        <h2 className="prompt">
          {deal.assignments[reader] ?? "You're the imposter"}
        </h2>
        <p>
          {deal.assignments[reader]
            ? "Remember your word. Give a clue without saying the word itself."
            : "Listen for a connection. Give a clue that blends in."}
        </p>
      </Handoff>
    );
  if (stage === "result")
    return (
      <Handoff shared to="Reveal the outcome" onDone={next} done="Next round">
        <h2 className="prompt">
          {outcome(accused, deal.outsider, revoted) === "group"
            ? "The group wins!"
            : alternate
              ? "The odd player wins!"
              : "The imposter wins!"}
        </h2>
        <p>
          {accused === null
            ? "The revote ended in a tie."
            : "The group accused " + names[accused] + "."}
        </p>
        <p>
          {names[deal.outsider]}{" "}
          {alternate ? "had “" + alternate + "”." : "was the imposter."}{" "}
          Everyone else had “{shared}”.
        </p>
      </Handoff>
    );
  return (
    <section className="play-panel">
      {stage === "clue" ? (
        <>
          <p className="eyebrow">Around the room</p>
          <h2 className="prompt">Give one clue each.</h2>
          <p>
            Start with {names[0]} and follow the player order. Discuss the
            clues, then point to a suspect together.
          </p>
          <button className="primary" onClick={() => setStage("vote")}>
            Record accusation
          </button>
        </>
      ) : stage === "tied" ? (
        <>
          <h2 className="prompt">Who tied?</h2>
          <p>Pick all suspects with the most votes.</p>
          <div className="actions">
            {names.map((name, n) => (
              <button
                key={n}
                aria-pressed={tied.includes(n)}
                onClick={() =>
                  setTied(
                    tied.includes(n)
                      ? tied.filter((v) => v !== n)
                      : [...tied, n],
                  )
                }
              >
                {name}
              </button>
            ))}
          </div>
          <button
            className="primary"
            disabled={tied.length < 2}
            onClick={() => {
              setRevoted(true);
              setStage("revote");
            }}
          >
            Begin revote
          </button>
        </>
      ) : (
        <>
          <p className="eyebrow">{revoted ? "Final revote" : "Accusation"}</p>
          <h2 className="prompt">Who received the most votes?</h2>
          <p>
            {revoted
              ? "Vote again among tied suspects. A second tie lets the outsider win."
              : "Vote aloud or point together, then record the result."}
          </p>
          <div className="actions">
            {names.map(
              (name, n) =>
                (!revoted || tied.includes(n)) && (
                  <button key={n} onClick={() => vote(n)}>
                    {name}
                  </button>
                ),
            )}
          </div>
          <button className="secondary" onClick={() => vote(null)}>
            {revoted ? "Still tied" : "Tied vote"}
          </button>
        </>
      )}
    </section>
  );
}

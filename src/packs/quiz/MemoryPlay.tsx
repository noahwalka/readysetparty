"use client";
import { useState, useEffect } from "react";
import type { Entry } from "@/lib/types";
import { Timer, useConceal } from "@/components/game-tools";
import { memoryRounds, removeOne, recall } from "./logic";

export function MemoryPlay({
  cards,
  missing,
}: {
  cards: Entry[];
  missing: boolean;
}) {
  const deal = () => memoryRounds(cards.map((c) => c.text));
  const [rounds, setRounds] = useState(deal);
  const [index, setIndex] = useState(0);
  return (
    <div className="play-panel">
      {rounds[index] ? (
        <>
          <p className="eyebrow">
            Memory round · {index + 1} / {rounds.length}
          </p>
          <MemoryRound
            key={index}
            items={rounds[index]}
            missing={missing}
            next={() => setIndex(index + 1)}
          />
        </>
      ) : (
        <>
          <h2>Word bank complete</h2>
          <button
            className="primary"
            onClick={() => {
              setRounds(deal());
              setIndex(0);
            }}
          >
            Reshuffle words
          </button>
        </>
      )}
    </div>
  );
}
function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <ul
      aria-label={label}
      className="memory-items"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        padding: 0,
        listStyle: "none",
      }}
    >
      {items.map((x) => (
        <li key={x} className="chip">
          {x}
        </li>
      ))}
    </ul>
  );
}
function MemoryRound({
  items,
  missing,
  next,
}: {
  items: string[];
  missing: boolean;
  next: () => void;
}) {
  const [phase, setPhase] = useState<
    "ready" | "study" | "blank" | "guess" | "results"
  >("ready");
  const [input, setInput] = useState("");
  const [sliced] = useState(() => removeOne(items));
  const hide = () => setPhase(missing ? "blank" : "guess");
  useConceal(() => {
    if (phase === "study") hide();
  });
  useEffect(() => {
    if (phase !== "blank") return;
    const timer = window.setTimeout(() => setPhase("guess"), 1500);
    return () => window.clearTimeout(timer);
  }, [phase]);
  const hits = phase === "results" ? recall(items, input) : [];
  return (
    <>
      {phase === "ready" && (
        <>
          <h2 className="prompt">Six words. Eight seconds.</h2>
          <p>
            {missing
              ? "Study the set, then spot which one disappears."
              : "Try to remember as many as you can, in any order."}
          </p>
          <button className="primary" onClick={() => setPhase("study")}>
            Show words
          </button>
        </>
      )}
      {phase === "study" && (
        <>
          <h2>Study these words</h2>
          <Chips items={items} label="Study words" />
          <Timer seconds={8} autoStart onExpire={hide} />
          <button onClick={hide}>Hide words now</button>
        </>
      )}
      {phase === "blank" && (
        <h2 className="prompt" role="status">
          Hold that thought…
        </h2>
      )}
      {phase === "guess" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPhase("results");
          }}
        >
          <h2 className="prompt">
            {missing ? "Which word is missing?" : "What do you remember?"}
          </h2>
          {missing && (
            <Chips items={sliced.remaining} label="Remaining words" />
          )}
          <label>
            {missing
              ? "Your guess"
              : "Recalled words, separated by commas or new lines"}
            {missing ? (
              <input
                maxLength={80}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            ) : (
              <textarea
                rows={3}
                maxLength={500}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            )}
          </label>
          <button className="primary" type="submit">
            Check answer
          </button>
        </form>
      )}
      {phase === "results" && (
        <>
          <p className="eyebrow">Round result</p>
          <h2 className="prompt">
            {missing
              ? sliced.missing
              : `${hits.length} of ${items.length} recalled`}
          </h2>
          <p>
            {missing
              ? input.trim().toLowerCase() === sliced.missing.toLowerCase()
                ? "Correct! You found the missing item."
                : "That was the missing word."
              : hits.length
                ? `Remembered: ${hits.join(", ")}.`
                : "Try a new set together."}
          </p>
          <Chips items={items} label="Original words" />
          <button className="primary" onClick={next}>
            Next round
          </button>
        </>
      )}
      {phase !== "results" && (
        <button className="secondary" onClick={next}>
          Skip
        </button>
      )}
    </>
  );
}

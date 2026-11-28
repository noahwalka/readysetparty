"use client";

import { useState } from "react";
import { Timer, useConceal, useDeck } from "@/components/game-tools";
import type { ActingCard } from "./content";
import { useRoundCards } from "@/components/round-content";
import { Concealed, Diagram, EndOfDeck, TurnLength } from "./Controls";

export default function DiagramRound() {
  const deck = useDeck(useRoundCards<ActingCard>());
  const [seconds, setSeconds] = useState(60);
  const [phase, setPhase] = useState<"ready" | "drawing" | "done" | "compare">(
    "ready",
  );
  const [shown, setShown] = useState(false);
  useConceal(() => {
    setShown(false);
    setPhase((p) => (p === "compare" ? "done" : p));
  });
  const next = () => {
    deck.next();
    setPhase("ready");
    setShown(false);
  };
  if (!deck.card) return <EndOfDeck onReshuffle={deck.reshuffle} />;
  return (
    <>
      {phase === "ready" && (
        <TurnLength seconds={seconds} onChange={setSeconds} />
      )}
      {phase === "drawing" && (
        <Timer
          seconds={seconds}
          autoStart
          onExpire={() => {
            setPhase("done");
            setShown(false);
          }}
        />
      )}
      {(phase === "ready" || phase === "drawing") &&
        (!shown ? (
          <Concealed
            who="the describer"
            onReveal={() => {
              setPhase("drawing");
              setShown(true);
            }}
          >
            <p>The artist needs paper and a pen. Sit back to back.</p>
          </Concealed>
        ) : (
          <section className="play-panel">
            <span className="eyebrow">Describer only</span>
            <h2>Describe this design</h2>
            <Diagram card={deck.card} />
            <p>Guide the artist using only words.</p>
            <div className="actions">
              <button
                className="primary"
                onClick={() => {
                  setPhase("done");
                  setShown(false);
                }}
              >
                Drawing finished
              </button>
              <button onClick={() => setShown(false)}>Hide and pass</button>
              <button onClick={next}>Skip design</button>
            </div>
          </section>
        ))}
      {phase === "done" && (
        <section className="play-panel">
          <h2 className="prompt">Pens down.</h2>
          <p>Put the sketch beside the screen before revealing the design.</p>
          <button className="primary" onClick={() => setPhase("compare")}>
            Compare drawings
          </button>
        </section>
      )}
      {phase === "compare" && (
        <section className="play-panel">
          <h2>The original design</h2>
          <Diagram card={deck.card} />
          <p>Which shapes and positions matched?</p>
          <button className="primary" onClick={next}>
            Swap roles · next design
          </button>
        </section>
      )}
    </>
  );
}

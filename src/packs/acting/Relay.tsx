"use client";

import { useState } from "react";
import { PlayerSetup, useConceal, useDeck } from "@/components/game-tools";
import type { Game } from "@/lib/types";
import type { ActingCard } from "./content";
import { useRoundCards } from "@/components/round-content";
import { Concealed, EndOfDeck } from "./Controls";

export default function Relay({ game }: { game: Game }) {
  const deck = useDeck(useRoundCards<ActingCard>());
  const [names, setNames] = useState<string[]>([]);
  const [starter, setStarter] = useState(0);
  const [position, setPosition] = useState(0);
  const [phase, setPhase] = useState<
    "pass" | "read" | "chain" | "guess" | "compare"
  >("pass");
  useConceal(() =>
    setPhase((current) =>
      current === "read" ? "pass" : current === "compare" ? "guess" : current,
    ),
  );
  const nameAt = (offset: number) => names[(starter + offset) % names.length];
  const acted = game.slug === "telephone-charades";
  function skipPrompt() {
    setPhase("pass");
    setPosition(0);
    deck.next();
  }
  function nextRound() {
    setPhase("pass");
    setPosition(0);
    setStarter((starter + 1) % names.length);
    deck.next();
  }
  if (!names.length)
    return (
      <PlayerSetup
        min={game.min}
        label="Players in handoff order"
        onStart={setNames}
      />
    );
  if (!deck.card)
    return (
      <EndOfDeck
        onReshuffle={() => {
          deck.reshuffle();
          setPhase("pass");
        }}
      />
    );
  if (phase === "pass")
    return <Concealed who={nameAt(0)} onReveal={() => setPhase("read")} />;
  return (
    <section className="play-panel">
      <span className="eyebrow">
        {acted ? "Silent relay" : "Whisper chain"} · Round {deck.index + 1}
      </span>
      {phase === "read" && (
        <>
          <h2 className="prompt">{deck.card.text}</h2>
          <p>
            Memorize the {acted ? "action" : "line"}, then hide it before
            turning to {nameAt(1)}.
          </p>
          <div className="actions">
            <button className="primary" onClick={() => setPhase("chain")}>
              Hide and pass
            </button>
            <button onClick={skipPrompt}>Skip prompt</button>
          </div>
        </>
      )}
      {phase === "chain" && (
        <>
          <h2 className="prompt">
            {nameAt(position)} to {nameAt(position + 1)}
          </h2>
          <p>
            {acted
              ? "Mime what you remember once, without words. Only the next person watches."
              : "Whisper what you remember once. Keep the message out of earshot of the other players."}
          </p>
          <p>
            Handoff {position + 1} of {names.length - 1}
          </p>
          <button
            className="primary"
            onClick={() => {
              if (position + 2 === names.length) setPhase("guess");
              else setPosition(position + 1);
            }}
          >
            Handoff complete
          </button>
        </>
      )}
      {phase === "guess" && (
        <>
          <h2 className="prompt">
            {nameAt(names.length - 1)},{" "}
            {acted ? "make your guess" : "say the message aloud"}.
          </h2>
          <button className="primary" onClick={() => setPhase("compare")}>
            Reveal original
          </button>
        </>
      )}
      {(phase === "chain" || phase === "guess") && (
        <button onClick={skipPrompt}>Skip prompt</button>
      )}
      {phase === "compare" && (
        <>
          <p>The original {acted ? "action" : "message"}</p>
          <h2 className="prompt">{deck.card.text}</h2>
          <button className="primary" onClick={nextRound}>
            Next round
          </button>
        </>
      )}
    </section>
  );
}

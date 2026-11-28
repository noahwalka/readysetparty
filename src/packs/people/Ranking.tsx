"use client";
import { useState } from "react";
import { useConceal } from "@/components/game-tools";
import type { PeopleCard } from "./content";

export function Ranking({
  card,
  player,
}: {
  card: PeopleCard;
  player: string;
}) {
  const [stage, setStage] = useState<"pass" | "choose" | "guess" | "reveal">(
    "pass",
  );
  const [order, setOrder] = useState<string[]>([]);
  useConceal(() =>
    setStage((s) => (s === "choose" ? "pass" : s === "reveal" ? "guess" : s)),
  );
  if (stage === "pass")
    return (
      <>
        <p className="eyebrow">Private turn</p>
        <h2 className="prompt">Pass to {player}</h2>
        <p>Only the ranker should look. Refreshing resets the private game.</p>
        <button className="primary" onClick={() => setStage("choose")}>
          Reveal options
        </button>
      </>
    );
  if (stage === "choose")
    return (
      <>
        <p className="eyebrow">{player} · private ranking</p>
        <h2 className="prompt">{card.text}</h2>
        <p>Tap each option from favorite to least favorite.</p>
        <div className="actions">
          {card.options
            ?.filter((o) => !order.includes(o))
            .map((o) => (
              <button key={o} onClick={() => setOrder([...order, o])}>
                {o}
              </button>
            ))}
        </div>
        <ol aria-label="Your private ranking">
          {order.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ol>
        <div className="actions">
          <button
            disabled={!order.length}
            onClick={() => setOrder(order.slice(0, -1))}
          >
            Undo last choice
          </button>
          <button
            className="primary"
            disabled={order.length !== 3}
            onClick={() => setStage("guess")}
          >
            Hide and pass
          </button>
        </div>
      </>
    );
  return (
    <>
      <p className="eyebrow">{player}’s ranking</p>
      <h2 className="prompt">{card.text}</h2>
      {stage === "guess" ? (
        <>
          <ul>
            {card.options?.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <p>
            Everyone else, predict the order aloud. Reveal after all guesses are
            in.
          </p>
          <button className="primary" onClick={() => setStage("reveal")}>
            Reveal ranking
          </button>
        </>
      ) : (
        <>
          <ol aria-label="Revealed ranking">
            {order.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ol>
          <p>Award a point on the scoreboard for each exact prediction.</p>
          <button onClick={() => setStage("guess")}>Hide ranking</button>
        </>
      )}
    </>
  );
}

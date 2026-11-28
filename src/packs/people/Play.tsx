"use client";
import { useState } from "react";
import type { Game } from "@/lib/types";
import { PlayerSetup, useDeck } from "@/components/game-tools";
import type { PeopleCard } from "./content";
import { useRoundCards } from "@/components/round-content";
import { Ballot, SplitPrediction } from "./Votes";
import { Ranking } from "./Ranking";
import { CommonGround, CountdownRound, Spotlight } from "./Activities";
import "./people.css";

const seated = new Set([
  "spotlight",
  "voting",
  "pair-countdown",
  "private-ranking",
  "prediction",
]);

export default function Play({ game }: { game: Game }) {
  const [names, setNames] = useState<string[]>([]);
  if (seated.has(game.engine) && !names.length)
    return <PlayerSetup min={game.min} onStart={setNames} />;
  return <Session game={game} names={names} />;
}

function Session({ game, names }: { game: Game; names: string[] }) {
  const deck = useDeck(useRoundCards<PeopleCard>());
  const team = game.engine === "pair-countdown";
  const labels = team ? ["Group matches"] : names;
  const [history, setHistory] = useState<number[][]>([]);
  const scores = history.at(-1) ?? labels.map(() => 0);
  const award = (points: number[]) =>
    setHistory((h) => {
      const prior = h.at(-1) ?? labels.map(() => 0);
      return [...h, prior.map((p, i) => p + points[i])];
    });
  const adjust = (player: number, delta: number) =>
    award(labels.map((_, i) => (i === player ? delta : 0)));
  return (
    <div className="people-session">
      <section className="play-panel">
        {deck.card ? (
          <>
            <p className="eyebrow">
              Round {deck.index + 1} of {deck.total}
            </p>
            <Round
              key={deck.card.id}
              game={game}
              names={names}
              card={deck.card}
              index={deck.index}
              award={award}
            />
            <div className="actions people-next">
              <button className="secondary" onClick={deck.next}>
                Next round
              </button>
              <button onClick={deck.next}>Skip card</button>
            </div>
          </>
        ) : (
          <>
            <h2 className="prompt">Deck complete</h2>
            <p>
              You’ve played all {deck.total} cards. Finish here or shuffle the
              deck for another round.
            </p>
            <button className="primary" onClick={deck.reshuffle}>
              Reshuffle deck
            </button>
          </>
        )}
      </section>
      {!!labels.length && (
        <details className="scoreboard">
          <summary>Scoreboard</summary>
          {labels.map((label, i) => (
            <div className="score-row" key={i}>
              <span>{label}</span>
              <button
                aria-label={`Subtract point from ${label}`}
                onClick={() => adjust(i, -1)}
              >
                −
              </button>
              <b aria-label={`${label}: ${scores[i]} points`}>{scores[i]}</b>
              <button
                aria-label={`Add point to ${label}`}
                onClick={() => adjust(i, 1)}
              >
                +
              </button>
            </div>
          ))}
          <button
            disabled={!history.length}
            onClick={() => setHistory((h) => h.slice(0, -1))}
          >
            Undo score
          </button>
        </details>
      )}
    </div>
  );
}

function Round({
  game,
  names,
  card,
  index,
  award,
}: {
  game: Game;
  names: string[];
  card: PeopleCard;
  index: number;
  award: (points: number[]) => void;
}) {
  const turn = names.length ? index % names.length : 0;
  switch (game.engine) {
    case "voting":
      return (
        <Ballot
          card={card}
          names={names}
          minority={game.slug === "minority-wins"}
          award={award}
        />
      );
    case "prediction":
      return (
        <SplitPrediction card={card} names={names} turn={turn} award={award} />
      );
    case "spotlight":
      return <Spotlight card={card} name={names[turn]} />;
    case "private-ranking":
      return <Ranking card={card} player={names[turn]} />;
    case "cooperative":
      return <CommonGround card={card} />;
    case "countdown":
      return <CountdownRound card={card} />;
    case "pair-countdown": {
      const first = index * 2;
      return (
        <CountdownRound
          card={card}
          pair={[
            names[first % names.length],
            names[(first + 1) % names.length],
          ]}
          point={() => award([1])}
        />
      );
    }
    case "crew":
      return (
        <>
          <h2 className="prompt">{card.text}</h2>
          <ul className="people-options">
            {card.options?.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
          <p>
            Captain, cast someone in each role and explain your picks. The next
            captain takes the next mission.
          </p>
        </>
      );
    default:
      return (
        <>
          <p className="eyebrow">This round’s award</p>
          <h2 className="prompt">{card.text}</h2>
          <p>Point together on three. Share the award if the vote is tied.</p>
        </>
      );
  }
}

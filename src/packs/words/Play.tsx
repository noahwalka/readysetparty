"use client";

import { useState } from "react";
import type { Game } from "@/lib/types";
import { PlayerSetup, useDeck } from "@/components/game-tools";
import type { WordCard } from "./content";
import { useRoundCards } from "@/components/round-content";
import {
  CategoryRound,
  CountToTwenty,
  MemoryChain,
  WordBomb,
} from "./TurnGames";
import {
  AlphabetRace,
  Interview,
  JudgedChallenge,
  LastLetter,
  OppositeAttack,
  WordRally,
} from "./WordChallenges";

function DeckRound({ game, names }: { game: Game; names: string[] }) {
  const deck = useDeck(useRoundCards<WordCard>());
  const card = deck.card;
  if (!card)
    return (
      <div className="play-panel">
        <p className="eyebrow">Deck complete</p>
        <h2 className="prompt">Every card played.</h2>
        <button className="primary" onClick={deck.reshuffle}>
          Reshuffle deck
        </button>
      </div>
    );
  const props = { card, next: deck.next, names };
  function round() {
    switch (game.slug) {
      case "categories":
        return <CategoryRound {...props} />;
      case "alphabet-race":
        return <AlphabetRace key={props.card.id} {...props} />;
      case "last-letter-chain":
        return <LastLetter key={props.card.id} {...props} />;
      case "letter-categories":
        return (
          <>
            <p className="eyebrow">Letter {props.card.text}</p>
            <h2 className="prompt">{props.card.extra}</h2>
            <p>
              Say an answer that starts with <strong>{props.card.text}</strong>.
            </p>
            <div className="actions">
              <button className="primary" onClick={deck.next}>
                Next combination
              </button>
              <button onClick={deck.next}>Skip</button>
            </div>
          </>
        );
      case "rhyme-round":
      case "word-association":
        return (
          <WordRally
            key={props.card.id}
            {...props}
            rhyme={game.slug === "rhyme-round"}
          />
        );
      case "opposite-attack":
        return <OppositeAttack key={props.card.id} {...props} />;
      case "dont-say-yes-or-no":
        return <Interview {...props} />;
      case "word-bomb":
        return <WordBomb key={props.card.id} {...props} />;
      case "memory-chain":
        return <MemoryChain key={props.card.id} {...props} />;
      default:
        return (
          <JudgedChallenge key={props.card.id} {...props} slug={game.slug} />
        );
    }
  }
  return <div className="play-panel">{round()}</div>;
}

export default function Play({ game }: { game: Game }) {
  const [names, setNames] = useState<string[]>([]);
  if (game.slug === "count-to-20")
    return (
      <div className="play-panel">
        <CountToTwenty />
      </div>
    );
  if (
    !names.length &&
    ["categories", "word-bomb", "memory-chain"].includes(game.slug)
  ) {
    return (
      <PlayerSetup
        min={game.min}
        onStart={setNames}
        label="Players in turn order"
      />
    );
  }
  return <DeckRound game={game} names={names} />;
}

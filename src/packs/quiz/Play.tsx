"use client";
import { Scoreboard, useDeck } from "@/components/game-tools";
import type { Entry, Game } from "@/lib/types";
import { useRoundCards } from "@/components/round-content";
import { QuizRound } from "./QuizRound";
import { NumericPlay } from "./NumericPlay";
import { MemoryPlay } from "./MemoryPlay";
import { TwentyQuestions } from "./TwentyQuestions";

function CardTable({ slug, cards }: { slug: string; cards: Entry[] }) {
  const deck = useDeck(cards);
  return (
    <div className="play-panel">
      {deck.card ? (
        <>
          <p className="eyebrow">
            Round {deck.index + 1} / {deck.total}
          </p>
          {slug === "20-questions" ? (
            <TwentyQuestions
              key={deck.card.id}
              target={deck.card.text}
              next={deck.next}
            />
          ) : (
            <QuizRound
              key={deck.card.id}
              slug={slug}
              card={deck.card}
              advance={deck.next}
            />
          )}
        </>
      ) : (
        <>
          <h2>Deck complete</h2>
          <button className="primary" onClick={deck.reshuffle}>
            Reshuffle deck
          </button>
        </>
      )}
      {["party-trivia", "riddle-race"].includes(slug) && (
        <Scoreboard names={["Team 1", "Team 2"]} />
      )}
    </div>
  );
}
export default function Play({ game }: { game: Game }) {
  const { slug } = game;
  const cards = useRoundCards();
  if (slug === "closest-guess-wins") return <NumericPlay cards={cards} />;
  if (slug === "memory-flash" || slug === "whats-missing")
    return <MemoryPlay cards={cards} missing={slug === "whats-missing"} />;
  return <CardTable slug={slug} cards={cards} />;
}

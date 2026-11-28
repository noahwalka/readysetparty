"use client";
import { useState } from "react";
import type { Game, Entry } from "@/lib/types";
import { PlayerSetup, useDeck } from "@/components/game-tools";
import { banks } from "./content";
import { LieRound, AuthorRound, AlibiRound } from "./WrittenRounds";
import { RoleRound } from "./RoleRound";
import { MissionRound, RuleRound, StoryRound } from "./OtherRounds";
import "./private.css";

const empty: Entry[] = [];

function Session({ game, names }: { game: Game; names: string[] }) {
  const cards = useDeck(banks[game.slug] ?? empty);
  const [round, setRound] = useState(0);
  const teller = names[round % names.length];
  function next() {
    cards.next();
    setRound(round + 1);
  }
  if (game.engine === "lie")
    return (
      <>
        <LieRound
          key={round}
          teller={teller}
          next={() => setRound(round + 1)}
        />
        <button className="secondary" onClick={() => setRound(round + 1)}>
          Skip storyteller
        </button>
      </>
    );
  if (game.engine === "missions") return <MissionRound names={names} />;
  if (!cards.card)
    return (
      <section className="play-panel">
        <h2>Deck complete</h2>
        <p>Every card has been drawn. Reshuffle to play again.</p>
        <button className="primary" onClick={cards.reshuffle}>
          Reshuffle deck
        </button>
      </section>
    );
  const card = cards.card;
  let play;
  switch (game.engine) {
    case "story-challenge":
      play = (
        <StoryRound
          key={card.id}
          teller={teller}
          topic={card.text}
          next={next}
          skip={cards.next}
        />
      );
      break;
    case "imposter":
    case "odd-word":
      play = (
        <RoleRound
          key={card.id}
          names={names}
          shared={card.text}
          alternate={card.alternate as string | undefined}
          next={next}
        />
      );
      break;
    case "rulekeeper":
      play = (
        <RuleRound
          key={card.id}
          keeper={teller}
          rule={card.text}
          accepted={card.accepted as string}
          rejected={card.rejected as string}
          next={next}
        />
      );
      break;
    case "authorship":
      play = (
        <AuthorRound
          key={card.id}
          prompt={card.text}
          names={names}
          next={next}
        />
      );
      break;
    case "alibi":
      play = (
        <AlibiRound
          key={card.id}
          scene={card.text}
          questions={card.questions as string[]}
          witnesses={[teller, names[(round + 1) % names.length]]}
          next={next}
        />
      );
      break;
    default:
      throw new Error("Unknown private game engine");
  }
  return (
    <>
      {play}
      <button className="secondary" onClick={next}>
        Skip round
      </button>
    </>
  );
}

export default function Play({ game }: { game: Game }) {
  const [names, setNames] = useState<string[] | null>(null);
  return (
    <div className="private-game">
      <p className="private-note">
        Pass the device with the screen covered. Refreshing resets this private
        game.
      </p>
      {names ? (
        <Session game={game} names={names} />
      ) : (
        <>
          <p>
            {game.engine === "alibi"
              ? "The first two players are the first witnesses. Everyone else judges."
              : "Enter names in seating order, or use the suggested names."}
          </p>
          <PlayerSetup min={game.min} max={12} onStart={setNames} />
        </>
      )}
    </div>
  );
}

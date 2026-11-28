"use client";
import { useState } from "react";
import { Timer } from "@/components/game-tools";
import type { PeopleCard } from "./content";

export function CountdownRound({
  card,
  pair,
  point,
}: {
  card: PeopleCard;
  pair?: string[];
  point?: () => void;
}) {
  const [go, setGo] = useState(false);
  const [result, setResult] = useState("");
  return (
    <>
      <p className="eyebrow">{pair ? pair.join(" & ") : "Everyone points"}</p>
      <h2 className="prompt">{card.text}</h2>
      {!go ? (
        <>
          <p>
            {pair
              ? "Both players think of an answer. Speak when the countdown ends."
              : "Silently choose someone in the room. Point when the countdown ends."}
          </p>
          <Timer seconds={3} onExpire={() => setGo(true)} />
        </>
      ) : (
        <div role="status">
          <h3>{pair ? "Go! Say your answers." : "Point now!"}</h3>
          {pair ? (
            result ? (
              <p>{result}</p>
            ) : (
              <div className="actions">
                <button
                  className="primary"
                  onClick={() => {
                    point?.();
                    setResult("Match! One shared point.");
                  }}
                >
                  Mark a match
                </button>
                <button onClick={() => setResult("No match this turn.")}>
                  No match
                </button>
              </div>
            )
          ) : (
            <p>See where the votes landed. Ties share the nomination.</p>
          )}
        </div>
      )}
    </>
  );
}

export function Spotlight({ card, name }: { card: PeopleCard; name: string }) {
  const [answer, setAnswer] = useState(false);
  return (
    <>
      <p className="eyebrow">In the spotlight · {name}</p>
      <h2 className="prompt">{card.text}</h2>
      {answer ? (
        <p role="status">
          {name}, share your answer aloud. Use the scoreboard to give one point
          to each correct guesser.
        </p>
      ) : (
        <>
          <p>
            Everyone except {name} guesses aloud. Keep the real answer quiet for
            now.
          </p>
          <button className="primary" onClick={() => setAnswer(true)}>
            All guesses are in
          </button>
        </>
      )}
    </>
  );
}

export function CommonGround({ card }: { card: PeopleCard }) {
  const [matches, setMatches] = useState(0);
  return (
    <>
      <h2 className="prompt">{card.text}</h2>
      <p aria-live="polite">
        {matches} of 3 shared answers
        {matches === 3 ? " · Common ground found!" : ""}
      </p>
      <div className="actions">
        <button
          className="primary"
          disabled={matches === 3}
          onClick={() => setMatches(matches + 1)}
        >
          Everyone agrees
        </button>
        <button disabled={!matches} onClick={() => setMatches(matches - 1)}>
          Undo answer
        </button>
      </div>
    </>
  );
}

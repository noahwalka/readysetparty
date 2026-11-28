"use client";
import { SourceNote } from "./SourceNote";
import { useState } from "react";
import type { Entry } from "@/lib/types";
import { PlayerSetup, useDeck } from "@/components/game-tools";
import { closest, parseGuess } from "./logic";

export function NumericPlay({ cards }: { cards: Entry[] }) {
  const [names, setNames] = useState<string[]>([]);
  return names.length ? (
    <NumericTable names={names} cards={cards} />
  ) : (
    <PlayerSetup min={2} max={12} onStart={setNames} />
  );
}

function NumericTable({ names, cards }: { names: string[]; cards: Entry[] }) {
  const deck = useDeck(cards);
  const [totals, setTotals] = useState<number[]>(() => names.map(() => 0));
  const [raw, setRaw] = useState<string[]>(() => names.map(() => ""));
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState("");
  const card = deck.card;
  const guesses = raw.map(parseGuess);
  const result =
    revealed && card
      ? closest(guesses.map(Number), Number(card.value))
      : undefined;
  function next() {
    if (result) setTotals(totals.map((n, i) => n + result[i].point));
    setRaw(names.map(() => ""));
    setRevealed(false);
    setError("");
    deck.next();
  }
  return (
    <div className="play-panel">
      {card ? (
        <>
          <p className="eyebrow">
            Estimate · {deck.index + 1} / {deck.total}
          </p>
          <h2 className="prompt">{card.text}</h2>
          {result ? (
            <>
              <p className="eyebrow">The answer</p>
              <h3 className="prompt">
                {String(card.value)} {String(card.unit)}
              </h3>
              <p>{String(card.explanation)}</p>
              <SourceNote card={card} />
              <ul>
                {names.map((name, i) => (
                  <li key={name}>
                    {name} guessed {raw[i]}. Difference: {result[i].difference}{" "}
                    {String(card.unit)}.{" "}
                    {result[i].point ? "+1 point" : "0 points"}
                  </li>
                ))}
              </ul>
              <div className="actions">
                <button className="primary" onClick={next}>
                  Next round
                </button>
                <button onClick={() => setRevealed(false)}>Edit guesses</button>
              </div>
            </>
          ) : (
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                if (guesses.some((n) => n === null)) {
                  setError(
                    "Enter one number for everyone. Use up to three decimal places and a magnitude of one billion or less.",
                  );
                  return;
                }
                setError("");
                setRevealed(true);
              }}
            >
              <p>Record one guess per player in {String(card.unit)}.</p>
              {names.map((name, i) => (
                <label key={name}>
                  {name} ({String(card.unit)})
                  <input
                    aria-label={`${name} guess`}
                    inputMode="decimal"
                    maxLength={24}
                    required
                    value={raw[i]}
                    onChange={(e) =>
                      setRaw(raw.map((s, j) => (j === i ? e.target.value : s)))
                    }
                  />
                </label>
              ))}
              {error && <p role="alert">{error}</p>}
              <div className="actions">
                <button type="submit" className="primary">
                  Check guesses
                </button>
                <button type="button" onClick={next}>
                  Skip
                </button>
              </div>
            </form>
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
      <p className="eyebrow">Session score</p>
      <ul>
        {names.map((name, i) => (
          <li key={name}>
            {name}: {totals[i] + (result?.[i].point ?? 0)}
          </li>
        ))}
      </ul>
    </div>
  );
}

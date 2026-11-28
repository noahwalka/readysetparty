"use client";
import { useId, useState } from "react";
import { parseCount, scoreVote, type Vote } from "./scoring";
import type { PeopleCard } from "./content";

interface VoteProps {
  names: string[];
  card: PeopleCard;
  minority: boolean;
  award: (points: number[]) => void;
}

export function Ballot({ names, card, minority, award }: VoteProps) {
  const [votes, setVotes] = useState<(Vote | null)[]>(() =>
    names.map(() => null),
  );
  const [counted, setCounted] = useState(false);
  const id = useId();
  const result = counted ? scoreVote(votes, minority) : null;
  const letters = ["A", "B"] as const;
  return (
    <>
      <h2 className="prompt">{card.text}</h2>
      <ol type="A" className="people-options">
        {card.options?.map((option, i) => (
          <li key={option}>
            <b>{letters[i]}</b> {option}
          </li>
        ))}
      </ol>
      {result ? (
        <div role="status" className="people-result">
          <h3>
            {result.winning
              ? `Side ${result.winning} scores!`
              : result.a === result.b
                ? "A tie — zero points."
                : "Unanimous — zero points."}
          </h3>
          <p>
            A received {result.a} {result.a === 1 ? "vote" : "votes"}. B
            received {result.b} {result.b === 1 ? "vote" : "votes"}.
          </p>
          {result.winning && (
            <p>
              One point each for{" "}
              {names.filter((_, i) => result.points[i]).join(", ")}.
            </p>
          )}
        </div>
      ) : (
        <>
          <p>
            Everyone show one finger for A or two for B together. Host, enter
            the votes.
          </p>
          {names.map((name, i) => (
            <fieldset key={i} className="people-vote-row">
              <legend>{name}</legend>
              {letters.map((letter) => (
                <label key={letter}>
                  <input
                    type="radio"
                    name={id + i}
                    value={letter}
                    checked={votes[i] === letter}
                    onChange={() =>
                      setVotes(votes.map((v, j) => (j === i ? letter : v)))
                    }
                  />{" "}
                  {letter}
                </label>
              ))}
            </fieldset>
          ))}
          <button
            className="primary"
            disabled={votes.includes(null)}
            onClick={() => {
              const submission = scoreVote(votes, minority);
              award(submission.points);
              setCounted(true);
            }}
          >
            Score this vote
          </button>
        </>
      )}
    </>
  );
}

export function SplitPrediction({
  card,
  names,
  turn,
  award,
}: Omit<VoteProps, "minority"> & { turn: number }) {
  const [input, setInput] = useState("");
  const [prediction, setPrediction] = useState<number | null>(null);
  const [actual, setActual] = useState<number | null>(null);
  const count = parseCount(input, names.length);
  return (
    <>
      <p className="eyebrow">{names[turn]} predicts</p>
      <h2 className="prompt">{card.text}</h2>
      {prediction !== null && (
        <p>
          Locked prediction: <strong>{prediction} yes</strong> out of{" "}
          {names.length}.
        </p>
      )}
      {actual !== null ? (
        <div role="status">
          <p>Actual count: {actual} yes.</p>
          <h3>
            {prediction === actual
              ? `Exact match! One point for ${names[turn]}.`
              : "No match this time."}
          </h3>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (count === null) return;
            if (prediction === null) setPrediction(count);
            else {
              setActual(count);
              if (count === prediction)
                award(names.map((_, i) => Number(i === turn)));
            }
            setInput("");
          }}
        >
          <p>
            {prediction === null
              ? "Predict the number of yes votes before anyone raises a hand."
              : "Everyone votes now, including the predictor."}
          </p>
          <label>
            {prediction === null ? "Predicted yes votes" : "Actual yes votes"}
            <input
              type="number"
              required
              min={0}
              max={names.length}
              step={1}
              inputMode="numeric"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </label>
          <button disabled={count === null} type="submit" className="primary">
            {prediction === null ? "Lock prediction" : "Check prediction"}
          </button>
        </form>
      )}
    </>
  );
}

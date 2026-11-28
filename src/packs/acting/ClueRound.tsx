"use client";

import { useState } from "react";
import { Check, EyeOff, SkipForward } from "lucide-react";
import { Timer, useConceal, useDeck } from "@/components/game-tools";
import type { Game } from "@/lib/types";
import type { ActingCard } from "./content";
import { useRoundCards } from "@/components/round-content";
import { Concealed, EndOfDeck, TurnLength } from "./Controls";

const roles: Record<string, string> = {
  charades: "the actor",
  "reverse-charades": "the acting team",
  "guess-the-word": "the clue-giver",
  "forbidden-clues": "the clue-giver and referee",
  "forehead-guess": "the helper",
  "one-word-clues": "the clue-givers",
  "sound-effects-only": "the performer",
  "hum-the-tune": "the singer",
  "impression-guess": "the performer",
  "emotion-switch": "the actor",
  "draw-and-guess": "the artist",
};

interface Score {
  turn: number;
  team: number;
  delta: number;
}
export default function ClueRound({ game }: { game: Game }) {
  const deck = useDeck(useRoundCards<ActingCard>());
  const [phase, setPhase] = useState<"ready" | "playing" | "done">("ready");
  const [shown, setShown] = useState(false);
  const [awaitingReader, setAwaitingReader] = useState(false);
  const [expired, setExpired] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const [turn, setTurn] = useState(0);
  const [scoring, setScoring] = useState(false);
  const [points, setPoints] = useState<Score[]>([]);
  const [last, setLast] = useState("");
  useConceal(() => setShown(false));
  const team = turn % 2;
  const total = (items: Score[]) =>
    items.reduce((sum, point) => sum + point.delta, 0);
  const turnScore = total(points.filter((p) => p.turn === turn));
  const adjust = (delta: number) =>
    setPoints((p) => [...p, { turn, team, delta }]);
  const consume = (result: "correct" | "pass" | "violation") => {
    if (result === "correct") adjust(1);
    setLast(
      result === "correct"
        ? "Correct. One point."
        : result === "pass"
          ? "Passed."
          : "Violation. No point.",
    );
    if (!shown) setAwaitingReader(true);
    deck.next();
    if (deck.index + 1 === deck.total) {
      setPhase("done");
      setShown(false);
    }
  };
  const judgingControls = (
    <>
      <button className="primary" onClick={() => consume("correct")}>
        <Check size={18} /> Correct
      </button>
      <button onClick={() => consume("pass")}>
        <SkipForward size={18} /> Pass
      </button>
      {game.slug === "forbidden-clues" && (
        <button onClick={() => consume("violation")}>Violation</button>
      )}
    </>
  );
  const finish = (timeUp = false) => {
    if (phase !== "playing") return;
    setShown(false);
    setPhase("done");
    setLast("");
    setExpired(timeUp);
    if (!awaitingReader) deck.next();
  };
  const nextTurn = () => {
    if (!deck.card) deck.reshuffle();
    setTurn((t) => t + 1);
    setPhase("ready");
    setShown(false);
    setExpired(false);
    setAwaitingReader(false);
    setLast("");
  };
  const scoreTools = (
    <div className="actions">
      <button onClick={() => adjust(1)}>Add point</button>
      <button disabled={turnScore <= 0} onClick={() => adjust(-1)}>
        Subtract point
      </button>
      <button
        disabled={!points.length}
        onClick={() => setPoints((p) => p.slice(0, -1))}
      >
        Undo score
      </button>
    </div>
  );
  return (
    <>
      {phase === "done" ? (
        <section className="play-panel">
          <p className="eyebrow">
            {expired ? "Time’s up · " : ""}Turn {turn + 1} complete
          </p>
          <h2 className="prompt">
            {turnScore} correct {turnScore === 1 ? "guess" : "guesses"}
          </h2>
          {scoreTools}
          {deck.card ? (
            <button className="primary" onClick={nextTurn}>
              Next turn
            </button>
          ) : (
            <EndOfDeck onReshuffle={nextTurn} />
          )}
        </section>
      ) : (
        <>
          {phase === "ready" && (
            <div className="actions">
              <TurnLength seconds={seconds} onChange={setSeconds} />
              {turn === 0 && (
                <label>
                  <input
                    type="checkbox"
                    checked={scoring}
                    onChange={(e) => setScoring(e.target.checked)}
                  />{" "}
                  Keep team scores
                </label>
              )}
            </div>
          )}
          {phase === "playing" && (
            <Timer seconds={seconds} autoStart onExpire={() => finish(true)} />
          )}
          {!shown ? (
            <Concealed
              who={roles[game.slug]}
              onReveal={() => {
                setShown(true);
                setAwaitingReader(false);
                setPhase("playing");
              }}
            >
              <p>{game.rules[0]}</p>
            </Concealed>
          ) : (
            deck.card && (
              <section className="play-panel">
                <p className="eyebrow">
                  Card {deck.index + 1} of {deck.total} ·{" "}
                  {deck.card.emotion ? "Read this line" : game.name}
                </p>
                <h2
                  className="prompt"
                  style={
                    game.slug === "forehead-guess"
                      ? {
                          fontSize: "clamp(3rem, 10vw, 6.5rem)",
                          overflowWrap: "anywhere",
                        }
                      : undefined
                  }
                >
                  {deck.card.text}
                </h2>
                {deck.card.forbidden && (
                  <p>
                    <strong>Forbidden words</strong> ·{" "}
                    {deck.card.forbidden.join(" · ")}
                  </p>
                )}
                {deck.card.emotion && (
                  <p>
                    <strong>Secret emotion</strong> · {deck.card.emotion}
                  </p>
                )}
                <p>{game.rules[1]}</p>
                <div className="actions">
                  {judgingControls}
                  <button onClick={() => setShown(false)}>
                    <EyeOff size={18} /> Hide and pass
                  </button>
                </div>
              </section>
            )
          )}
          {phase === "playing" && (
            <div>
              {!shown && !awaitingReader && (
                <>
                  <p>
                    Helper controls · keep the card hidden while the team
                    guesses.
                  </p>
                  <div className="actions">{judgingControls}</div>
                </>
              )}
              <p role="status">
                {last} {turnScore} correct this turn.
              </p>
              <div className="actions">
                <button
                  disabled={!points.length}
                  onClick={() => {
                    setPoints((p) => p.slice(0, -1));
                    setLast("Score corrected.");
                  }}
                >
                  Undo score
                </button>
                <button onClick={() => finish()}>End turn</button>
              </div>
            </div>
          )}
        </>
      )}
      {scoring && (
        <aside className="play-panel">
          <p className="eyebrow">Team scores · Team {team + 1}’s turn</p>
          <p>
            {[0, 1]
              .map(
                (i) =>
                  "Team " +
                  (i + 1) +
                  ": " +
                  total(points.filter((p) => p.team === i)),
              )
              .join("  ·  ")}
          </p>
        </aside>
      )}
    </>
  );
}

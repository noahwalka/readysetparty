"use client";
import { useState } from "react";
import { useConceal } from "@/components/game-tools";

export function TwentyQuestions({
  target,
  next,
}: {
  target: string;
  next: () => void;
}) {
  const [phase, setPhase] = useState<
    "handoff" | "secret" | "play" | "end" | "revealed"
  >("handoff");
  const [count, setCount] = useState(0);
  const [result, setResult] = useState("");
  useConceal(() => {
    if (phase === "secret") setPhase("handoff");
    if (phase === "revealed") setPhase("end");
  });
  const end = (outcome: string) => {
    setResult(outcome);
    setPhase("end");
  };
  return (
    <>
      {phase === "handoff" && (
        <>
          <h2 className="prompt">Pass to the answerer</h2>
          <p>
            Only the answerer should look. Refreshing resets this private round.
          </p>
          <button className="primary" onClick={() => setPhase("secret")}>
            Reveal target
          </button>
        </>
      )}
      {phase === "secret" && (
        <>
          <p className="eyebrow">Your secret target</p>
          <h2 className="prompt">{target}</h2>
          <button className="primary" onClick={() => setPhase("play")}>
            Hide and pass
          </button>
        </>
      )}
      {phase === "play" && (
        <>
          <h2 className="prompt">{count} / 20 questions</h2>
          <p>
            {count === 20
              ? "All questions used. Mark whether the last guess solved it."
              : "Ask a yes-or-no question aloud, then count it here."}
          </p>
          <div className="actions">
            <button
              className="primary"
              disabled={count === 20}
              onClick={() => setCount((n) => Math.min(n + 1, 20))}
            >
              Count question
            </button>
            <button
              disabled={!count}
              onClick={() => setCount((n) => Math.max(0, n - 1))}
            >
              Undo question
            </button>
          </div>
          <div className="actions">
            <button onClick={() => end("Solved!")}>Solved</button>
            <button onClick={() => end("Round finished")}>Failed</button>
          </div>
        </>
      )}
      {phase === "end" && (
        <>
          <h2 className="prompt">{result}</h2>
          <p>{count} of 20 questions used.</p>
          <button className="primary" onClick={() => setPhase("revealed")}>
            Reveal final target
          </button>
        </>
      )}
      {phase === "revealed" && (
        <>
          <p className="eyebrow">The target was</p>
          <h2 className="prompt">{target}</h2>
          <button className="primary" onClick={next}>
            Next round
          </button>
        </>
      )}
      {phase !== "revealed" && (
        <button className="secondary" onClick={next}>
          Skip round
        </button>
      )}
    </>
  );
}

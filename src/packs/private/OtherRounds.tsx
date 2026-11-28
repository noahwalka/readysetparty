"use client";
import { useState } from "react";
import { Handoff } from "./Handoff";
import { shuffle } from "@/lib/play";
import { missions } from "./content";

export function StoryRound({
  teller,
  topic,
  next,
  skip,
}: {
  teller: string;
  topic: string;
  next: () => void;
  skip: () => void;
}) {
  const [phase, setPhase] = useState<"read" | "tell" | "reveal">("read");
  const [truth] = useState(() => Math.random() < 0.5);
  if (phase === "read")
    return (
      <Handoff to={teller} onDone={() => setPhase("tell")}>
        <p className="eyebrow">
          {truth ? "Tell a true story" : "Invent a story"}
        </p>
        <h2 className="prompt">{topic}</h2>
        <button className="secondary" onClick={skip}>
          Skip topic
        </button>
      </Handoff>
    );
  if (phase === "tell")
    return (
      <section className="play-panel">
        <h2 className="prompt">True story or fake?</h2>
        <p>
          {teller}, tell the room your story. Everyone else votes true or fake
          aloud.
        </p>
        <button className="primary" onClick={() => setPhase("reveal")}>
          Finish voting
        </button>
      </section>
    );
  return (
    <Handoff
      shared
      to="Reveal the assignment"
      onDone={next}
      done="Next storyteller"
    >
      <h2 className="prompt">{truth ? "True story" : "Invented story"}</h2>
      <p>{topic}</p>
    </Handoff>
  );
}

export function RuleRound({
  keeper,
  rule,
  accepted,
  rejected,
  next,
}: {
  keeper: string;
  rule: string;
  accepted: string;
  rejected: string;
  next: () => void;
}) {
  const [phase, setPhase] = useState<"read" | "test" | "result">("read");
  if (phase === "test")
    return (
      <section className="play-panel">
        <h2 className="prompt">What fits the pattern?</h2>
        <p>
          <strong>Accepted</strong> · {accepted}
        </p>
        <p>
          <strong>Rejected</strong> · {rejected}
        </p>
        <p>
          Take turns offering examples or guessing the rule. {keeper} judges
          each aloud.
        </p>
        <div className="actions">
          <button className="primary" onClick={() => setPhase("result")}>
            End guessing
          </button>
          <button onClick={() => setPhase("read")}>Keeper checks rule</button>
        </div>
      </section>
    );
  return (
    <Handoff
      key={phase}
      shared={phase === "result"}
      to={phase === "result" ? "Reveal the secret rule" : keeper}
      onDone={phase === "result" ? next : () => setPhase("test")}
      done={phase === "result" ? "Next rule" : "Hide and pass"}
    >
      <h2 className="prompt">{rule}</h2>
      <p>
        <strong>Accepted</strong> · {accepted}
      </p>
      <p>
        <strong>Rejected</strong> · {rejected}
      </p>
    </Handoff>
  );
}

export function MissionRound({ names }: { names: string[] }) {
  const [deck, setDeck] = useState(() => shuffle(missions));
  const [assignments, setAssignments] = useState<(string | null)[]>([]);
  const [reader, setReader] = useState(0);
  const [current, setCurrent] = useState<string | null>(deck[0]);
  const [offset, setOffset] = useState(1);
  const [stage, setStage] = useState<"read" | "play" | "result" | "done">(
    "read",
  );
  const [complete, setComplete] = useState<number[]>([]);
  const [history, setHistory] = useState<number[][]>([]);
  function beginNewRound(cards: string[], start: number) {
    setDeck(cards);
    setCurrent(cards[start]);
    setOffset(start + 1);
    setReader(0);
    setAssignments([]);
    setComplete([]);
    setHistory([]);
    setStage("read");
  }

  if (stage === "read")
    return (
      <Handoff
        key={reader}
        to={names[reader]}
        onDone={() => {
          setAssignments([...assignments, current]);
          if (reader + 1 === names.length) setStage("play");
          else {
            setReader(reader + 1);
            setCurrent(deck[offset]);
            setOffset(offset + 1);
          }
        }}
      >
        <p className="eyebrow">Your secret mission</p>
        <h2 className="prompt">{current ?? "Sit out this round"}</h2>
        <p>Keep this to yourself and try it during the conversation.</p>
        {current !== null && (
          <div className="actions">
            {offset + names.length - reader - 1 < deck.length && (
              <button
                onClick={() => {
                  setCurrent(deck[offset]);
                  setOffset(offset + 1);
                }}
              >
                Draw another mission
              </button>
            )}
            <button onClick={() => setCurrent(null)}>Sit out this round</button>
          </div>
        )}
      </Handoff>
    );
  if (stage === "play")
    return (
      <section className="play-panel">
        <h2 className="prompt">Missions in progress</h2>
        <p>Start chatting. Mark completions or keep them until the end.</p>
        <div className="actions">
          {names.map((name, n) => (
            <button
              key={n}
              aria-pressed={complete.includes(n)}
              onClick={() => {
                setHistory([...history, complete]);
                setComplete(
                  complete.includes(n)
                    ? complete.filter((i) => i !== n)
                    : [...complete, n],
                );
              }}
            >
              {name}
              {complete.includes(n) ? " · Completed" : ""}
            </button>
          ))}
        </div>
        <div className="actions">
          <button
            disabled={!history.length}
            onClick={() => {
              setComplete(history[history.length - 1]);
              setHistory(history.slice(0, -1));
            }}
          >
            Undo change
          </button>
          <button className="primary" onClick={() => setStage("result")}>
            End missions
          </button>
        </div>
      </section>
    );
  if (stage === "result")
    return (
      <Handoff
        shared
        to="Reveal the missions"
        done="Finish round"
        onDone={() => setStage("done")}
      >
        <h2>Mission report</h2>
        {assignments.map((mission, n) => (
          <p key={n}>
            <strong>
              {names[n]} ·{" "}
              {mission && complete.includes(n) ? "1 point" : "0 points"}
            </strong>
            <br />
            {mission ?? "Sat out this round"}
          </p>
        ))}
        <button className="secondary" onClick={() => setStage("play")}>
          Correct completions
        </button>
      </Handoff>
    );
  return (
    <section className="play-panel">
      <h2 className="prompt">Round complete</h2>
      {deck.length - offset >= names.length ? (
        <button className="primary" onClick={() => beginNewRound(deck, offset)}>
          Deal next missions
        </button>
      ) : (
        <>
          <p>
            {deck.length - offset} unused missions remain. A full deal requires{" "}
            {names.length}.
          </p>
          <button
            className="primary"
            onClick={() => beginNewRound(shuffle(missions), 0)}
          >
            Reshuffle missions
          </button>
        </>
      )}
    </section>
  );
}

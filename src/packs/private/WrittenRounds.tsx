"use client";
import { useState } from "react";
import { Timer } from "@/components/game-tools";
import { Fields, Handoff } from "./Handoff";
import { mixAnswers, validAnswers } from "./mechanics";

export function LieRound({
  teller,
  next,
  cue,
  skipCue,
}: {
  teller: string;
  cue: string;
  skipCue?: () => void;
  next: () => void;
}) {
  const [answers, setAnswers] = useState(["", "", ""]);
  const [lie, setLie] = useState<number | null>(null);
  const [phase, setPhase] = useState<"write" | "vote" | "result">("write");
  if (phase === "write")
    return (
      <Handoff
        to={teller}
        onDone={() => setPhase("vote")}
        disabled={!validAnswers(answers) || lie === null}
      >
        <h2>Write two truths and one lie</h2>
        <p><strong>Optional writing cue:</strong> {cue}</p>
        {skipCue
          ? <button type="button" onClick={skipCue}>Try another cue</button>
          : <p>Final cue in this deck. You can also use your own topic.</p>}
        <Fields
          labels={["Statement 1", "Statement 2", "Statement 3"]}
          answers={answers}
          onChange={setAnswers}
        />
        <fieldset>
          <legend>Which statement is the lie?</legend>
          {answers.map((_, i) => (
            <label key={i}>
              <input
                type="radio"
                name="lie"
                checked={lie === i}
                onChange={() => setLie(i)}
              />
              Statement {i + 1}
            </label>
          ))}
        </fieldset>
      </Handoff>
    );
  if (phase === "vote")
    return (
      <Handoff
        shared
        to="Time to vote"
        done="Finish voting"
        onDone={() => setPhase("result")}
      >
        <h2>Which one is invented?</h2>
        <ol>
          {answers.map((answer, i) => (
            <li key={i}>{answer}</li>
          ))}
        </ol>
        <p>Each listener votes aloud before you reveal the lie.</p>
      </Handoff>
    );
  return (
    <Handoff shared to="Reveal the lie" done="Next storyteller" onDone={next}>
      <p className="eyebrow">Statement {(lie ?? 0) + 1} was the lie</p>
      <h2 className="prompt">{answers[lie ?? 0]}</h2>
    </Handoff>
  );
}

export function AuthorRound({
  prompt,
  names,
  next,
}: {
  prompt: string;
  names: string[];
  next: () => void;
}) {
  const [answers, setAnswers] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [order, setOrder] = useState<ReturnType<typeof mixAnswers>>([]);
  const [index, setIndex] = useState(0);
  const [reveal, setReveal] = useState(false);
  if (!order.length)
    return (
      <Handoff
        key={"author-" + answers.length}
        to={names[answers.length]}
        disabled={!validAnswers([draft])}
        onDone={() => {
          const all = [...answers, draft.trim()];
          setDraft("");
          if (all.length === names.length) {
            setOrder(mixAnswers(all));
            setAnswers([]);
          } else setAnswers(all);
        }}
      >
        <h2>{prompt}</h2>
        <label>
          Your anonymous answer
          <input
            maxLength={180}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoComplete="off"
          />
        </label>
      </Handoff>
    );
  const current = order[index];
  return (
    <Handoff
      key={index + "-" + reveal}
      shared
      to={reveal ? "Reveal the author" : "Guess the author"}
      done={
        reveal
          ? index + 1 === names.length
            ? "Next round"
            : "Next answer"
          : "Lock in guesses"
      }
      onDone={() => {
        if (!reveal) {
          setReveal(true);
          return;
        }
        if (index + 1 === names.length) next();
        else {
          setIndex(index + 1);
          setReveal(false);
        }
      }}
    >
      <p className="eyebrow">
        Answer {index + 1} of {names.length}
      </p>
      <h2 className="prompt">{current.answer}</h2>
      {reveal ? (
        <p>Written by {names[current.author]}.</p>
      ) : (
        <p>Everyone guesses the author aloud.</p>
      )}
    </Handoff>
  );
}

export function AlibiRound({
  scene,
  questions,
  witnesses,
  next,
}: {
  scene: string;
  questions: string[];
  witnesses: string[];
  next: () => void;
}) {
  const [phase, setPhase] = useState(0);
  const [preparing, setPreparing] = useState(false);
  const [first, setFirst] = useState(["", "", ""]);
  const [second, setSecond] = useState(["", "", ""]);
  const [matched, setMatched] = useState<number[]>([]);
  const [history, setHistory] = useState<number[][]>([]);
  if (phase === 0)
    return (
      <>
        <Handoff
          key="prepare"
          onReveal={() => setPreparing(true)}
          to={witnesses.join(" and ")}
          done="Hide and pass"
          onDone={() => setPhase(1)}
        >
          <p className="eyebrow">Prepare your alibi together</p>
          <h2 className="prompt">{scene}</h2>
          <p>
            Agree on the details of your story before you answer separately.
          </p>
        </Handoff>
        {preparing && <Timer seconds={45} autoStart />}
      </>
    );
  if (phase === 1 || phase === 2)
    return (
      <Handoff
        key={phase}
        to={witnesses[phase - 1]}
        disabled={!validAnswers(phase === 1 ? first : second)}
        onDone={() => setPhase(phase + 1)}
      >
        <h2>Give your account</h2>
        <p>{scene}</p>
        <Fields
          labels={questions}
          answers={phase === 1 ? first : second}
          onChange={phase === 1 ? setFirst : setSecond}
        />
      </Handoff>
    );
  return (
    <Handoff shared to="Compare the alibis" onDone={next} done="Next case">
      <h2>Do their stories match?</h2>
      <p>
        The judges decide what counts as a match. Tap a match again to correct
        it.
      </p>
      {questions.map((question, i) => (
        <section key={i}>
          <h3>{question}</h3>
          <div className="alibi-pair">
            <p>
              <strong>{witnesses[0]}</strong>
              <br />
              {first[i]}
            </p>
            <p>
              <strong>{witnesses[1]}</strong>
              <br />
              {second[i]}
            </p>
          </div>
          <button
            aria-pressed={matched.includes(i)}
            onClick={() => {
              setHistory([...history, matched]);
              setMatched(
                matched.includes(i)
                  ? matched.filter((n) => n !== i)
                  : [...matched, i],
              );
            }}
          >
            {matched.includes(i) ? "Matched" : "Mark match"}
          </button>
        </section>
      ))}
      <p>{matched.length} of 3 matches</p>
      <button
        disabled={!history.length}
        onClick={() => {
          setMatched(history[history.length - 1]);
          setHistory(history.slice(0, -1));
        }}
      >
        Undo match change
      </button>
    </Handoff>
  );
}

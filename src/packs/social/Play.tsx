"use client";
import { useState } from "react";
import type { Game } from "@/lib/types";
import { shuffle } from "@/lib/play";
import { PlayerSetup, Timer } from "@/components/game-tools";
import type { SocialCard } from "./content";
import { useRoundCards } from "@/components/round-content";
import { CardFace } from "./CardFace";
import { afterTurn, nextCard } from "./session";
import "./social.css";

const rosterGames = ["hot-seat", "bad-answers-only", "one-word-story"];
const timed: Record<string, number> = {
  "defend-the-ridiculous": 30,
  "pitch-this": 45,
  "fake-movie-trailer": 45,
  "instant-expert": 45,
  "questions-only": 45,
  "forbidden-word-interview": 45,
};
const verdicts: Record<string, [string, string]> = {
  "questions-only": ["Questions all the way", "Mark a statement"],
  "forbidden-word-interview": ["Clean interview", "Mark a forbidden word"],
  "tongue-twister-showdown": ["Clean reading", "Mark a slip"],
  "dont-laugh": ["Stayed serious", "Reader laughed"],
};

function Selector({
  label,
  value,
  options,
  change,
}: {
  label: string;
  value: string;
  options: string[];
  change: (option: string) => void;
}) {
  return (
    <label className="social-field">
      {label}
      <select value={value} onChange={(e) => change(e.target.value)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
function Scores({
  names,
  points,
  undo,
  canUndo,
}: {
  names: string[];
  points: number[];
  undo: () => void;
  canUndo: boolean;
}) {
  return (
    <details className="scoreboard">
      <summary>Scores</summary>
      <ul>
        {names.map((n, i) => (
          <li key={n}>
            {n}: {points[i]} {points[i] === 1 ? "point" : "points"}
          </li>
        ))}
      </ul>
      <button disabled={!canUndo} onClick={undo}>
        Undo last award
      </button>
    </details>
  );
}
export default function Play({ game }: { game: Game }) {
  return <Session key={game.slug} game={game} />;
}
function Session({ game }: { game: Game }) {
  const [names, setNames] = useState<string[]>([]);
  const [setup, setSetup] = useState(rosterGames.includes(game.slug));
  const slug = game.slug;
  const truth = slug === "truth-or-dare";
  const hot = slug === "hot-seat";
  const judge = slug === "bad-answers-only";
  const story = slug === "one-word-story";
  const twister = slug === "tongue-twister-showdown";
  const cards = useRoundCards<SocialCard>();
  const [order, setOrder] = useState(() => shuffle(cards));
  const [used, setUsed] = useState<Set<string>>(() => new Set());
  const [group, setGroup] = useState(twister ? "Warm-up" : "");
  const [person, setPerson] = useState(0);
  const [spotQuestion, setSpotQuestion] = useState(1);
  const [spotTurn, setSpotTurn] = useState(0);
  const [spotClock, setSpotClock] = useState(false);
  const [round, setRound] = useState(1);
  const [repeats, setRepeats] = useState("3");
  const [result, setResult] = useState("");
  const [scoreHistory, setScoreHistory] = useState<
    { player: number; round: number }[][]
  >([]);
  const awards = scoreHistory.at(-1) ?? [];
  const card = nextCard(order, used, group);
  const [showWinners, setShowWinners] = useState(false);
  const scoredRound = awards.some((a) => a.round === round);
  const points = names.map(
    (_, p) => awards.filter((a) => a.player === p).length,
  );
  const consume = (current: SocialCard | undefined) => {
    if (current) setUsed((prev) => new Set(prev).add(current.id));
  };
  function changeGroup(value: string) {
    // Retire a displayed card even when switching banks mid-turn.
    consume(card);
    setGroup(value);
    setResult("");
  }
  function resetBank() {
    const resetIds = new Set(
      order.filter((c) => !group || c.group === group).map((c) => c.id),
    );
    setOrder(shuffle(order));
    setUsed(new Set([...used].filter((id) => !resetIds.has(id))));
    setResult("");
  }
  function rotate() {
    if (names.length) setPerson(afterTurn(person, names));
  }
  function finishCard(skip = false, passSpot = false) {
    consume(card);
    setResult("");
    setShowWinners(false);
    if (truth) setGroup("");
    if (skip) return;
    setRound(round + 1);
    if (hot && !passSpot && spotQuestion < 3) {
      setSpotQuestion(spotQuestion + 1);
      return;
    }
    if (hot) {
      setSpotQuestion(1);
      setSpotTurn(spotTurn + 1);
    }
    if (!story) rotate();
  }
  function award(player: number) {
    setScoreHistory([
      ...scoreHistory,
      [...awards.filter((a) => a.round !== round), { player, round }],
    ]);
    setShowWinners(false);
  }
  const scorePanel = judge && (
    <Scores
      names={names}
      points={points}
      canUndo={scoreHistory.length > 0}
      undo={() => setScoreHistory(scoreHistory.slice(0, -1))}
    />
  );
  if (setup && !names.length)
    return (
      <PlayerSetup
        min={game.min}
        label={judge ? "Players and judges" : "Turn order"}
        onStart={setNames}
      />
    );
  const activeName = names[person];
  const caption = hot
    ? `In the hot seat: ${activeName} · Question ${spotQuestion} of 3`
    : judge
      ? `Round ${round} · Judge: ${activeName}`
      : story
        ? `Next word: ${activeName}`
        : activeName
          ? `Your turn: ${activeName}`
          : `Round ${round}`;
  return (
    <section className="play-panel social-play">
      <p className="eyebrow">{caption}</p>
      {slug === "would-you-rather" && (
        <Selector
          label="Dilemma category"
          options={["All dilemmas", "Everyday", "Imaginary"]}
          value={group || "All dilemmas"}
          change={(s) => changeGroup(s === "All dilemmas" ? "" : s)}
        />
      )}
      {twister && (
        <div className="social-settings">
          <Selector
            label="Difficulty"
            options={["Warm-up", "Tricky"]}
            value={group}
            change={changeGroup}
          />
          <Selector
            label="Repetitions"
            options={["2", "3", "5"]}
            value={repeats}
            change={setRepeats}
          />
        </div>
      )}
      {truth && !group ? (
        <>
          <h2 className="prompt">Truth or dare?</h2>
          <p>Make your choice before drawing the card.</p>
          <div className="actions">
            {["Truth", "Dare"].map((x) => (
              <button className="primary" onClick={() => setGroup(x)} key={x}>
                {x}
              </button>
            ))}
          </div>
          {!names.length && (
            <button className="secondary" onClick={() => setSetup(true)}>
              Track player turns
            </button>
          )}
        </>
      ) : !card ? (
        <>
          <h2 className="prompt">Deck complete</h2>
          <p>
            You’ve played every {group ? group.toLowerCase() + " " : ""}card in
            this deck.
          </p>
          <div className="actions">
            <button className="primary" onClick={resetBank}>
              Reshuffle deck
            </button>
            {truth && (
              <button onClick={() => setGroup("")}>Choose again</button>
            )}
          </div>
        </>
      ) : (
        <>
          {truth && <p className="eyebrow">{group}</p>}
          {twister && <p>Say this line {repeats} times in a row.</p>}
          <CardFace slug={slug} card={card} />
          {slug === "overrated-or-underrated" && (
            <p>Overrated or underrated? Give your verdict aloud.</p>
          )}
          {timed[slug] && !result && (
            <Timer key={card.id} seconds={timed[slug]} />
          )}
          {hot && (
            <>
              <button
                aria-pressed={spotClock}
                onClick={() => setSpotClock(!spotClock)}
              >
                {spotClock ? "Hide turn timer" : "Use turn timer"}
              </button>
              {spotClock && <Timer key={spotTurn} seconds={60} />}
            </>
          )}
          {verdicts[slug] && !result && (
            <div className="actions">
              {verdicts[slug].map((v) => (
                <button
                  className="secondary"
                  key={v}
                  onClick={() => setResult(v)}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
          {result && <p role="status">Round result: {result}</p>}
          {judge && (
            <>
              <div className="actions">
                <button
                  className="secondary"
                  aria-expanded={showWinners}
                  onClick={() => setShowWinners(!showWinners)}
                >
                  {scoredRound ? "Change winner" : "Pick a winner"}
                </button>
              </div>
              {showWinners && (
                <div className="actions" aria-label="Eligible players">
                  {names.map(
                    (n, i) =>
                      i !== person && (
                        <button
                          className="chip"
                          key={i}
                          onClick={() => award(i)}
                        >
                          {n}
                        </button>
                      ),
                  )}
                </div>
              )}
              {scoredRound && (
                <p role="status">
                  Point to{" "}
                  {names[awards.find((a) => a.round === round)!.player]}
                </p>
              )}
            </>
          )}
          <div className="actions">
            {story && (
              <button className="primary" onClick={rotate}>
                Word spoken · next player
              </button>
            )}
            <button
              className={story ? "secondary" : "primary"}
              onClick={() => finishCard(false)}
            >
              {hot
                ? spotQuestion === 3
                  ? "Next player"
                  : "Next question"
                : judge
                  ? "Next judge"
                  : story
                    ? "New story"
                    : truth
                      ? "Finish turn"
                      : slug === "story-curveball"
                        ? "Next twist"
                        : "Next card"}
            </button>
            {hot && spotQuestion < 3 && (
              <button onClick={() => finishCard(false, true)}>
                Pass spotlight
              </button>
            )}
            {story ? (
              <button onClick={rotate}>Pass turn</button>
            ) : (
              <button
                disabled={judge && scoredRound}
                onClick={() => finishCard(true)}
              >
                Skip
              </button>
            )}
          </div>
        </>
      )}
      {scorePanel}
    </section>
  );
}

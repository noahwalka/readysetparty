"use client";

import { useState } from "react";
import {
  PlayerSetup,
  Timer,
  Scoreboard,
  useDeck,
} from "@/components/game-tools";
import { EndOfDeck, TurnLength } from "./Controls";
import { banks } from "./content";

export default function Improv() {
  const deck = useDeck(banks["gibberish-interpreter"]);
  const [names, setNames] = useState<string[]>([]);
  const [turn, setTurn] = useState(0);
  const [phase, setPhase] = useState<"ready" | "live" | "done">("ready");
  const [seconds, setSeconds] = useState(60);
  if (!names.length) return <PlayerSetup min={3} onStart={setNames} />;
  const next = () => {
    setPhase("ready");
    setTurn(turn + 1);
    deck.next();
  };
  return (
    <>
      {!deck.card ? (
        <EndOfDeck
          onReshuffle={() => {
            deck.reshuffle();
            setPhase("ready");
          }}
        />
      ) : (
        <section className="play-panel">
          <p className="eyebrow">
            Speaker · {names[turn % names.length]} / Interpreter ·{" "}
            {names[(turn + 1) % names.length]}
          </p>
          <h2 className="prompt">{deck.card.text}</h2>
          {phase === "ready" && (
            <>
              <p>
                One invented phrase, then one invented translation. The rest of
                the room is your audience.
              </p>
              <TurnLength seconds={seconds} onChange={setSeconds} />
              <div className="actions">
                <button className="primary" onClick={() => setPhase("live")}>
                  Start performance
                </button>
                <button onClick={deck.next}>Skip scenario</button>
              </div>
            </>
          )}
          {phase === "live" && (
            <>
              <Timer
                seconds={seconds}
                autoStart
                onExpire={() => setPhase("done")}
              />
              <button onClick={() => setPhase("done")}>End performance</button>
            </>
          )}
          {phase === "done" && (
            <>
              <p>Take a bow. The audience can award points below.</p>
              <button className="primary" onClick={next}>
                Rotate roles
              </button>
            </>
          )}
        </section>
      )}
      <Scoreboard names={names} />
    </>
  );
}

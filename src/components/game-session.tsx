"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ListChecks,
  Play,
  RotateCcw,
  Users,
  Smartphone,
  Pencil,
  Layers,
} from "lucide-react";
import type { RegisteredGame } from "@/lib/registry";
import { recordRecent } from "@/lib/local";
import { FavButton, GameArt } from "./game-card";
const packs = {
  social: dynamic(() => import("@/packs/social/Play")),
  people: dynamic(() => import("@/packs/people/Play")),
  words: dynamic(() => import("@/packs/words/Play")),
  acting: dynamic(() => import("@/packs/acting/Play")),
  private: dynamic(() => import("@/packs/private/Play")),
  quiz: dynamic(() => import("@/packs/quiz/Play")),
};
export default function GameSession({ game }: { game: RegisteredGame }) {
  const [phase, setPhase] = useState<"rules" | "play" | "finish">("rules");
  const Component = packs[game.pack];
  function start() {
    recordRecent(game.slug);
    setPhase("play");
  }
  return (
    <>
      <div className="game-heading">
        <div className="overline">
          <span />
          {game.category}
        </div>
        <h1>{game.name}</h1>
        <p>{game.description}</p>
      </div>
      {phase === "rules" ? (
        <div className="game-intro">
          <div className="intro-main">
            <div className="rules-title">
              <ListChecks size={23} />
              <h2>How to play</h2>
            </div>
            <ol className="rules">
              {game.rules.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            <button className="primary" onClick={start}>
              <Play size={17} fill="currentColor" />
              Start game
              <ArrowRight size={16} />
            </button>
          </div>
          <aside>
            <div className="intro-art">
              <GameArt game={game} />
              <FavButton game={game} />
            </div>
            <div className="facts">
              <span>
                <Users />
                Recommended <b>{game.players.join("–")} players</b>
              </span>
              <span>
                <Users />
                Minimum{" "}
                <b>
                  {game.min} player{game.min === 1 ? "" : "s"}
                </b>
              </span>
              <span>
                <Smartphone />
                Device <b>{game.pass ? "Pass and play" : "Shared screen"}</b>
              </span>
              <span>
                <Pencil />
                Equipment <b>{game.equipment}</b>
              </span>
            </div>
          </aside>
        </div>
      ) : phase === "play" ? (
        <section className="live-game" aria-label="Game in progress">
          <Component game={game} />
          <button className="finish" onClick={() => setPhase("finish")}>
            Finish game
          </button>
        </section>
      ) : (
        <div className="play-panel end-panel">
          <Layers size={32} />
          <h2>Game finished</h2>
          <div className="actions">
            <button className="primary" onClick={start}>
              <RotateCcw size={17} />
              Play again
            </button>
            <button onClick={() => setPhase("rules")}>View rules</button>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import type { Game } from "@/lib/types";
import ClueRound from "./ClueRound";
import Relay from "./Relay";
import DiagramRound from "./DiagramRound";
import Improv from "./Improv";

export default function Play({ game }: { game: Game }) {
  if (game.engine === "relay") return <Relay game={game} />;
  if (game.engine === "diagram") return <DiagramRound game={game} />;
  if (game.engine === "improv") return <Improv />;
  return <ClueRound game={game} />;
}

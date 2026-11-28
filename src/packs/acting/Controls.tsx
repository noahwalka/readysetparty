"use client";

import { Eye, Layers, ShieldCheck } from "lucide-react";
import type { ActingCard } from "./content";

export function TurnLength({
  seconds,
  onChange,
}: {
  seconds: number;
  onChange: (s: number) => void;
}) {
  return (
    <label>
      Turn length{" "}
      <select
        value={seconds}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {[30, 60, 90].map((value) => (
          <option key={value} value={value}>
            {value} seconds
          </option>
        ))}
      </select>
    </label>
  );
}

export function Concealed({
  who,
  onReveal,
  label = "Reveal",
  children,
}: {
  who: string;
  onReveal: () => void;
  label?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="play-panel">
      <span className="eyebrow">
        <ShieldCheck size={16} aria-hidden /> Private card
      </span>
      <h2 className="prompt">Pass to {who}</h2>
      {children}
      <p>
        Keep the screen private until you’re ready. Refreshing resets this game.
      </p>
      <button className="primary" onClick={onReveal}>
        <Eye size={18} aria-hidden /> {label}
      </button>
    </section>
  );
}

export function EndOfDeck({ onReshuffle }: { onReshuffle: () => void }) {
  return (
    <section className="play-panel">
      <Layers size={28} aria-hidden />
      <h2>Every card played</h2>
      <p>Reshuffle this deck for another run, or finish the game.</p>
      <button className="primary" onClick={onReshuffle}>
        Reshuffle deck
      </button>
    </section>
  );
}

export function Diagram({ card }: { card: ActingCard }) {
  return (
    <svg
      role="img"
      aria-label={card.text}
      viewBox="0 0 100 100"
      style={{
        display: "block",
        maxWidth: "100%",
        width: 235,
        height: 235,
        margin: "16px auto",
        background: "#14172a",
        borderRadius: 16,
      }}
      fill="#beafff"
      stroke="#beafff"
      strokeWidth="2"
    >
      {card.design?.map(([kind, x, y, r], i) => {
        if (kind === "circle" || kind === "ring" || kind === "dot")
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={kind === "ring" ? "none" : undefined}
            />
          );
        if (kind === "square" || kind === "box")
          return (
            <rect
              key={i}
              x={x - r}
              y={y - r}
              width={2 * r}
              height={2 * r}
              fill={kind === "box" ? "none" : undefined}
            />
          );
        if (kind === "line")
          return <line key={i} x1={x} x2={x} y1={y - r} y2={y + r} />;
        if (kind === "bar")
          return <line key={i} x1={x - r} x2={x + r} y1={y} y2={y} />;
        const points =
          kind === "diamond"
            ? [
                [x, y - r],
                [x + r, y],
                [x, y + r],
                [x - r, y],
              ]
            : [
                [x, y - r],
                [x + r, y + r],
                [x - r, y + r],
              ];
        return (
          <polygon
            key={i}
            points={points.map((p) => p.join(",")).join(" ")}
            fill="none"
          />
        );
      })}
    </svg>
  );
}

"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useConceal } from "@/components/game-tools";

// The concealed branch never mounts its children, including form inputs and button labels.
export function Handoff({
  to,
  children,
  onDone,
  done = "Hide and pass",
  disabled,
  onReveal,
  shared = false,
}: {
  to: string;
  children: ReactNode;
  onDone: () => void;
  done?: string;
  disabled?: boolean;
  shared?: boolean;
  onReveal?: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const panel = useRef<HTMLElement>(null);
  useConceal(() => setVisible(false));
  useLayoutEffect(() => {
    if (document.hidden || !document.hasFocus()) return;
    const heading = panel.current?.querySelector("h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, [visible, to]);
  return visible ? (
    <section ref={panel} className="play-panel">
      <p className="eyebrow">{shared ? "Group reveal" : to + " · Private"}</p>
      {children}
      <div className="actions">
        <button
          className="primary"
          disabled={disabled}
          onClick={() => {
            setVisible(false);
            onDone();
          }}
        >
          {done}
        </button>
        <button className="secondary" onClick={() => setVisible(false)}>
          Cover screen
        </button>
      </div>
    </section>
  ) : (
    <section ref={panel} className="play-panel">
      <p className="eyebrow">{shared ? "Group reveal" : "Private handoff"}</p>
      <h2 className="prompt">{shared ? to : "Pass to " + to}</h2>
      <p>
        {shared
          ? "Gather everyone around, then reveal together."
          : "Only the named player or players should look at the screen."}
      </p>
      <button
        className="primary"
        onClick={() => {
          setVisible(true);
          onReveal?.();
        }}
      >
        Reveal
      </button>
    </section>
  );
}

export function Fields({
  labels,
  answers,
  onChange,
}: {
  labels: readonly string[];
  answers: string[];
  onChange: (updates: string[]) => void;
}) {
  return (
    <div className="private-fields">
      {labels.map((label, n) => (
        <label key={n}>
          {label}
          <input
            value={answers[n] ?? ""}
            maxLength={180}
            autoComplete="off"
            onChange={(e) =>
              onChange(
                answers.map((text, i) => (i === n ? e.target.value : text)),
              )
            }
          />
        </label>
      ))}
    </div>
  );
}

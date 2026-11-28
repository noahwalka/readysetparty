"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Feather,
  Flame,
  Heart,
  LockKeyhole,
  MoonStar,
  Sparkles,
  X,
} from "lucide-react";
import { saveIntent } from "@/lib/after-dark-intent";
import { ratingInfo, type Rating } from "@/lib/ratings";
import type { Account } from "@/lib/account";

const icons = { G: Feather, PG: Sparkles, "PG-13": Flame, R: MoonStar };
export function RatingPicker({
  ratings,
  value,
  eligible,
  onChoose,
}: {
  ratings: readonly Rating[];
  value: Rating;
  eligible: boolean;
  onChoose: (r: Rating) => void;
}) {
  return (
    <fieldset id="content-rating" className="rating-picker">
      <legend>Choose a content rating</legend>
      <div className="rating-options">
        {ratings.map((r) => {
          const Icon = icons[r],
            selected = r === value,
            locked = r === "R" && !eligible;
          const title = ratingInfo[r].title + (r === "R" ? " (18+)" : "");
          return (
            <button
              type="button"
              key={r}
              className="rating-option"
              data-rating={r}
              aria-label={r + " — " + title}
              aria-describedby={"rating-description-" + r}
              aria-pressed={selected}
              onClick={() => onChoose(r)}
            >
              <span className="rating-symbol">
                <Icon size={21} />
              </span>
              <span className="rating-option-copy">
                <strong>
                  <b>{r}</b>
                  {title}
                </strong>
                <small id={"rating-description-" + r}>
                  {ratingInfo[r].description}
                  {locked && (
                    <span className="sr-only">
                      {" "}
                      Sign in, verify your email, and confirm you are at least
                      18 to unlock.
                    </span>
                  )}
                </small>
              </span>
              <span className="rating-state">
                {locked ? (
                  <LockKeyhole
                    size={15}
                    aria-label="Requires eligible account"
                  />
                ) : selected ? (
                  <CheckCircle2 size={16} />
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
      <p className="rating-note">
        Our own game classifications. Anyone can skip a prompt.
      </p>
    </fieldset>
  );
}
export function UnlockDialog({
  slug,
  account,
  close,
}: {
  slug: string;
  account: Account | null;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  const query = "?game=" + encodeURIComponent(slug);
  return (
    <dialog
      ref={ref}
      className="unlock-dialog"
      aria-labelledby="unlock-title"
      aria-describedby="unlock-desc"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="unlock-inner">
        <div className="unlock-top">
          <span className="unlock-emblem">
            <MoonStar size={28} />
          </span>
          <button
            className="unlock-close"
            aria-label="Close dialog"
            onClick={close}
          >
            <X size={18} />
          </button>
        </div>
        <h2 id="unlock-title">
          {account ? "Finish unlocking After Dark" : "Unlock After Dark"}
        </h2>
        <p id="unlock-desc">
          {account
            ? account.verified
              ? "Confirm you’re at least 18 in your account settings to access After Dark."
              : "Verify your email and confirm you’re at least 18 to access After Dark."
            : "The party is just getting started. Create a free account to unlock our R-rated questions, challenges, and games."}
        </p>
        {!account && (
          <ul>
            {[
              "Free access to After Dark content",
              "No credit card required",
              "Exclusive adult-oriented game decks",
              "Save your favorite games",
            ].map((s, i) => (
              <li key={s}>
                {i === 3 ? <Heart size={16} /> : <Check size={16} />} {s}
              </li>
            ))}
          </ul>
        )}
        <div className="unlock-actions">
          {account ? (
            <Link
              className="primary"
              href={"/account" + query}
              onClick={() => saveIntent(slug)}
            >
              Open account settings
            </Link>
          ) : (
            <>
              <Link
                className="primary"
                href={"/sign-up" + query}
                onClick={() => saveIntent(slug)}
              >
                Create Free Account
              </Link>
              <Link
                className="secondary"
                href={"/sign-in" + query}
                onClick={() => saveIntent(slug)}
              >
                Sign In
              </Link>
            </>
          )}
          <button type="button" className="continue-free" onClick={close}>
            Continue Without R-Rated Content
          </button>
        </div>
      </div>
    </dialog>
  );
}

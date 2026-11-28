"use client";
import { CheckCircle2, Feather, Flame, MoonStar, Sparkles } from "lucide-react";
import { ratingInfo, type Rating } from "@/lib/ratings";

const icons = { G: Feather, PG: Sparkles, "PG-13": Flame, R: MoonStar };
export function RatingPicker({
  ratings,
  value,
  onChoose,
}: {
  ratings: readonly Rating[];
  value: Rating;
  onChoose: (r: Rating) => void;
}) {
  return (
    <fieldset id="content-rating" className="rating-picker">
      <legend>Choose a content rating</legend>
      <div className="rating-options">
        {ratings.map((r) => {
          const Icon = icons[r];
          const selected = r === value;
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
                </small>
              </span>
              {selected && (
                <CheckCircle2 className="rating-state" size={16} aria-hidden="true" />
              )}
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

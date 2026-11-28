import type { Entry } from "@/lib/types";

export function SourceNote({ card }: { card: Entry }) {
  if (typeof card.source !== "string") return null;
  const title = card.source.includes("/openstax/")
    ? "OpenStax Astronomy 2e"
    : "Natural Earth";
  return (
    <details>
      <summary>Check the source</summary>
      <p>
        <a href={card.source} target="_blank" rel="noreferrer">
          {title}
        </a>{" "}
        · Reviewed {String(card.reviewed)}
      </p>
    </details>
  );
}

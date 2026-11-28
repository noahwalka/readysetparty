import type { SocialCard } from "./content";
export function CardFace({ slug, card }: { slug: string; card: SocialCard }) {
  const { text, parts } = card;
  if (slug === "would-you-rather" || slug === "this-or-that")
    return (
      <div className="social-options">
        {[text, ...parts].map((p, i) => (
          <div className="social-choice" key={p}>
            <span className="eyebrow">Option {i === 0 ? "A" : "B"}</span>
            <h2>{p}</h2>
          </div>
        ))}
      </div>
    );
  if (slug === "one-has-to-go" || slug === "rank-it")
    return (
      <>
        <h2>
          {slug === "rank-it"
            ? "Rank these from best to last"
            : "Which one has to go?"}
        </h2>
        <ul className="social-options">
          {[text, ...parts].map((p) => (
            <li className="social-choice" key={p}>
              {p}
            </li>
          ))}
        </ul>
      </>
    );
  if (slug === "take-the-deal")
    return (
      <>
        <p className="eyebrow">The offer</p>
        <h2 className="prompt">{text}</h2>
        <p className="eyebrow">The catch</p>
        <p className="social-catch">{parts[0]}</p>
        <p>Would you take the deal?</p>
      </>
    );
  if (slug === "fake-movie-trailer")
    return (
      <>
        <p className="eyebrow">{parts[0]}</p>
        <h2 className="prompt">{text}</h2>
      </>
    );
  if (slug === "forbidden-word-interview")
    return (
      <>
        <h2 className="prompt">{text}</h2>
        <h3>Forbidden words</h3>
        <p className="social-catch">{parts[0]}</p>
        <h3>Ask the guest</h3>
        <p>{parts[1]}</p>
      </>
    );
  return (
    <h2 className="prompt">
      {slug === "never-have-i-ever" ? "Never have I ever " : ""}
      {text}
      {slug === "never-have-i-ever" ? "." : ""}
    </h2>
  );
}

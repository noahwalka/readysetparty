export default function PartyWave({ edge }: { edge: "header" | "hero" }) {
  const line =
    edge === "header"
      ? "M-10 17 C132 5 220 0 357 12 S526 32 690 15 S893 0 1056 15 S1252 29 1396 13 S1640 0 1781 14 S1884 24 1930 16"
      : "M-10 12 C162 9 288 20 432 16 S684 4 853 11 S1081 20 1245 13 S1486 4 1648 12 S1833 17 1930 9";
  return (
    <svg
      className={`party-wave party-wave--${edge}`}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1920 28"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`party-wave-${edge}`}>
          <stop stopColor="#7d36e8" />
          <stop offset=".24" stopColor="#ed66ff" />
          <stop offset=".47" stopColor="#ba58ff" />
          <stop offset=".76" stopColor="#79b3ff" />
          <stop offset="1" stopColor="#6853d6" />
        </linearGradient>
      </defs>
      {edge === "header" && (
        <path d={`${line} L1930 -1 H-10 Z`} fill="#100a1a" />
      )}
      <path
        d={line}
        fill="none"
        stroke={`url(#party-wave-${edge})`}
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

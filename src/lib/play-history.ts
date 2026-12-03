export type PlayedGame = { slug: string; lastPlayedAt: string };

export type SavedLibrary = {
  favorites: string[];
  history: PlayedGame[];
};

const savedGameLimit = 80;

function isGameSlug(value: unknown): value is string {
  return typeof value === "string" && /^[a-z0-9-]{1,80}$/.test(value);
}

export function cleanGameSlugs(value: unknown): string[] {
  return Array.isArray(value)
    ? [...new Set(value.filter(isGameSlug))].slice(0, savedGameLimit)
    : [];
}

export function cleanPlayHistory(value: unknown): PlayedGame[] {
  if (!Array.isArray(value)) return [];

  const latestByGame = new Map<string, string>();
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    const { slug, lastPlayedAt } = entry as Partial<PlayedGame>;
    if (
      !isGameSlug(slug) ||
      typeof lastPlayedAt !== "string" ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(
        lastPlayedAt,
      )
    ) {
      continue;
    }
    const timestamp = Date.parse(lastPlayedAt);
    if (!Number.isFinite(timestamp)) continue;
    const iso = new Date(timestamp).toISOString();
    const previous = latestByGame.get(slug);
    if (!previous || iso > previous) latestByGame.set(slug, iso);
  }

  return [...latestByGame]
    .sort(([left, leftAt], [right, rightAt]) =>
      rightAt.localeCompare(leftAt) || left.localeCompare(right),
    )
    .slice(0, savedGameLimit)
    .map(([slug, lastPlayedAt]) => ({ slug, lastPlayedAt }));
}

export function cleanSavedLibrary(value: unknown): SavedLibrary {
  const library =
    value && typeof value === "object" ? (value as Partial<SavedLibrary>) : {};
  return {
    favorites: cleanGameSlugs(library.favorites),
    history: cleanPlayHistory(library.history),
  };
}

const localTime = new Intl.DateTimeFormat("en-US", { timeStyle: "short" });
const localDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });
const fullLocalDateTime = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full",
  timeStyle: "short",
});
const oneDay = 24 * 60 * 60 * 1000;

function localDay(date: Date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

export function formatLastPlayed(
  iso: string,
  now = new Date(),
): { label: string; full: string } {
  const played = new Date(iso);
  if (!Number.isFinite(played.getTime())) {
    const unavailable = "Last played time unavailable";
    return { label: unavailable, full: unavailable };
  }

  const full = `Last played ${fullLocalDateTime.format(played)}`;
  const since = now.getTime() - played.getTime();
  if (since >= 0 && since < 60_000) {
    return { label: "Last played just now", full };
  }

  const daysAgo = (localDay(now) - localDay(played)) / oneDay;
  const date =
    daysAgo === 0 ? "today" : daysAgo === 1 ? "yesterday" : localDate.format(played);
  return { label: `Last played ${date} at ${localTime.format(played)}`, full };
}

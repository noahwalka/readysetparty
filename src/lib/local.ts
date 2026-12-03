"use client";
import { useSyncExternalStore } from "react";
import {
  cleanGameSlugs,
  cleanPlayHistory,
  cleanSavedLibrary,
  type SavedLibrary,
} from "./play-history";
import type { PublicRating } from "./ratings";

interface GuestMerge {
  owner: string;
  id: string;
  library: SavedLibrary;
}

interface Preferences extends SavedLibrary {
  recent: string[];
  players: number;
  rating: PublicRating;
  guestMerge?: GuestMerge;
}

const empty: Preferences = {
  favorites: [],
  history: [],
  recent: [],
  players: 0,
  rating: "G",
};
const storageKey = "ready-set-party:v1";
const subscribers = new Set<() => void>();
let lastStored: string | null | undefined;
let current = empty;

function cleanGuestMerge(value: unknown): GuestMerge | undefined {
  if (!value || typeof value !== "object") return;
  const { owner, id, library } = value as Partial<GuestMerge>;
  if (
    typeof owner !== "string" ||
    owner.length === 0 ||
    owner.length > 128 ||
    typeof id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)
  ) {
    return;
  }
  return { owner, id, library: cleanSavedLibrary(library) };
}

function cleanPreferences(
  input: Partial<Record<keyof Preferences, unknown>> | null,
): Preferences {
  const players = input?.players;
  return {
    ...cleanSavedLibrary(input),
    recent: cleanGameSlugs(input?.recent).slice(0, 8),
    players:
      typeof players === "number" &&
      Number.isInteger(players) &&
      players >= 0 &&
      players <= 40
        ? players
        : 0,
    rating:
      input?.rating === "PG" || input?.rating === "PG-13" ? input.rating : "G",
    guestMerge: cleanGuestMerge(input?.guestMerge),
  };
}

function readPreferences() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored !== lastStored) {
      lastStored = stored;
      try {
        current = stored ? cleanPreferences(JSON.parse(stored)) : empty;
      } catch {
        current = empty;
      }
    }
  } catch {
    // The tab keeps its preferences when the browser blocks storage.
  }
  return current;
}

function notify() {
  subscribers.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  if (event.key === storageKey || event.key === null) notify();
}

function subscribe(listener: () => void) {
  if (!subscribers.size) window.addEventListener("storage", onStorage);
  subscribers.add(listener);
  return () => {
    subscribers.delete(listener);
    if (!subscribers.size) window.removeEventListener("storage", onStorage);
  };
}

export function usePrefs() {
  return useSyncExternalStore(subscribe, readPreferences, () => empty);
}

function store(prefs: Preferences) {
  try {
    const stored = JSON.stringify(prefs);
    localStorage.setItem(storageKey, stored);
    lastStored = stored;
    return true;
  } catch {
    return false;
  }
}

function update(change: (prefs: Preferences) => Preferences) {
  current = change(readPreferences());
  const saved = store(current);
  // Same-tab changes are still observable when the write fails.
  notify();
  return saved;
}

function updateDurably(prefs: Preferences) {
  if (!store(prefs)) return false;
  current = prefs;
  notify();
  return true;
}

export function saveGuestFavorite(slug: string, saved: boolean) {
  return update((prefs) => ({
    ...prefs,
    favorites: saved
      ? cleanGameSlugs([...prefs.favorites, slug])
      : prefs.favorites.filter((existing) => existing !== slug),
  }));
}

export function recordGuestPlay(slug: string, lastPlayedAt: string) {
  return update((prefs) => {
    const history = cleanPlayHistory([...prefs.history, { slug, lastPlayedAt }]);
    return {
      ...prefs,
      history,
      recent: cleanGameSlugs([
        ...history.map((play) => play.slug),
        ...prefs.recent,
      ]).slice(0, 8),
    };
  });
}

export function clearGuestHistory() {
  return update((prefs) => ({ ...prefs, history: [], recent: [] }));
}

type GuestMergeClaim =
  | { status: "empty" | "unavailable" | "claimed" }
  | { status: "ready"; mergeId: string; library: SavedLibrary };

export function claimGuestLibrary(owner: string): GuestMergeClaim {
  const prefs = readPreferences();
  if (prefs.guestMerge) {
    return prefs.guestMerge.owner === owner
      ? {
          status: "ready",
          mergeId: prefs.guestMerge.id,
          library: cleanSavedLibrary(prefs.guestMerge.library),
        }
      : { status: "claimed" };
  }

  const library = cleanSavedLibrary(prefs);
  if (library.favorites.length === 0 && library.history.length === 0) {
    return { status: "empty" };
  }
  if (!owner || owner.length > 128 || !globalThis.crypto?.randomUUID) {
    return { status: "unavailable" };
  }
  // Write the owner and exact import before uploading. A retry after a failed
  // response or cleanup reuses the same receipt, even after new guest activity.
  const id = crypto.randomUUID();
  if (!updateDurably({ ...prefs, guestMerge: { owner, id, library } })) {
    return { status: "unavailable" };
  }
  return { status: "ready", mergeId: id, library: cleanSavedLibrary(library) };
}

export function finishGuestMerge(owner: string, mergeId: string) {
  const prefs = readPreferences();
  const merge = prefs.guestMerge;
  if (!merge || merge.owner !== owner || merge.id !== mergeId) return false;
  const { library } = merge;
  const mergedFavorites = new Set(library.favorites);
  const mergedTimes = new Map(
    library.history.map(({ slug, lastPlayedAt }) => [slug, lastPlayedAt]),
  );
  const mergedPlays = new Set(
    prefs.history
      .filter(({ slug, lastPlayedAt }) => mergedTimes.get(slug) === lastPlayedAt)
      .map(({ slug }) => slug),
  );
  return updateDurably({
    ...prefs,
    guestMerge: undefined,
    favorites: prefs.favorites.filter((slug) => !mergedFavorites.has(slug)),
    history: prefs.history.filter(({ slug }) => !mergedPlays.has(slug)),
    recent: prefs.recent.filter((slug) => !mergedPlays.has(slug)),
  });
}

export function preferPlayers(players: number) {
  update((prefs) => ({ ...prefs, players }));
}

export function preferRating(rating: PublicRating) {
  update((prefs) => ({ ...prefs, rating }));
}

export function resetPrefs() {
  update(() => empty);
}

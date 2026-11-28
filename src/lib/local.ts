"use client";
import { useSyncExternalStore } from "react";
import type { PublicRating } from "./ratings";

interface Preferences {
  favorites: string[];
  recent: string[];
  players: number;
  rating: PublicRating;
}

const empty: Preferences = { favorites: [], recent: [], players: 0, rating: "G" };
const storageKey = "ready-set-party:v1";
const subscribers = new Set<() => void>();
let lastStored: string | null | undefined;
let current = empty;

function cleanSlugs(input: unknown) {
  return Array.isArray(input)
    ? [
        ...new Set(
          input.filter(
            (s): s is string =>
              typeof s === "string" && /^[a-z0-9-]{1,80}$/.test(s),
          ),
        ),
      ].slice(0, 80)
    : [];
}

function cleanPreferences(
  input: Partial<Record<keyof Preferences, unknown>> | null,
): Preferences {
  const players = input?.players;
  return {
    favorites: cleanSlugs(input?.favorites),
    recent: cleanSlugs(input?.recent).slice(0, 8),
    players:
      typeof players === "number" &&
      Number.isInteger(players) &&
      players >= 0 &&
      players <= 40
        ? players
        : 0,
    rating:
      input?.rating === "PG" || input?.rating === "PG-13" ? input.rating : "G",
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

function update(change: (prefs: Preferences) => Preferences) {
  current = change(readPreferences());
  try {
    const stored = JSON.stringify(current);
    localStorage.setItem(storageKey, stored);
    lastStored = stored;
  } catch {
    // Same-tab changes are still observable when the write fails.
  }
  notify();
}

export function favorite(slug: string) {
  update((prefs) => ({
    ...prefs,
    favorites: prefs.favorites.includes(slug)
      ? prefs.favorites.filter((saved) => saved !== slug)
      : [...prefs.favorites, slug],
  }));
}

export function recordRecent(slug: string) {
  update((prefs) => ({
    ...prefs,
    recent: [slug, ...prefs.recent.filter((saved) => saved !== slug)].slice(0, 8),
  }));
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

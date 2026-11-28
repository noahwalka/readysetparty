"use client";
import { useSyncExternalStore } from "react";
const key = "ready-set-party:v1";
interface Prefs {
  favorites: string[];
  recent: string[];
  players: number;
}
const empty: Prefs = { favorites: [], recent: [], players: 0 };
let cache: string | undefined;
let value: Prefs = empty;
function clean(a: unknown) {
  return Array.isArray(a)
    ? [
        ...new Set(
          a.filter(
            (i): i is string =>
              typeof i === "string" && /^[a-z0-9-]{1,80}$/.test(i),
          ),
        ),
      ].slice(0, 80)
    : [];
}
function read() {
  try {
    const raw = localStorage.getItem(key) ?? "";
    if (raw !== cache) {
      cache = raw;
      let p;
      try {
        p = JSON.parse(raw);
      } catch {
        p = {};
      }
      value = {
        favorites: clean(p?.favorites),
        recent: clean(p?.recent).slice(0, 8),
        players:
          Number.isInteger(p?.players) && p.players >= 0 && p.players <= 40
            ? p.players
            : 0,
      };
    }
  } catch {
    /* Restricted storage uses memory for this tab. */
  }
  return value;
}
function subscribe(cb: () => void) {
  window.addEventListener("party-preferences", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("party-preferences", cb);
    window.removeEventListener("storage", cb);
  };
}
export function usePrefs() {
  return useSyncExternalStore(subscribe, read, () => empty);
}
function save(p: Prefs) {
  value = p;
  try {
    const raw = JSON.stringify(p);
    localStorage.setItem(key, raw);
    cache = raw;
  } catch {}
  window.dispatchEvent(new Event("party-preferences"));
}
export function favorite(id: string) {
  const p = read();
  save({
    ...p,
    favorites: p.favorites.includes(id)
      ? p.favorites.filter((s) => s !== id)
      : [...p.favorites, id],
  });
}
export function recordRecent(id: string) {
  const p = read();
  save({ ...p, recent: [id, ...p.recent.filter((s) => s !== id)].slice(0, 8) });
}
export function preferPlayers(players: number) {
  save({ ...read(), players });
}
export function resetPrefs() {
  save({ ...empty });
}

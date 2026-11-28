"use client";
import { useSyncExternalStore } from "react";
import { accountSnapshot, refreshAccount } from "./account";

import type { PublicRating } from "./ratings";
export type SafeRating = PublicRating;
interface Prefs {
  favorites: string[];
  recent: string[];
  players: number;
  rating: SafeRating;
}
const empty: Prefs = { favorites: [], recent: [], players: 0, rating: "G" };
const key = "ready-set-party:v1";
let rawGuest: string | undefined;
let guest = empty;
type Edit = (p: Prefs) => Prefs;
type Signed = {
  owner: string;
  value: Prefs;
  pending: Edit[];
  ready: boolean;
  busy: boolean;
  error: string;
};
let signed: Signed | undefined;
const subscribers = new Set<() => void>();
const emit = () => subscribers.forEach((fn) => fn());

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
export function cleanPreferences(
  input: Partial<Record<keyof Prefs, unknown>> | null,
): Prefs {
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
function readGuest() {
  try {
    const raw = localStorage.getItem(key) ?? "";
    if (raw !== rawGuest) {
      rawGuest = raw;
      try {
        guest = cleanPreferences(JSON.parse(raw));
      } catch {
        guest = empty;
      }
    }
  } catch {
    /* When storage is unavailable, retain the tab's in-memory copy. */
  }
  return guest;
}
function storeGuest(p: Prefs) {
  guest = p;
  try {
    const raw = JSON.stringify(p);
    localStorage.setItem(key, raw);
    rawGuest = raw;
  } catch {}
  emit();
}

const syncKey = "ready-set-party:prefs-event";

async function syncBatch(s: Signed) {
  if (signed !== s) return;
  const response = await fetch("/api/account/preferences", {
    cache: "no-store",
  });
  if (!response.ok) throw new Error();
  let latest = cleanPreferences(await response.json());
  // Every edit expresses a desired result (“save X” or “remove X”), so replaying
  // it on a newer baseline is safe even if a previous response was lost.
  for (let attempt = 0; attempt < 5; attempt++) {
    if (signed !== s) return;
    const batchSize = s.pending.length;
    const merged = s.pending.reduce((p, change) => change(p), {
      ...latest,
      recent: s.value.recent,
    });
    s.value = merged;
    s.ready = true;
    emit();
    if (!batchSize) return;
    const { favorites, rating, players } = merged;
    const result = await fetch("/api/account/preferences", {
      method: "PUT",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ownerId: s.owner, favorites, rating, players,
        expected: {favorites: latest.favorites, rating: latest.rating, players: latest.players},
      }),
    });
    if (signed !== s) return;
    if (result.status === 409) {
      const conflict = await result.json();
      if (!conflict.current) throw new Error("Account changed");
      latest = cleanPreferences(conflict.current);
      continue;
    }
    if (!result.ok) throw new Error("Preference save failed");
    s.pending.splice(0, batchSize);
    try {
      localStorage.setItem(syncKey, crypto.randomUUID());
    } catch {
      /* Other tabs reload on focus. */
    }
    return;
  }
  throw new Error("Concurrent preference edits are still in progress");
}

async function updateServer(s: Signed) {
  if (s.busy || signed !== s) return;
  s.busy = true;
  try {
    do {
      // Fold our queued edits into the latest account state while serializing
      // browser-tab saves. Never copy a whole stale local snapshot over the row.
      if (navigator.locks)
        await navigator.locks.request("party-preferences", () => syncBatch(s));
      else await syncBatch(s);
    } while (signed === s && s.pending.length);
    s.error = "";
  } catch {
    if (signed === s)
      s.error = "Couldn’t sync your account preferences. Retry when connected.";
  } finally {
    s.busy = false;
    if (signed === s) emit();
  }
}
function onStorage(event: StorageEvent) {
  if (event.key === syncKey && signed) void updateServer(signed);
  else if (event.key === key || event.key === null) emit();
}
function refreshSigned() {
  if (signed) void updateServer(signed);
}
function syncIdentity() {
  const owner = accountSnapshot().account?.id;
  if (owner === signed?.owner) return;
  signed = owner
    ? { owner, value: empty, pending: [], ready: false, busy: false, error: "" }
    : undefined;
  emit();
  if (signed) void updateServer(signed);
}
function read() {
  if (!accountSnapshot().account) return readGuest();
  return signed?.owner === accountSnapshot().account?.id && signed
    ? signed.value
    : empty;
}
function subscribe(cb: () => void) {
  if (!subscribers.size) {
    window.addEventListener("party-account-identity", syncIdentity);
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refreshSigned);
    syncIdentity();
  }
  subscribers.add(cb);
  return () => {
    subscribers.delete(cb);
    if (!subscribers.size) {
      window.removeEventListener("party-account-identity", syncIdentity);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refreshSigned);
    }
  };
}
export function usePrefs() {
  return useSyncExternalStore(subscribe, read, () => empty);
}
export function usePreferenceError() {
  return useSyncExternalStore(
    subscribe,
    () => signed?.error ?? "",
    () => "",
  );
}
export function retryPreferences() {
  if (signed) void updateServer(signed);
}
function edit(change: Edit) {
  if (accountSnapshot().loading) {
    void refreshAccount().then(() => {
      if (!accountSnapshot().loading) edit(change);
    });
    return;
  }
  syncIdentity();
  if (!signed) {
    storeGuest(change(readGuest()));
    return;
  }
  signed.value = change(signed.value);
  signed.pending.push(change);
  emit();
  void updateServer(signed);
}
export function favorite(id: string) {
  const selected = !read().favorites.includes(id);
  edit((p) => ({
    ...p,
    favorites: selected
      ? [...new Set([...p.favorites, id])]
      : p.favorites.filter((s) => s !== id),
  }));
}
export function recordRecent(id: string) {
  const move = (p: Prefs) => ({
    ...p,
    recent: [id, ...p.recent.filter((s) => s !== id)].slice(0, 8),
  });
  syncIdentity();
  if (!signed) storeGuest(move(readGuest()));
  else {
    signed.value = move(signed.value);
    emit();
  }
}
export function preferPlayers(players: number) {
  edit((p) => ({ ...p, players }));
}
export function preferRating(rating: SafeRating) {
  edit((p) => ({ ...p, rating }));
}
export function resetPrefs() {
  edit(() => ({ ...empty }));
}

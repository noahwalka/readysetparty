import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import {
  claimGuestLibrary,
  clearGuestHistory,
  finishGuestMerge,
  recordGuestPlay,
  saveGuestFavorite,
} from "../src/lib/local";
import { cleanSavedLibrary, formatLastPlayed } from "../src/lib/play-history";

const storageKey = "ready-set-party:v1";

function guestStorage(t: TestContext, initial: object) {
  let value = JSON.stringify(initial);
  let blocked = false;
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => {
        assert.equal(key, storageKey);
        return value;
      },
      setItem: (key: string, next: string) => {
        assert.equal(key, storageKey);
        if (blocked) throw new DOMException("Blocked", "SecurityError");
        value = next;
      },
    },
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else Reflect.deleteProperty(globalThis, "localStorage");
  });
  return {
    read: () => JSON.parse(value),
    blockWrites: (block: boolean) => {
      blocked = block;
    },
  };
}

test("saved history normalizes UTC timestamps, deduplicates games and keeps newest first", () => {
  assert.deepEqual(
    cleanSavedLibrary({
      favorites: ["name-five", "name-five", "bad/slug"],
      recent: ["unsynced-old-play"],
      history: [
        { slug: "name-five", lastPlayedAt: "2026-12-02T02:00:00+01:00" },
        { slug: "charades", lastPlayedAt: "2026-12-02T03:00:00Z" },
        { slug: "name-five", lastPlayedAt: "2026-12-02T01:00:01Z" },
        { slug: "invalid-date", lastPlayedAt: "yesterday" },
        { slug: "no-zone", lastPlayedAt: "2026-12-02T04:00:00" },
      ],
    }),
    {
      favorites: ["name-five"],
      history: [
        { slug: "charades", lastPlayedAt: "2026-12-02T03:00:00.000Z" },
        { slug: "name-five", lastPlayedAt: "2026-12-02T01:00:01.000Z" },
      ],
    },
  );
});

test("last-played labels use the local calendar and expose a full date", () => {
  const now = new Date(2026, 11, 3, 20, 0, 0);
  const localIso = (day: number, hour: number, minute: number) =>
    new Date(2026, 11, day, hour, minute).toISOString();
  assert.equal(
    formatLastPlayed(new Date(now.getTime() - 12_000).toISOString(), now).label,
    "Last played just now",
  );
  const today = formatLastPlayed(localIso(3, 19, 42), now);
  assert.equal(today.label, "Last played today at 7:42 PM");
  assert.match(today.full, /December 3, 2026.*7:42 PM/);
  assert.equal(
    formatLastPlayed(localIso(2, 20, 15), now).label,
    "Last played yesterday at 8:15 PM",
  );
  assert.equal(
    formatLastPlayed(localIso(1, 18, 30), now).label,
    "Last played December 1, 2026 at 6:30 PM",
  );
  assert.equal(formatLastPlayed("corrupt", now).label, "Last played time unavailable");
});

test("guest history preserves legacy preferences and clearing it keeps favorites", (t) => {
  const storage = guestStorage(t, {
    favorites: ["charades"],
    recent: ["old-game"],
    players: 5,
    rating: "PG",
  });
  assert.equal(recordGuestPlay("name-five", "2026-12-02T01:00:00Z"), true);
  assert.equal(recordGuestPlay("charades", "2026-12-02T02:00:00Z"), true);
  assert.equal(recordGuestPlay("name-five", "2026-12-02T03:00:00Z"), true);
  assert.equal(recordGuestPlay("name-five", "2026-12-02T01:00:00Z"), true);
  assert.deepEqual(storage.read().history, [
    { slug: "name-five", lastPlayedAt: "2026-12-02T03:00:00.000Z" },
    { slug: "charades", lastPlayedAt: "2026-12-02T02:00:00.000Z" },
  ]);
  assert.deepEqual(storage.read().recent, ["name-five", "charades", "old-game"]);
  assert.equal(clearGuestHistory(), true);
  assert.deepEqual(storage.read(), {
    favorites: ["charades"],
    history: [],
    recent: [],
    players: 5,
    rating: "PG",
  });
});

test("a durable guest merge claim isolates retries and preserves changes made during the merge", (t) => {
  const storage = guestStorage(t, {
    favorites: ["charades"],
    recent: ["name-five", "categories", "legacy"],
    history: [
      { slug: "name-five", lastPlayedAt: "2026-12-02T03:00:00.000Z" },
      { slug: "categories", lastPlayedAt: "2026-12-02T02:00:00.000Z" },
    ],
  });
  storage.blockWrites(true);
  assert.deepEqual(claimGuestLibrary("account-a"), { status: "unavailable" });
  assert.equal(storage.read().guestMerge, undefined);
  storage.blockWrites(false);

  const claim = claimGuestLibrary("account-a");
  assert.equal(claim.status, "ready");
  assert.deepEqual(claimGuestLibrary("account-b"), { status: "claimed" });
  assert.deepEqual(claimGuestLibrary("account-a"), claim);
  if (claim.status !== "ready") throw new Error("Guest claim missing");
  assert.deepEqual(claim.library, {
    favorites: ["charades"],
    history: [
      { slug: "name-five", lastPlayedAt: "2026-12-02T03:00:00.000Z" },
      { slug: "categories", lastPlayedAt: "2026-12-02T02:00:00.000Z" },
    ],
  });

  saveGuestFavorite("word-bomb", true);
  recordGuestPlay("name-five", "2026-12-02T04:00:00Z");
  assert.deepEqual(claimGuestLibrary("account-a"), claim);
  assert.equal(finishGuestMerge("account-b", claim.mergeId), false);
  storage.blockWrites(true);
  assert.equal(finishGuestMerge("account-a", claim.mergeId), false);
  assert.equal(storage.read().guestMerge.owner, "account-a");
  assert.equal(storage.read().guestMerge.id, claim.mergeId);
  assert.deepEqual(claimGuestLibrary("account-b"), { status: "claimed" });
  assert.deepEqual(claimGuestLibrary("account-a"), claim);
  storage.blockWrites(false);

  assert.equal(finishGuestMerge("account-a", claim.mergeId), true);
  assert.equal(storage.read().guestMerge, undefined);
  assert.deepEqual(storage.read().favorites, ["word-bomb"]);
  assert.deepEqual(storage.read().history, [
    { slug: "name-five", lastPlayedAt: "2026-12-02T04:00:00.000Z" },
  ]);
  assert.deepEqual(storage.read().recent, ["name-five", "legacy"]);

  const nextClaim = claimGuestLibrary("account-a");
  if (nextClaim.status !== "ready") throw new Error("New guest claim missing");
  assert.notEqual(nextClaim.mergeId, claim.mergeId);
  assert.equal(finishGuestMerge("account-a", claim.mergeId), false);
  assert.deepEqual(claimGuestLibrary("account-a"), nextClaim);
});

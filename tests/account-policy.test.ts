import { test } from "node:test";
import assert from "node:assert/strict";
import {
  accountFromChecks,
  parsePreferences,
  safeReturn,
  validEmail,
} from "../src/lib/auth-policy";

test("only a real game and the exact optional navigation intent are accepted", () => {
  assert.equal(
    safeReturn("/games/word-imposter?intent=after-dark"),
    "/games/word-imposter?intent=after-dark",
  );
  assert.equal(safeReturn("/games/charades"), "/games/charades");
  assert.equal(safeReturn("/games/count-to-20"), "/games/count-to-20");
  assert.equal(
    safeReturn("/games/count-to-20?intent=after-dark"),
    "/games/count-to-20",
  );
  for (const bad of [
    "//other.example",
    "/games/unknown",
    "/games/charades?rating=R",
    "/games/charades#extra",
    "/games/%2e%2e",
    "/api/account/session",
    null,
  ])
    assert.equal(safeReturn(bad), "/account");
});
test("account prerequisites come from fresh, matching Auth and database results", () => {
  const auth = {
    id: "one",
    email: "one@example.test",
    email_confirmed_at: "2026-05-01T00:00:00Z",
  };
  const row = { id: "one", email: auth.email, verified: true, adult: true };
  assert.equal(accountFromChecks(auth, row)?.adult, true);
  assert.equal(
    accountFromChecks({ ...auth, email_confirmed_at: undefined }, row)?.adult,
    false,
  );
  assert.equal(
    accountFromChecks(auth, { ...row, verified: false })?.adult,
    false,
  );
  assert.equal(accountFromChecks(auth, { ...row, id: "two" }), null);
  assert.equal(accountFromChecks(auth, { ...row, adult: "yes" }), null);
  assert.equal(accountFromChecks(auth, null), null);
});
test("preferences allow only known games and public ratings", () => {
  const valid = { rating: "PG-13", favorites: ["charades"], players: 5 };
  assert.deepEqual(parsePreferences(valid), valid);
  for (const bad of [
    { rating: "R" },
    { players: -2 },
    { favorites: ["bogus"] },
    { players: 0.3 },
    { favorites: ["charades", "charades"] },
  ])
    assert.equal(parsePreferences({ ...valid, ...bad }), null);
  assert.ok(validEmail("host@example.test"));
  assert.ok(!validEmail("bad address"));
});

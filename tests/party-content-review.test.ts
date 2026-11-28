import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { games } from "../src/lib/registry";

const skill = ".agents/skills/party-game-content";
const pilot = join(skill, "references/pilot.json");
const check = (file: string) =>
  spawnSync(
    process.execPath,
    ["--import", "tsx", join(skill, "scripts/check-batch.ts"), file],
    { encoding: "utf8" },
  );

test("each registered game has exactly one numbered mechanic and rejection guide", () => {
  const titles = ["01-22", "23-46", "47-58", "59-80"];
  const rows = titles.flatMap((range) => {
    const file = readFileSync(
      join(skill, "references", "games-" + range + ".md"),
      "utf8",
    );
    return [
      ...file.matchAll(
        /^\| (\d+) \| ([^|]+) \| `([\w-]+)` \| ([^|]+) \| ([^|]+) \|$/gm,
      ),
    ].map(([, num, name, slug, brief, reject]) => {
      assert.ok(brief.trim().length && reject.trim().length);
      return [Number(num), name, slug];
    });
  });
  assert.deepEqual(
    rows,
    games.map((game) => [game.number, game.name, game.slug]),
  );
});

test("the independently reviewed public pilot clears the editorial checker", () => {
  const result = check(pilot);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Commission 1 — 1\/2 selected/);
  assert.match(result.stdout, /Commission 2 — 2\/2 selected/);
});

test("selection enforces both score floors, independent vetoes, mechanic fields and matched content", () => {
  const dir = mkdtempSync(join(tmpdir(), "party-editorial-test-"));
  const packet = JSON.parse(readFileSync(pilot, "utf8"));
  const [choice, creative] = packet.commissions;
  const base = choice.candidates.find(
    (r: { decision: string }) => r.decision === "select",
  );
  choice.slots = 9;
  const bad = [
    { ...base, scores: [6, 10, 10, 10, 10, 10] },
    { ...base, scores: [7, 8, 8, 8, 8, 8] },
    { ...base, decision: "reserve", safe: false },
    { ...base, assigned: "PG" },
    { ...base, qcDecision: "rewrite" },
    { ...base, card: { ...base.card, parts: [] } },
    {
      ...base,
      card: { ...base.card, text: base.card.parts[0], parts: [base.card.text] },
    },
  ];
  choice.candidates.push(
    ...bad.map((r, i) => ({
      ...r,
      card: { ...r.card, id: "review-fixture-" + i },
    })),
  );
  creative.slots = creative.candidates.length;
  const file = join(dir, "batch.json");
  writeFileSync(file, JSON.stringify(packet));
  const result = check(file);
  assert.equal(result.status, 1);
  assert.equal(
    result.stderr.match(/score below the selection floor/g)?.length,
    2,
  );
  assert.equal(result.stderr.match(/safety or audience veto/g)?.length, 2);
  assert.match(result.stderr, /independent QC did not clear/);
  assert.match(result.stderr, /fails the production field checks/);
  assert.match(result.stderr, /duplicates a live or kept card/);
  assert.match(result.stderr, /draft more candidates than slots/);
  assert.ok(
    !result.stdout.includes(base.card.text) &&
      !result.stderr.includes(base.card.text),
  );
});

test("existing IDs, inaccessible difficulty groups and fully procedural games cannot be commissioned as new playable cards", () => {
  const dir = mkdtempSync(join(tmpdir(), "party-editorial-ids-"));
  const {
    commissions: [choice],
  } = JSON.parse(readFileSync(pilot, "utf8"));
  const base = choice.candidates[2];
  const single = (gameId: string, tier: string | null, rows: unknown[]) => ({
    gameId,
    tier,
    mode: "write",
    slots: 1,
    candidates: rows,
  });
  const asCard = (id: string, fields: Record<string, unknown> = {}) => ({
    ...base,
    card: { ...base.card, id, ...fields },
  });
  const commissions = [
    single("would-you-rather", "G", [
      { ...asCard("renamed-existing"), existingId: "would-you-rather-4" },
      asCard("name-five-1"),
    ]),
    single("tongue-twister-showdown", null, [
      asCard("new-twister", { group: "Unreachable" }),
    ]),
    single("count-to-20", null, [asCard("counter-draft")]),
  ];
  const file = join(dir, "fixture.json");
  writeFileSync(file, JSON.stringify({ commissions }));
  const result = check(file);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /revision must retain the original ID/);
  assert.match(result.stderr, /card ID already in use/);
  assert.match(result.stderr, /fails the production field checks/);
  assert.match(result.stderr, /procedural game has no prompt bank/);
});

test("the editorial checker compares drafts against the published After Dark deck", () => {
  const dir = mkdtempSync(join(tmpdir(), "party-editorial-after-dark-"));
  const packet = JSON.parse(readFileSync(pilot, "utf8"));
  const commission = packet.commissions[0];
  const catalog = JSON.parse(readFileSync("src/server/decks/after-dark.json", "utf8"));
  const liveCard = catalog.decks[commission.gameId][0];
  const review = commission.candidates.find((row: { decision: string }) => row.decision === "select");
  const file = join(dir, "draft.json");
  writeFileSync(file, JSON.stringify({
    commissions: [{
      ...commission,
      mode: "write",
      tier: "R",
      slots: 1,
      candidates: [{
        ...review,
        assigned: "R",
        raunchiness: "fail",
        scores: [10, 10, 10, 10, 10, 10],
        card: { ...liveCard, id: "editorial-after-dark-duplicate" },
      }, {
        ...review,
        decision: "reject",
        card: { ...liveCard, id: "editorial-after-dark-reserve" },
      }],
    }],
  }));
  const result = check(file);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /duplicates a live or kept card/);
  assert.match(result.stderr, /R intensity veto/);
  assert.match(result.stderr, /record the independent R raunchiness verdict/);
  assert.ok(!result.stderr.includes(liveCard.text));
});

test("the review-only calibration has its commissioned selections, evidence and separate R gates", () => {
  const path = join(skill, "references/calibration/pilot.json");
  const result = check(path);
  assert.equal(result.status, 0, result.stderr);

  const { commissions } = JSON.parse(readFileSync(path, "utf8"));
  const handout = readFileSync(join(skill, "references/calibration/cards.md"), "utf8");
  const gamesInPilot = ["would-you-rather", "most-likely-to", "bad-answers-only"];
  const quotas = { G: 4, PG: 4, "PG-13": 4, R: 8 } as const;
  const expected = new Set(gamesInPilot.flatMap((g) =>
    Object.keys(quotas).map((tier) => g + "/" + tier),
  ));
  for (const commission of commissions) {
    const { gameId, tier, slots, candidates } = commission;
    assert.ok(expected.delete(gameId + "/" + tier), "unexpected or repeated commission");
    assert.equal(slots, quotas[tier as keyof typeof quotas]);
    const selected = candidates.filter((row: { decision: string }) => row.decision === "select");
    assert.equal(selected.length, slots);
    for (const candidate of candidates) {
      assert.equal(candidate.humanPlaytest, "untested");
      assert.equal(handout.includes("(`" + candidate.card.id + "`)"), candidate.decision === "select");
      if (candidate.decision === "select") {
        const prompt = [candidate.card.text, ...(candidate.card.parts ?? [])].join(" **or** ");
        assert.ok(handout.includes(prompt), candidate.card.id + " differs in the handout");
      }
      for (const field of ["clarity", "humor", "purpose", "rehearsal", "novelty", "ratingReason", "reason"]) {
        assert.ok(candidate[field]?.trim().length, candidate.card.id + " lacks " + field);
      }
    }
    for (const row of selected) {
      assert.equal(row.safe, true);
      assert.equal(row.assigned, tier);
      if (tier === "R") assert.equal(row.raunchiness, "pass");
    }
  }
  assert.equal(expected.size, 0, "missing game or tier");
});

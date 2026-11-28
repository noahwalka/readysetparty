import test from "node:test";
import assert from "node:assert/strict";
import { auditContent, inspectCard } from "../scripts/content-audit";

test("registry and content map to all 80 games in the saved brief", () => {
  const report = auditContent();
  assert.deepEqual(report.issues, []);
  assert.equal(report.games, 80);
  assert.equal(report.proceduralGames, 2);
  assert.equal(report.inventory.filter((g) => g.entries > 0).length, 78);
});

test("audit detects invalid structured cards and quantities lacking verification", () => {
  const card = { id: "bad", text: "Where is it?" };
  assert.ok(inspectCard("party-trivia", card).includes("missing answer"));
  assert.ok(
    inspectCard("alibi", { ...card, questions: ["Where?", "Where?", "Who?"] })
      .length > 0,
  );
  assert.ok(
    inspectCard("higher-or-lower", {
      ...card,
      left: "x",
      a: 1,
      b: 2,
      unit: "units",
      explanation: "Arithmetic",
    }).length > 0,
  );
  assert.ok(
    inspectCard("forbidden-word-interview", {
      ...card,
      parts: ["red, blue", "What else?"],
    }).length > 0,
  );
  assert.ok(
    inspectCard("back-to-back-drawing", {
      ...card,
      design: [["weird", 20, 20, 4]],
    }).length > 0,
  );
});

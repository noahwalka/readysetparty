import { writeFileSync } from "node:fs";
import { auditContent } from "./content-audit";
import { auditRatings } from "./ratings-audit";
import { inventoryMarkdown } from "./ratings-inventory";

const report = auditContent();
const tiers = auditRatings();
const issues = [...report.issues, ...tiers.issues];
if (process.argv.includes("--write-inventory") && !issues.length)
  writeFileSync("docs/ratings-inventory.md", inventoryMarkdown(tiers));
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ ...report, issues, ratings: tiers }, null, 2));
} else {
  for (const row of tiers.inventory) {
    const counts = row.rated
      ? Object.entries(row.counts)
          .map(([r, n]) => r + " " + n)
          .join(", ")
      : "original experience";
    console.log(
      `${String(row.number).padStart(2, "0")}  ${row.name} — ${row.originals} pack entries; ${counts}.`,
    );
  }
  console.log(
    `${report.games} games; ${report.entries} pack entries; ${tiers.ratedGames} rated games; ${tiers.playableEntries} playable entries; ${issues.length} issues.`,
  );
  console.log(
    tiers.protectedVerified
      ? "Protected decks decrypted for structure, duplicate and editorial disposition checks."
      : "Protected key unavailable: reporting sealed manifest counts; private content checks not run.",
  );
  for (const issue of issues) console.error(issue);
}
if (issues.length) process.exitCode = 1;

import { variantRules } from "../src/content/ratings/variants";
import { ratings } from "../src/lib/ratings";
import type { auditRatings } from "./ratings-audit";

// Editorial review for each mechanic in product-spec.md; actual availability
// and counts below are always taken from the implemented registry and decks.
const rationale = [
  "Dilemmas can range from imaginary adventures to personal tradeoffs.",
  "Life-experience prompts change how much a player is invited to disclose.",
  "Both the question and action banks need their own graduated tone.",
  "Quick preference pairs can be playful, romantic or candid without slowing the turn.",
  "A spotlight interview can move from tastes to more personal reflection.",
  "The opinions people defend can shift naturally with audience maturity.",
  "Players can judge everyday favorites, dating habits or adult social conventions.",
  "Each group ranks a comparable set of choices, from everyday favorites to personal priorities.",
  "The reward and the catch can explore family-friendly fantasy or more candid adult tradeoffs.",
  "The four choices can shift from familiar comforts to social habits and relationship dilemmas.",
  "The absurd positions cover subjects appropriate to the selected audience.",
  "Fictional dilemmas can change from playful problems to complicated social situations.",
  "Group pointing prompts can change tone while keeping judgments lighthearted.",
  "Explicit selection lets groups choose the level of personal knowledge to test.",
  "The ballot can ask about food, social habits or romance while retaining majority scoring.",
  "Two-sided dilemmas of different maturity levels still support minority scoring.",
  "Pairs seek a matching answer within categories that range from family topics to adult social life.",
  "Groups can predict a hidden ranking of everyday favorites or more personal priorities.",
  "Positive award categories shift the subject and humor while keeping nominations friendly.",
  "The fictional job and its crew roles set the level of social and relationship humor.",
  "The prompts set how personal players may get when finding shared experiences.",
  "Groups predict how many people share an experience selected for their audience.",
  "The five-answer sprint can draw from different experiences and social topics.",
  "Category labels can change the subject matter while the elimination rules stay fixed.",
  "The initial-letter/category constraint supplies the challenge.",
  "The alphabet progression uses accessible, broad categories.",
  "A word's final letter determines the next turn.",
  "Common seed words let players concentrate on sound and rhyme.",
  "Players choose the tone themselves as the association chain develops.",
  "Answer pairs test opposite meanings and need stable acceptable answers.",
  "Graduated interview questions set the subject while the respondent avoids yes and no.",
  "The player can discuss age-appropriate topics while avoiding the forbidden letter.",
  "A timed speech may address a family-friendly opinion or a candid adult topic.",
  "The group can select the maturity of a category used during the timed pass.",
  "Actors can select everyday actions, social mishaps or adult comedy.",
  "A group performance can depict everyday teamwork, social mishaps or adult comedy.",
  "A clue-giver's target vocabulary can shift with the intended audience.",
  "Each rating pairs an audience-appropriate target with three specific forbidden clues.",
  "The holder guesses a target suited to the audience using the group's spoken clues.",
  "Target topics change by audience while each clue remains a single word.",
  "Recognizable nonverbal sounds make the prompts playable.",
  "Song recognition depends on shared familiarity and a usable title.",
  "A persona may come from family life, a social gathering or an adult situation.",
  "Each rating pairs an emotion with a short line written for the intended audience.",
  "A silly or mature fictional mishap gives the interpreter a reason to improvise.",
  "Silent handoffs can carry an everyday action or a more socially awkward scene.",
  "Wrong answers can draw on different levels of social and adult humor.",
  "Sentence starters directly set the tone for each spoken completion.",
  "The customer, product or problem changes the audience for a player's sales pitch.",
  "The fictional mishap determines how candid or absurd an invented excuse can be.",
  "Premises range from family adventures to adult comedy while leaving the trailer to the players.",
  "Players explain invented or familiar subjects appropriate to the chosen audience.",
  "The opening premise gives the collaborative story its initial tone.",
  "A new event can steer the evolving story toward family adventure or adult comedy.",
  "The scene premise sets the audience for an improvised question-only exchange.",
  "Each rating keeps the interview topic, forbidden words and follow-up questions coherent.",
  "Phonetic difficulty and repeat count determine the challenge.",
  "The reader can pick the tone of the line that must be delivered straight-faced.",
  "Private inspiration cues match the room's comfort level while players write their own statements.",
  "A rated cue helps each storyteller choose a subject and decide how much to share.",
  "Shared secret vocabulary can range from familiar objects to adult social situations.",
  "Each rating supplies related word pairs that preserve uncertainty about the hidden role.",
  "The bank provides verifiable patterns and valid accepted/rejected examples.",
  "Harmless missions can invite different styles of silliness and adult humor.",
  "Anonymous written responses take their tone from the opening question.",
  "A rated fictional incident and its matched questions let players compare alibis.",
  "Sourced geography and astronomy questions have fixed factual answers.",
  "Verified statements and explanations must keep their truth values.",
  "Quantities, units and calculations determine numeric accuracy.",
  "Comparable quantities and their measured ordering determine the result.",
  "Each emoji sequence points to a recognizable answer with accepted alternatives.",
  "The original wordplay and solutions supply the puzzle.",
  "Distinct familiar words test short-term recall. Difficulty comes from memorization.",
  "The round tests whether one removed word can be identified.",
  "A concealed target can be a family object, social situation or mature concept and still support binary questions.",
  "A repeatable sentence can carry a family joke or adult humor through the whisper chain.",
  "Drawing prompts can shift from concrete objects to adult social scenarios.",
  "Precisely defined geometric designs let partners compare the drawing.",
  "Timing and spontaneous turn-taking drive this fully procedural game.",
  "Players build and recite the list themselves using only a starter category.",
];
export function inventoryMarkdown(report: ReturnType<typeof auditRatings>) {
  const lines = [
    "# Rating inventory",
    "",
    "All 80 games were reviewed individually. Counts represent cards as served by each game after editorial decisions. An em dash means the game uses its original experience. A zero-original game is procedural or player-authored.",
    "",
    `**${report.ratedGames} games with rating selection and ${80 - report.ratedGames} original experiences.** The playable banks contain ${report.playableEntries.toLocaleString("en-US")} entries. Before rating selection and per-tier edits, the pack banks contain ${report.originalEntries.toLocaleString("en-US")} entries. The rated decks contain ${ratings.map((r) => r + " " + report.tierTotals[r]).join(", ")}.`,
    "",
    `The mapped total counts a prompt once per playable game. Across all games, there are **${report.uniqueSourceIds ?? "unverified"} distinct source IDs** and **${report.uniqueStructuredCards ?? "unverified"} distinct normalized card structures**. A compatible game may reuse a source with a new card ID. Distinct underlying source IDs by tier are ${ratings.map((r) => r + " " + (report.perRatingSourceIds[r] ?? "unverified")).join(", ")}. Separate vocabulary banks that happen to contain identical words have distinct source IDs but the same normalized structure.`,
    "",
    `**${report.gamesMeetingTargets} of ${report.ratedGames} rated games** meet the target in all four decks. **${report.tiersMeetingTargets} of ${report.ratedGames * 4} offered tiers** meet their target individually.`,
    "",
    "Targets are 100 distinct entries per offered rating, or 100 truths **and** 100 dares in each Truth or Dare rating. The last column identifies every shortfall. The validator compares functional content across tiers, checks the disposition of original entries, and counts Truth and Dare separately. A clean checkout without the deployment key can validate public banks and encrypted-manifest counts. Full protected-content validation requires the matching key.",
    "",
    "| # | Game | Decision and review | Pack bank | G | PG | PG-13 | R | Below target (actual/target) |",
    "| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |",
  ];
  for (const row of report.inventory) {
    const related = variantRules[row.slug]?.source;
    const source = related
      ? report.inventory.find((g) => g.slug === related)?.name
      : undefined;
    lines.push(
      `| ${row.number} | ${row.name} | **${row.rated ? "Four ratings" : "Original"}.** ${rationale[row.number - 1]}${source ? " Includes compatible material from " + source + " at the same rating." : ""} | ${row.originals} | ${ratings.map((r) => (row.rated ? row.counts[r] : "—")).join(" | ")} | ${row.shortfalls.join(", ") || "—"} |`,
    );
  }
  const truth = report.inventory.find((row) => row.slug === "truth-or-dare");
  if (truth) {
    lines.push(
      "",
      "## Truth or Dare partitions",
      "",
      "| Rating | Truths | Dares |",
      "| --- | ---: | ---: |",
      ...ratings.map(
        (r) =>
          `| ${r} | ${truth.partitions[r].Truth ?? 0} | ${truth.partitions[r].Dare ?? 0} |`,
      ),
    );
  }
  lines.push(
    "",
    "Regenerate with `npm run validate -- --write-inventory`. Use `npm run validate -- --json` for machine-readable counts and validation status.",
    "",
  );
  return lines.join("\n");
}

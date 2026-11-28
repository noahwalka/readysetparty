import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { decodedForInspection } from "./decode-public-text";
import { join, relative } from "node:path";
import { readAfterDarkDecks } from "./ratings-audit";

const decks = readAfterDarkDecks();
const all = Object.values(decks).flat();
if (!existsSync(".next/BUILD_ID")) throw new Error("Run npm run build first.");
const routeManifest = JSON.parse(
  readFileSync(".next/server/app-paths-manifest.json", "utf8"),
) as Record<string, string>;
if (!Object.hasOwn(routeManifest, "/api/decks/[slug]/route"))
  throw new Error(
    "The production build predates the deck API. Rebuild before running this check.",
  );
// Drafts and legacy owner settings can remain local after upgrading a checkout.
if (existsSync(".git")) {
  const privateFiles = execFileSync(
    "git",
    ["ls-files", "-z", "--", "private-decks", ".party-secrets", ".env*"],
    { encoding: "utf8" },
  ).split("\0").filter((p) => p && p !== ".env.example");
  if (privateFiles.length)
    throw Error("A local editorial or environment file is tracked by Git.");
}
function* files(path: string): Generator<string> {
  if (!existsSync(path)) return;
  for (const f of readdirSync(path, { withFileTypes: true })) {
    const name = join(path, f.name);
    if (f.isDirectory()) yield* files(name);
    else if (f.isFile()) yield name;
  }
}
// Detect whole tokens for short prompt heads so an isolated word does not match the
// middle of an unrelated heading. Long sequences and all IDs need no delimiters.
const needles = new Set<string>();
for (const card of all) {
  needles.add(card.id);
  const hasSharedBallotHeading =
    Array.isArray(card.options) &&
    [
      "Which would you choose?",
      "How would you put these three in order?",
    ].includes(card.text);
  for (const [field, value] of Object.entries(card)) {
    // Ballot/ranking adapters use the identical neutral interface sentence for every
    // audience. The option tuple identifies the card.
    if (field === "text" && hasSharedBallotHeading) continue;
    if (
      [
        "id",
        "sourceId",
        "group",
        "rating",
        "gameId",
        "category",
        "source",
        "reviewed",
      ].includes(field)
    )
      continue;
    if (Array.isArray(value)) {
      if (
        !value.length ||
        !value.some((item) => typeof item === "string" && item.trim())
      )
        continue;
      needles.add(JSON.stringify(value));
      for (const item of value)
        if (typeof item === "string" && item.length >= 35) needles.add(item);
    } else if (typeof value === "string") {
      if (value.length >= 35) needles.add(value);
      else if (field === "text")
        for (const q of ['"', "'", "`"]) needles.add(q + value + q);
    }
  }
}
const signatures = [...needles];
const matchers: RegExp[] = [];
// Group escaped literals so scanning a large JS chunk does not require one
// traversal of that chunk per After Dark card.
for (let i = 0; i < signatures.length; i += 128) {
  const alternatives = signatures
    .slice(i, i + 128)
    .map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  matchers.push(new RegExp(alternatives.join("|"), "u"));
}
// Next publishes static chunks directly. Server route code is executable only
// on the server, but prerendered pages and RSC payloads are delivered to browsers.
const browserFiles = [
  ...files(".next/static"),
  ...files("public"),
  ...[...files(".next/server/app")].filter((p) =>
    /\.(?:html|rsc|body|txt)$/i.test(p),
  ),
  ...[...files(".next/server/pages")].filter((p) =>
    /\.html$|(?<!\.nft)\.json$/i.test(p),
  ),
];
if (!browserFiles.length) throw Error("No public build outputs found.");
const errors: string[] = [];
for (const file of browserFiles) {
  const raw = readFileSync(file, "utf8");
  const decoded = decodedForInspection(raw);
  if (matchers.some((pattern) => pattern.test(raw) || pattern.test(decoded)))
    errors.push(relative(process.cwd(), file));
}
if (errors.length)
  throw Error(
    "After Dark card fingerprint found in " +
      errors.length +
      " browser-served file(s): " +
      errors.slice(0, 12).join(", "),
  );
console.log(
  `Checked ${all.length} After Dark cards against ${browserFiles.length} browser assets and prerendered responses. No After Dark card fingerprints found.`,
);

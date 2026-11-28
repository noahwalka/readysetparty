import { readdirSync, readFileSync, existsSync } from "node:fs";
import { decodedForInspection } from "./decode-public-text";
import { join, relative } from "node:path";
import { execFileSync } from "node:child_process";
import { assertProtectedSources, localContentKey } from "./ratings-audit";

const decks = assertProtectedSources();
const all = Object.values(decks).flat();
if (!existsSync(".next/BUILD_ID")) throw new Error("Run npm run build first.");
const routeManifest = JSON.parse(
  readFileSync(".next/server/app-paths-manifest.json", "utf8"),
) as Record<string, string>;
if (!Object.hasOwn(routeManifest, "/api/decks/[slug]/route"))
  throw new Error(
    "The production build predates the deck API. Rebuild before running this check.",
  );
function* files(path: string): Generator<string> {
  if (!existsSync(path)) return;
  for (const f of readdirSync(path, { withFileTypes: true })) {
    const name = join(path, f.name);
    if (f.isDirectory()) yield* files(name);
    else if (
      f.isFile() &&
      /\.(js|mjs|cjs|map|css|html|json|xml|txt|rsc|body|svg)$/i.test(name)
    )
      yield name;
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
    // audience. Their options are the protected material; inspect the option tuple.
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
const key = localContentKey();
if (key) needles.add(key.toString("base64"));
const signatures = [...needles];
const matchers: RegExp[] = [];
// Group escaped literals so scanning a large JS chunk does not require one
// traversal of that chunk per protected card.
for (let i = 0; i < signatures.length; i += 128) {
  const alternatives = signatures
    .slice(i, i + 128)
    .map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  matchers.push(new RegExp(alternatives.join("|"), "u"));
}
const tracked = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
  { encoding: "utf8" },
)
  .split("\0")
  .filter(Boolean);
if (
  tracked.some(
    (p) =>
      p.startsWith("private-decks/") ||
      p.startsWith(".party-secrets/") ||
      (p !== ".env.example" && /^\.env(?:$|\.)/.test(p)),
  )
)
  throw new Error(
    "Owner-only source, key or environment file would be included in Git.",
  );
const source = tracked.filter(
  (p) =>
    /\.(md|tsx?|js|jsx|json|mjs|cjs|sql|css|svg|html|txt|xml)$/.test(p) &&
    existsSync(p),
);
const build = [
  ...files(".next/static"),
  ...files(".next/server/app"),
  ...files(".next/server/chunks"),
  ...files("public"),
];
if (!build.length) throw new Error("Empty build artifact list.");
const errors: string[] = [];
let checked = 0;
for (const file of new Set([...source, ...build])) {
  // Server route bundles include the public originals too; scan those as an extra defense.
  const raw = readFileSync(file, "utf8");
  const decoded = decodedForInspection(raw);
  checked++;
  if (matchers.some((pattern) => pattern.test(raw) || pattern.test(decoded)))
    errors.push(relative(process.cwd(), file));
}
if (!checked) throw new Error("No public build outputs found.");
if (errors.length)
  throw new Error(
    "Protected card fingerprint found in " +
      errors.length +
      " output file(s): " +
      errors.slice(0, 12).join(", ") +
      ". No protected values printed.",
  );
console.log(
  `Checked ${all.length} protected cards against ${checked} text files from Git-visible sources and production artifacts. No protected card IDs, prompt fingerprints or matching content key found.`,
);

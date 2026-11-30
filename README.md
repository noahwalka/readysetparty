# Ready, Set, Party Games

Gather around one phone, tablet or laptop and choose from **80 in-person games**. The homepage offers **Find a Game** and **Surprise Us**. The library filters by name, category and recommended group size. Every game has a shareable rules page, and anyone can save favorites on their device.

**59 games** offer four free audience decks. Choose **G · Everyone**, **PG · Playful**, **PG-13 · Spicy** or **R · After Dark (18+)** on the rules screen, then start the game. R is a deliberate choice for that game. The other **21 games** start with their original experience. All four ratings are available without an account, database or credentials. [Game-by-game inventory](docs/ratings-inventory.md)

The production deck overhaul covers all 17,709 playable entries. The review report lists final counts for every game and rating, editorial examples, expansion gaps and release checks. [Production deck report](docs/deck-overhaul-handoff.md)

## Run locally

Use Node.js 22.12 or newer and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Try `/games` for the library, `/games/charades` for a game, `/favorites` for your saved games or `/after-dark` to browse games with adult decks. In Codespaces, open the forwarded port 3000 in the **Ports** tab.

## Checks

```sh
npm run validate
npm run typecheck
npm run lint
npm test
npm run build
npm run validate:public
```

The catalog validator checks all four ratings and the original games. Use `npm run validate -- --json` for machine-readable results or `npm run validate -- --write-inventory` to regenerate the inventory. The build check uses the production output created by `npm run build`.

The Playwright suite runs against a production server. Install its Chromium browser once, build the site, then run the suite.

```sh
npx playwright install chromium
npm run build
npm run test:e2e
```

For the managed cloud machine, `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` uses system Chromium. Set `PLAYWRIGHT_BASE_URL` to test an existing server on a different port. [Build history and verification](docs/build-progress.md)

## Game and deck architecture

- The Next.js App Router renders the homepage, library, categories, favorites and game rules. The public registry combines six packs under `src/packs/`. It records stable slugs, rules, equipment, recommended ranges, required player minimums, available ratings and engine settings.
- Starting a game fetches the selected deck from `GET /api/decks/[slug]?rating=…`. The response identifies the game and rating and includes each card’s playable fields. R uses the same public runtime API. The client requests it only after the player chooses R and starts play. [Deck delivery](docs/deck-delivery.md)
- Pack engines handle face-to-face voting, timed turns, private handoffs, quizzes and memory play. Deadline-based timers account for time spent in the background. Local artwork, fonts and icons ship with the application.
- The catalog contains **17,709 playable game/card mappings**, including 4,304 After Dark entries. The six underlying pack banks contain 1,811 entries before ratings and game-specific revisions. A prompt adapted for two games counts in each game where it plays. Truth or Dare has separate Truth and Dare banks. Count to 20 is procedural. [Editorial history](docs/content-overhaul.md) · [Current counts and shortfalls](docs/ratings-inventory.md)

## Add a game or revise content

1. Follow the repository’s party-game content skill for writing, classification and review. Use stable IDs, complete fields for the mechanic, original wording and source details for factual reveals. [Content skill](.agents/skills/party-game-content/SKILL.md)
2. Register the game or update its pack. Add or revise tier content through the catalog and edition files. Update the tracked After Dark deck when changing R. Check every derived game that uses the same source. [Delivery and content files](docs/deck-delivery.md)
3. Implement the mechanic in the pack’s `Play.tsx` or relevant component. Include appropriate skip, replay, exhaustion and handoff behavior. Extend validation for any new fields. Update the advertised count, inventory and route coverage when adding games beyond the specified 80.
4. Run the catalog checks and exercise the player-facing entry point. The editorial review command accepts a candidate packet, for example `npm run content:review -- .agents/skills/party-game-content/references/pilot.json`.

## Device data and shared-device play

Favorites, up to eight recently started games, the preferred group size and the last G, PG or PG-13 selection use the browser’s `ready-set-party:v1` storage key. R is excluded from the saved rating preference. **Reset saved data** in the library or favorites clears these settings after confirmation. If the browser blocks storage, settings can still work in the current tab.

Player names, votes, private answers, roles, shuffled assignments and scores live in the active round. Leaving or refreshing the game discards them. Handoffs conceal information until the intended player reveals it. Someone inspecting the running browser can see local memory. A shared link opens the rules, and each group makes its own deck choice. [Product specification](docs/product-spec.md)

## Production hosting

Use a Node.js host that can serve Next.js pages, assets and runtime API routes. The only documented optional environment setting is `SITE_URL`, the public origin used for sitemap links. When unset, the sitemap takes its origin from the incoming request.

```sh
npm ci
npm run build
npm run start -- -H 0.0.0.0 -p "${PORT:-3000}"
```

Keep the built output, production dependencies and public assets available to the server. Forward `/api/decks/*` requests to the same deployment and honor its cache headers. Verify a direct game link, favorites after refresh, a private handoff, and a deliberately selected After Dark round. [Next.js deployment guide](https://nextjs.org/docs/app/getting-started/deploying)

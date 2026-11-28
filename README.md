# Ready, Set, Party Games

Gather around one phone, tablet, or laptop and choose from 80 in-person games. The game library lets you search, filter by category and recommended group size, save favorites, or choose a random game from the current results. Each game has a shareable rules page. Players perform, speak, judge and vote in the room.

## Run locally

Use Node.js **22.12 or newer** and npm. The project uses Next.js 16 with the App Router, React 19, TypeScript and Tailwind CSS 4. Install from the included lockfile. No environment variables or service credentials are required for local play.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Try `/games` for the library, `/categories/acting` for a category or `/games/charades` for a direct game page. JavaScript runs the games. Deliver the site over a network connection so the device can load its pages, artwork and game packs.

## Checks

Run these from the repository root. The production build uses Webpack, and lint runs as a separate check.

```sh
npm run validate       # Inspect all 80 mappings, content partitions and structured entries
npm run typecheck      # Generate Next route types and run TypeScript
npm run lint
npm test               # Node test runner with TypeScript support via tsx
npm run build          # Compile a production build into .next/
```

For a machine with Playwright-managed Chromium, install the matching browser once, then run the browser suite against the production build.

```sh
npx playwright install chromium
npm run build
npm run test:e2e
```

On a fresh Linux machine, `npx playwright install --with-deps chromium` also installs required system libraries if you have permission. This cloud machine has Chromium available directly. After building, use:

```sh
CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e
```

The Playwright configuration starts `npm run start` on port 3000 or reuses a server already listening there. Stop a development server on that port first when testing the production build. To target a separate existing server:

```sh
# Terminal 1, after npm run build
npm run start -- -H 127.0.0.1 -p 3100

# Terminal 2, on this cloud machine
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3100 CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e
```

To target just one pack, append the spec file, for example `npm run test:e2e -- tests/quiz.spec.ts`. The test run record, game-by-game inventory and limitations are in [build progress](docs/build-progress.md). The full requirements are in the [product specification](docs/product-spec.md).

## How the app fits together

- `src/app/` defines the homepage, library, favorites, category pages, game pages, not-found page and sitemap. Game and category routes derive from registry metadata. Rules render on the game's public page before any session starts.
- `src/lib/types.ts` defines game metadata and content entries. `src/lib/registry.ts` merges the six pack registries and supplies shared library filters. The hard minimum and the recommended range are separate fields.
- `src/components/game-session.tsx` handles rules, starting, finishing and replay. It loads the selected pack on demand. The six pack directories in `src/packs/` are `social`, `people`, `words`, `acting`, `private` and `quiz`. Each exposes `registry.ts`, `content.ts` and a client-side `Play.tsx`; its supporting components implement the individual mechanics.
- `src/components/game-tools.tsx` provides shared shuffled decks, player setup, deadline-based timers, privacy concealment and a manual scoreboard with score correction. Timed turns continue to elapse in background tabs unless the user explicitly pauses them. The remaining time comes from the deadline when the tab returns. Passing Word Bomb changes the holder while preserving that deadline.
- `public/art/` contains local artwork. Fontsource supplies local font files, Lucide supplies interface icons, and `src/app/globals.css` sets the shared styles.

### Content and verification

The validator reports **1,808 bank entries across 80 games**, counting each mapping to its game. Memory Flash and What's Missing? each draw from a shared vocabulary of 60 words. Two Truths and a Lie uses player-written statements and Count to 20 uses a counter. The other 78 games have content banks. Each of the eight featured games has at least 40 entries, including 20 truths and 20 dares in Truth or Dare. Run `npm run validate -- --json` for a machine-readable inventory of deck sizes and setting groups.

Factual trivia uses Natural Earth's city dataset and OpenStax *Astronomy 2e*. Entries in `src/packs/quiz/facts.ts` and `numbers.ts` record the source URL and review date (November 27, 2026) or a reproducible calculation. Numeric prompts supply units and rounding precision where needed. Revealed factual answers include a source link for resolving a table dispute. [Natural Earth source data](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_populated_places_simple.geojson) · [OpenStax Astronomy sources](https://github.com/openstax/osbooks-astronomy)

### Add or revise a game

1. Add the stable slug, display name, product number, category, description, player requirements, equipment, device-passing flag, rules, engine and supported settings to the relevant pack's registry. Keep existing slugs stable so saved games and links continue to work.
2. Add entries under that slug in the pack's content bank. Use stable IDs, complete structured fields and original prompts. Fact questions need provenance, units when applicable, and an explanation. Procedural or entirely player-written games can implement the mechanism directly.
3. Connect the mechanic in the pack's `Play.tsx`. Add a new pack to the shared registry and session loader if needed; the session loader uses each registered game’s pack key. Provide skip, replay, exhaustion and concealment behavior appropriate to the engine.
4. Extend pack tests and `scripts/content-audit.ts` for new structures and settings. An expansion beyond the specified 80 games also requires an updated product inventory, advertised count, and route/count acceptance tests. Run the checks above.

## Device data and private play

The single local-storage key `ready-set-party:v1` stores favorited game slugs, up to eight recently launched slugs, and the preferred group-size filter. Use **Reset saved data** in the library or favorites page and confirm to clear those preferences. Invalid stored data falls back to defaults, and unavailable storage leaves preferences in memory for the tab.

Player names, votes, secret roles, private answers, random assignments and scores live in the active session's memory. Refreshing or leaving a session discards them. Private handoffs require the intended player to reveal the information and hide it before passing the device. The app conceals private content when focus leaves or the page is hidden. The URL contains only the public game slug, so sharing it opens the rules for a fresh session. This concealment is for casual play around one device; someone inspecting the running app with developer tools can examine its memory. The games work without accounts, a database, online multiplayer, camera access or microphone access.

## Production hosting

Use a Node.js host that can run an ordinary Next.js server. Provide the public HTTPS origin in the **SITE_URL** environment variable for the production sitemap. When unset, the sitemap uses the request origin. Configure this in the host's environment, and use its assigned port for the process.

```sh
npm ci
npm run build
npm run start -- -H 0.0.0.0 -p "${PORT:-3000}"
```

Keep the build output, production dependencies and public assets alongside the app. Route requests for `/games/*`, `/categories/*`, `/_next/*`, `/art/*` and `/sitemap.xml` to the same Next.js service. Verify a direct game link, a full refresh, the sitemap origin and a private handoff after configuring your host. The installation and Node-server deployment commands follow the [Next.js installation guide](https://nextjs.org/docs/app/getting-started/installation) and [deployment guide](https://nextjs.org/docs/app/getting-started/deploying).

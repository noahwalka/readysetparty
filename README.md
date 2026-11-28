# Ready, Set, Party Games

Gather around one phone, tablet, or laptop and choose from 80 in-person games. The game library lets you search, filter by category and recommended group size, save favorites, or choose a random game from the current results. Each game has a shareable rules page. Players perform, speak, judge and vote in the room.

Choose **G — Everyone**, **PG — Playful** or **PG-13 — Spicy** as a guest in 59 games. **R — After Dark (18+)** is also free and requires a signed-in account, a confirmed email address and a self-declaration of adult age. The other 21 games open directly from their rules. Each classification belongs to this site. [See the game-by-game rating inventory](docs/ratings-inventory.md).

## Run locally

Use Node.js **22.12 or newer** and npm. The project uses Next.js 16 with the App Router, React 19, TypeScript and Tailwind CSS 4. Install from the included lockfile. Guest gameplay works without credentials. Accounts and After Dark have additional server configuration.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Try `/games` for the library, `/categories/acting` for a category or `/games/charades` for a direct game page. In Codespaces, open the forwarded port **3000** from the **Ports** tab. For accounts, configure the public HTTPS Codespaces origin as the site and callback origin. JavaScript runs the games. Deliver the site over a network connection so the device can load its pages, artwork and game packs.

## Enable accounts and After Dark

1. Use a Supabase project you control. Apply both [Supabase migrations](supabase/migrations) in filename order and enable email confirmation.
2. Copy `.env.example` to `.env.local`. Set `SITE_URL`, `SUPABASE_URL`, and `SUPABASE_PUBLISHABLE_KEY`. Configure the same origin, redirect URLs, and email sender in Supabase. Enable Google in Supabase and set `SUPABASE_GOOGLE_ENABLED=true` if you want that sign-in option.
3. Supply the matching `AFTER_DARK_CONTENT_KEY` as a **server runtime secret**. In this prepared workspace the owner-only key file is available as a local fallback. A fresh checkout needs that existing key to open the included archive. Restart Next after configuration.

The app uses Supabase Auth and Postgres for accounts. Prompts are versioned deck data. Database tables contain minimal account preferences, session-revocation records and the adult declaration. The game engine keeps rounds and answers on the shared device. [Provider setup and email templates](docs/auth-setup.md) · [Deck key and editorial backup](docs/protected-content.md)

## Checks

Run these from the repository root. The production build uses Webpack, and lint runs as a separate check.

```sh
npm run validate       # Inspect original entries, classifications, unique cards, fields and counts
npm run typecheck      # Generate Next route types and run TypeScript
npm run lint
npm test               # Node test runner with TypeScript support via tsx
npm run build          # Compile a production build into .next/
npm run validate:public # Scan Git-visible sources and build artifacts; matching deck key required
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

The isolated provider suite uses the real Next.js routes and production Supabase SDK, with a loopback provider fixture and a matching deck key. It sends no real email. Run `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e:auth` after building. `npm test` also exercises the migration on PostgreSQL through PGlite.

To target just one pack, append the spec file, for example `npm run test:e2e -- tests/quiz.spec.ts`. The test run record, game-by-game inventory and limitations are in [build progress](docs/build-progress.md). The full requirements are in the [product specification](docs/product-spec.md).

## How the app fits together

- `src/app/` defines the homepage, library, favorites, category pages, game pages, not-found page and sitemap. It also serves account pages, verification and recovery callbacks, the After Dark directory and private, non-cacheable deck/account APIs. Game and category routes derive from registry metadata. Rules render on the game's public page before any session starts.
- `src/lib/types.ts` defines game metadata and content entries. `src/lib/registry.ts` merges the six pack registries and supplies shared library filters. The hard minimum and the recommended range are separate fields.
- `src/components/game-session.tsx` handles rules, starting, finishing and replay. It loads the selected pack on demand. The six pack directories in `src/packs/` are `social`, `people`, `words`, `acting`, `private` and `quiz`. Each pack retains its registry, original content bank and client-side game engines. Engines receive the chosen deck from the round provider.
- `src/components/game-tools.tsx` provides shared shuffled decks, player setup, deadline-based timers, privacy concealment and a manual scoreboard with score correction. Timed turns continue to elapse in background tabs unless the user explicitly pauses them. The remaining time comes from the deadline when the tab returns. Passing Word Bomb changes the holder while preserving that deadline.
- `public/art/` contains local artwork. Fontsource supplies local font files, Lucide supplies interface icons, and `src/app/globals.css` sets the shared styles.

### Content and verification

The live catalog applies revisions to individual games and ratings after shared topics are adapted to their game mechanics. The editorial report records which cards kept their original wording, changed in place, were retired or were added. Truth or Dare maintains separate truth and dare collections. Count to 20 uses its original counter. [Editorial report](docs/content-overhaul.md)

Public changes live in `src/content/editions/rated.json` and `unrated.json`. Each replacement supplies all playable fields and the card’s stable ID. New cards have new IDs. The private editorial backup contains the equivalent After Dark changes used to seal the server archive. [Protected content handling](docs/protected-content.md)

Run `npm run validate -- --json` for machine-readable counts or `npm run validate -- --write-inventory` to regenerate the per-game table. Providing the matching content key enables full protected-deck inspection. The public inventory records the exact counts and each classification decision. [Complete inventory](docs/ratings-inventory.md)

Factual cards include a checked source and review date or a reproducible calculation with units. Sources in the current edition include Natural Earth, OpenStax, NASA, NOAA, the U.S. Mint and FIDE. Players can open the source from the answer reveal. [Editorial report and counts](docs/content-overhaul.md)

For prompt writing, expansion, rating changes or reviews, use the [party-game-content editorial skill](.agents/skills/party-game-content/SKILL.md). It includes research, individual standards for all 80 games, and a scored example batch you can check with `npm run content:review -- .agents/skills/party-game-content/references/pilot.json`.

### Add or revise a game

1. Add the stable slug, display name, product number, category, description, player requirements, equipment, device-passing flag, rules, engine and supported settings to the relevant pack's registry. Keep existing slugs stable so saved games and links continue to work.
2. Configure the supported ratings in the registry. Add public tier entries under `src/content/ratings/` and protected editorial entries to the private workspace, then seal the archive. For an unrated game, add entries under its original pack bank. Use stable IDs, complete structured fields and original prompts. Fact questions need provenance, units when applicable, and an explanation. Procedural or entirely player-written games can implement the mechanism directly.
3. Connect the mechanic in the pack's `Play.tsx`. Add a new pack to the shared registry and session loader if needed; the session loader uses each registered game’s pack key. Provide skip, replay, exhaustion and concealment behavior appropriate to the engine.
4. Extend pack tests and `scripts/content-audit.ts` for new structures and settings. An expansion beyond the specified 80 games also requires an updated product inventory, advertised count, and route/count acceptance tests. Run the checks above.

## Device data and private play

The single local-storage key `ready-set-party:v1` stores favorited game slugs, up to eight recently launched slugs, the preferred group-size filter, and the last unrestricted rating for guest play. Signed-in players sync their favorites and public preferences to their account. Guest recents stay on the device. A signed-in player’s recents live in the active tab. Use **Reset saved data** in the library or favorites page and confirm to clear those preferences. Invalid stored data falls back to defaults, and unavailable storage leaves preferences in memory for the tab.

Player names, votes, secret roles, private answers, random assignments and scores live in the active session's memory. Refreshing or leaving a session discards them. Private handoffs require the intended player to reveal the information and hide it before passing the device. The app conceals private content when focus leaves or the page is hidden. Sharing a game link opens its rules. A validated game slug can carry a user back from account setup. Returning to a previous After Dark selection requires an explicit choice. This concealment is for casual play around one device; someone inspecting the running app with developer tools can examine its memory. The three public ratings work on the Next.js server without account or database configuration. Games require neither a camera nor a microphone.

## Production hosting

Use a Node.js host that can run an ordinary Next.js server. Provide the public HTTPS origin in the **SITE_URL** environment variable for the production sitemap. When unset, the sitemap uses the request origin. Configure this in the host's environment, and use its assigned port for the process.

```sh
npm ci
npm run build
npm run start -- -H 0.0.0.0 -p "${PORT:-3000}"
```

Keep the build output, production dependencies and public assets alongside the app. Route app pages, `/api/*`, `/auth/*`, static assets and the sitemap to the Next.js service. For authenticated hosting, use HTTPS, configure the runtime secrets and honor private/no-store response headers at your reverse proxy. Verify a direct game link, a full refresh, the sitemap origin and a private handoff after configuring your host. The installation and Node-server deployment commands follow the [Next.js installation guide](https://nextjs.org/docs/app/getting-started/installation) and [deployment guide](https://nextjs.org/docs/app/getting-started/deploying).

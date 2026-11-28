# Runtime deck delivery

All four ratings are available to anonymous players. For rated games, the rules page shows G, PG, PG-13 and R. The first visit starts on G. Choosing R marks the current game as After Dark (18+). The browser loads its cards when the player starts. On a fresh visit, the saved preference may select G, PG or PG-13. Browsing the After Dark directory lists eligible games and opens their rules pages.

## Request and response

Request one game and tier at a time. For example, with the app running on port 3000:

```sh
curl -sS 'http://localhost:3000/api/decks/charades?rating=G'
curl -sS 'http://localhost:3000/api/decks/charades?rating=R'
```

A successful JSON response contains `gameId`, `rating` and `cards`. Each card includes its stable ID, game, rating, category and all fields its rules require. Original, unrated games use the G delivery parameter. A procedural game can legitimately return an empty card array. Unknown game slugs return 404. Missing, invalid or unsupported ratings return 400. A deck-loading failure returns 503 so the browser can offer a retry.

The route is public, including direct R requests. The 18+ label and deliberate in-game selection are audience choices. There is no authentication or age verification. Deck responses request `Cache-Control: private, no-store, max-age=0` so a shared browser or intermediary does not cache a round payload.

## Where the content lives

- Game definitions and original banks live under `src/packs/`. The catalog assembles G, PG and PG-13 decks from the relevant pack and any shared-source adaptations. Edition records in `src/content/editions/rated.json` and `unrated.json` supply game-specific replacements, removals and additions.
- The checked-in JSON at `src/server/decks/after-dark.json` contains the complete public R decks. The server reads the requested game through `src/server/after-dark.ts`. Builds and runtime requests use the same tracked content without key files, an identity provider or external data services.
- The rules page and directory contain descriptions. Calling the deck API retrieves the selected playable material. Keep this distinction when changing client imports: opening the homepage should not fetch an adult round, and starting a family round should load only its requested deck.

Run `npm run validate` to inspect the full catalog. The per-game inventory records actual card counts, original experiences and gaps against editorial targets. [Current inventory](ratings-inventory.md) · [Editorial standards](../.agents/skills/party-game-content/SKILL.md)

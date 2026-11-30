# Build progress

## Current release

The production content overhaul replaced all 17,709 playable entries. Each integrated slot has a review record and a content fingerprint. [Production deck report](deck-overhaul-handoff.md) · [Final verification](deck-overhaul-progress.md#final-release-verification)

The redesigned homepage opens with **Find a Game** and **Surprise Us**, followed by featured games and categories. Every deck is accessible without an account. The game rules page records the player's current selection, and **Start game** fetches only the chosen game and rating. Favorites and preferences live in the shared device's browser. The new release uses no database, identity provider or deployment secrets. [Product specification](product-spec.md#current-shared-device-release) · [Deck delivery](deck-delivery.md)

| Catalog measure | Current count |
| --- | ---: |
| Games | 80 |
| Games with four ratings | 59 |
| Games with an original experience | 21 |
| G mappings in rated games | 5,075 |
| PG mappings in rated games | 3,617 |
| PG-13 mappings in rated games | 4,230 |
| R mappings in rated games | 4,304 |
| Mappings in original, unrated experiences | 483 |
| Total playable mappings | 17,709 |

Before ratings and game-specific edits, the current six pack banks hold 1,811 entries. The original first-release table below records the 1,808 entries available at that time. The later editorial project began with 24,818 mapped entries and published 17,709. The CSV and current inventory give the per-game figures, including Truth and Dare counts. [Editorial record](content-overhaul.md) · [Current inventory](ratings-inventory.md) · [CSV](editorial-counts.csv)

### Screens and verification

The homepage artwork and two primary actions are visible at the top of the redesigned landing page. The After Dark directory shows available games, while each rated game's rules screen presents the four choices. [Desktop homepage](screenshots/homepage.png) · [Mobile homepage](screenshots/homepage-mobile.png) · [Desktop After Dark directory](screenshots/after-dark-desktop.png) · [Mobile After Dark directory](screenshots/after-dark-mobile.png) · [Desktop rating picker](screenshots/rating-picker-desktop.png) · [Mobile rating picker](screenshots/rating-picker-mobile.png)

The catalog validator checked all 80 games and 17,709 playable entries with zero issues. The production build, TypeScript, lint and 46 unit tests passed. All 184 Playwright tests passed against the production server, including starts and replays for every game and 320 game-and-rating API combinations. A clean checkout built and served all 4,304 After Dark cards without credentials. The production scan found zero After Dark card fingerprints in 531 static assets and prerendered responses. The homepage was also checked at 12 viewport widths from 320 to 1916 pixels. [Verification commands](../README.md#checks)

## Original 80-game release

The first release began with a two-line README. The shared-device workflow uses the Next.js App Router, TypeScript, Tailwind, local assets, and six independently loaded game packs. The original brief is preserved in the product specification. [Product specification](product-spec.md)

| Milestone | Status |
| --- | --- |
| A. Inspect and establish registry, components, and design | Implemented |
| B. Home, searchable library, and eight featured games | Implemented |
| C. Prompt, acting, timed, and facilitator games | Implemented |
| D. Private, voting, quiz, and memory engines | Implemented |
| E. Content validation, accessibility, tests, and handoff | Implemented and tested |

Milestone A established the app, inspected the checkout, and verified the stack against official Next.js installation documentation. Milestone B brought the eight featured games and filtered library into the build. Milestones C and D added specialized play and content across six packs. Each pack has tests for its distinct behavior. The production build generated all 80 direct game pages and all eight category pages.

## Original release inventory

This table records the initial release’s complete playable entries in each game bank. At the initial release the two memory games shared one vocabulary bank. The total below counts the same word once for each game where it appeared. Two Truths and a Lie and Count to 20 use player input and procedural logic.

| # | Game | Mechanic | Entries |
| ---: | --- | --- | ---: |
| 1 | Would You Rather · `/games/would-you-rather` | choice deck | 40 |
| 2 | Never Have I Ever · `/games/never-have-i-ever` | experience deck | 40 |
| 3 | Truth or Dare · `/games/truth-or-dare` | split deck | 40 |
| 4 | This or That · `/games/this-or-that` | choice deck | 20 |
| 5 | Hot Seat · `/games/hot-seat` | spotlight | 20 |
| 6 | Unpopular Opinions · `/games/unpopular-opinions` | discussion | 20 |
| 7 | Overrated or Underrated · `/games/overrated-or-underrated` | verdict | 20 |
| 8 | Rank It · `/games/rank-it` | ranking deck | 20 |
| 9 | Take the Deal? · `/games/take-the-deal` | deal deck | 20 |
| 10 | One Has to Go · `/games/one-has-to-go` | elimination deck | 20 |
| 11 | Defend the Ridiculous · `/games/defend-the-ridiculous` | timed speech | 20 |
| 12 | What Would You Do? · `/games/what-would-you-do` | discussion | 20 |
| 13 | Most Likely To · `/games/most-likely-to` | countdown | 40 |
| 14 | Who Knows Me Best? · `/games/who-knows-me-best` | spotlight | 20 |
| 15 | Majority Wins · `/games/majority-wins` | voting | 20 |
| 16 | Minority Wins · `/games/minority-wins` | voting | 20 |
| 17 | Think Alike · `/games/think-alike` | pair-countdown | 20 |
| 18 | Predict My Ranking · `/games/predict-my-ranking` | private-ranking | 20 |
| 19 | Group Awards · `/games/group-awards` | facilitated | 20 |
| 20 | Draft Your Crew · `/games/draft-your-crew` | crew | 20 |
| 21 | Find Common Ground · `/games/find-common-ground` | cooperative | 20 |
| 22 | Guess the Group Split · `/games/guess-the-group-split` | prediction | 20 |
| 23 | Name Five · `/games/name-five` | timed challenge | 40 |
| 24 | Categories · `/games/categories` | elimination circle | 40 |
| 25 | Letter Categories · `/games/letter-categories` | letter challenge | 20 |
| 26 | Alphabet Race · `/games/alphabet-race` | alphabet progression | 20 |
| 27 | Last-Letter Chain · `/games/last-letter-chain` | last letter | 20 |
| 28 | Rhyme Round · `/games/rhyme-round` | spoken rally | 20 |
| 29 | Word Association · `/games/word-association` | spoken rally | 20 |
| 30 | Opposite Attack · `/games/opposite-attack` | opposite reveal | 20 |
| 31 | Don't Say Yes or No · `/games/dont-say-yes-or-no` | continuous interview | 20 |
| 32 | Forbidden Letter · `/games/forbidden-letter` | letter challenge | 20 |
| 33 | No "Um" Allowed · `/games/no-um-allowed` | timed challenge | 20 |
| 34 | Word Bomb · `/games/word-bomb` | hidden deadline | 20 |
| 35 | Charades · `/games/charades` | clue round | 40 |
| 36 | Reverse Charades · `/games/reverse-charades` | clue round | 20 |
| 37 | Guess the Word · `/games/guess-the-word` | clue round | 20 |
| 38 | Forbidden Clues · `/games/forbidden-clues` | clue round | 20 |
| 39 | Forehead Guess · `/games/forehead-guess` | clue round | 20 |
| 40 | One-Word Clues · `/games/one-word-clues` | clue round | 20 |
| 41 | Sound Effects Only · `/games/sound-effects-only` | clue round | 20 |
| 42 | Hum the Tune · `/games/hum-the-tune` | clue round | 20 |
| 43 | Impression Guess · `/games/impression-guess` | clue round | 20 |
| 44 | Emotion Switch · `/games/emotion-switch` | clue round | 20 |
| 45 | Gibberish Interpreter · `/games/gibberish-interpreter` | improv | 20 |
| 46 | Telephone Charades · `/games/telephone-charades` | relay | 20 |
| 47 | Bad Answers Only · `/games/bad-answers-only` | rotating judge | 40 |
| 48 | Finish the Sentence · `/games/finish-the-sentence` | group vote | 20 |
| 49 | Pitch This · `/games/pitch-this` | timed speech | 20 |
| 50 | Excuse Me! · `/games/excuse-me` | group vote | 20 |
| 51 | Fake Movie Trailer · `/games/fake-movie-trailer` | performance | 20 |
| 52 | Instant Expert · `/games/instant-expert` | timed speech | 20 |
| 53 | One-Word Story · `/games/one-word-story` | story chain | 20 |
| 54 | Story Curveball · `/games/story-curveball` | story chain | 20 |
| 55 | Questions Only · `/games/questions-only` | timed dialogue | 20 |
| 56 | Forbidden-Word Interview · `/games/forbidden-word-interview` | forbidden interview | 20 |
| 57 | Tongue-Twister Showdown · `/games/tongue-twister-showdown` | speech challenge | 20 |
| 58 | Don't Laugh · `/games/dont-laugh` | speech challenge | 20 |
| 59 | Two Truths and a Lie · `/games/two-truths-and-a-lie` | lie | Procedural |
| 60 | True Story or Fake? · `/games/true-story-or-fake` | story-challenge | 20 |
| 61 | Word Imposter · `/games/word-imposter` | imposter | 20 |
| 62 | Odd Word Out · `/games/odd-word-out` | odd-word | 20 |
| 63 | Guess the Secret Rule · `/games/guess-the-secret-rule` | rulekeeper | 20 |
| 64 | Secret Missions · `/games/secret-missions` | missions | 24 |
| 65 | Who Wrote It? · `/games/who-wrote-it` | authorship | 20 |
| 66 | Alibi · `/games/alibi` | alibi | 20 |
| 67 | Party Trivia · `/games/party-trivia` | quiz | 20 |
| 68 | True or False · `/games/true-or-false` | quiz | 20 |
| 69 | Closest Guess Wins · `/games/closest-guess-wins` | numeric quiz | 20 |
| 70 | Higher or Lower · `/games/higher-or-lower` | comparison quiz | 20 |
| 71 | Emoji Puzzles · `/games/emoji-puzzles` | quiz | 20 |
| 72 | Riddle Race · `/games/riddle-race` | quiz | 20 |
| 73 | Memory Flash · `/games/memory-flash` | memory recall | 60 |
| 74 | What's Missing? · `/games/whats-missing` | missing item | 60 |
| 75 | 20 Questions · `/games/20-questions` | private guessing | 24 |
| 76 | Telephone · `/games/telephone` | relay | 20 |
| 77 | Draw and Guess · `/games/draw-and-guess` | clue round | 20 |
| 78 | Back-to-Back Drawing · `/games/back-to-back-drawing` | diagram | 20 |
| 79 | Count to 20 · `/games/count-to-20` | cooperative counter | Procedural |
| 80 | Memory Chain · `/games/memory-chain` | spoken memory | 20 |

**Total: 1,808 mapped entries.** All eight featured games have 40 cards. Would You Rather splits into 20 everyday and 20 imaginary dilemmas. Truth or Dare splits into 20 truths and 20 dares. Tongue-Twister Showdown offers two difficulty groups of 10.

## Original release verification

These results describe the original release in the local Linux cloud workspace using Node 24.22.3 and its installed Chromium browser. Current checkout commands are in the project README. [Local checks](../README.md#checks)

| Check | Result |
| --- | --- |
| `npm run validate` | 80 registry entries, 78 mapped banks, 1,808 entries, two procedural games, zero issues. Checks include IDs, mappings, structured answers, metadata, duplicates, minimum counts and content groups. |
| `npm run typecheck` and `npm run lint` | Passed. |
| `npm test` | 31 tests passed. Covers content, shuffle and exhaustion, voting and scoring, private deals and ties, memory, numeric quantities, timer math, player names and sitemap origins. |
| `npm run build` | Passed. Generated static HTML for the 80 game rules pages and eight category pages. |
| `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` | 160 Chromium tests passed against a production server. All 80 games have direct-route, start and replay coverage. Additional tests exercise the engine-specific interactions, storage, filters, empty states, 404 responses, timing and handoffs. |
| Responsive interaction | Home, library and a timed game fit 360, 390, 768 and 1280 CSS pixels. Gameplay buttons in that flow measured at least 44 × 44 px. Keyboard skip navigation and reduced-motion mode exercised. |
| Accessibility sampling | axe-core 4.11.1 reported zero violations on ten 390px screens: homepage, library, and covered/revealed states for Word Imposter, Charades, Predict My Ranking and 20 Questions. |
| Browser history | Real Chromium back/forward cache restores kept previously revealed content out of the rendered page across those four private flows. |
| Sitemap | 90 public URLs: homepage, library, eight categories, 80 games. Unit regression covers a configurable canonical origin and local host fallback. |

The initial integrated run found ambiguous test locators for error messages and a refresh that raced navigation. The browser tests now wait for navigation to commit and check the validation error inside the relevant form. Subsequent checks also verified the mobile Favorites label and the library heading structure.

The supplied logo was prepared for display on the dark navigation bar. Game art and fonts are served locally. The library, timed-game and private-handoff screenshots illustrate these shared-device flows. [Library](screenshots/library.png) · [Timed game](screenshots/timed-game.png) · [Private handoff](screenshots/private-reveal.png)

## Original release limits and status

- Browser automation and accessibility checks ran in Chromium. Physical phones, Safari, Firefox and human screen-reader use remain unverified.
- These are local party sessions. Reloading or leaving a game discards its cards, roles, answers and scores. Favorites, recent game slugs and preferred group size persist when the device allows local storage.
- Spoken answers, clue violations, drawings, acting and face-to-face voting depend on human judgment. Timers follow wall-clock deadlines while the tab is hidden.
- The original implementation handoff was an uncommitted working tree on `work`.

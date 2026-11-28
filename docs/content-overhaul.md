# Party game content overhaul

## Current status

The 17,709 approved game/card mappings remain the current catalog, including all 4,304 After Dark entries. The app now serves each selected deck through its public runtime API without account or key setup. Favorites are device-local. The account, archive and access-control details below describe the environment in which the editorial release was verified. [Current deck delivery](deck-delivery.md) · [Live inventory](ratings-inventory.md)

## Catalog changes

The catalog began with **24,818** playable entries and now serves **17,709**. A shared source is counted once per game and rating where the site serves it. The counts come from comparing the production public packs, unrated banks and decrypted private archive against the pre-edit banks at `aa2e310`.

A retained card has the same playable fields and stable ID. Replacements change a card in its existing slot. Additions use a new ID. A cut leaves the playlist entirely. Explanations and answers are included in the comparison. The CSV includes both sides of the comparison, editorial outcomes and quota gaps for every game and rating. [Download all game and rating counts](editorial-counts.csv)

| Audience | Before | Retained | Replaced | Cut | Added | Final |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| G | 6,333 | 4,928 | 143 | 1,262 | 4 | 5,075 |
| PG | 6,005 | 3,362 | 230 | 2,413 | 25 | 3,617 |
| PG-13 | 6,000 | 4,033 | 183 | 1,784 | 14 | 4,230 |
| R | 6,000 | 4,105 | 188 | 1,707 | 11 | 4,304 |
| unrated | 480 | 348 | 131 | 1 | 4 | 483 |
| **Total** | 24,818 | 16,776 | 875 | 7,167 | 58 | 17,709 |

## Individual games

The last five columns give the final number of cards in each audience deck. Count to 20 runs a counter and has no cards to commission.

| # | Game | Before | Retained | Replaced | Cut | Added | Final | G | PG | PG-13 | R | Unrated |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Would You Rather | 400 | 319 | 8 | 73 | 0 | 327 | 77 | 70 | 90 | 90 | — |
| 2 | Never Have I Ever | 400 | 338 | 8 | 54 | 0 | 346 | 89 | 83 | 88 | 86 | — |
| 3 | Truth or Dare | 800 | 619 | 23 | 158 | 3 | 645 | 154 | 134 | 178 | 179 | — |
| 4 | This or That | 400 | 309 | 12 | 79 | 1 | 322 | 92 | 57 | 92 | 81 | — |
| 5 | Hot Seat | 400 | 297 | 14 | 89 | 0 | 311 | 89 | 39 | 91 | 92 | — |
| 6 | Unpopular Opinions | 400 | 305 | 13 | 82 | 0 | 318 | 91 | 46 | 92 | 89 | — |
| 7 | Overrated or Underrated | 400 | 356 | 3 | 41 | 0 | 359 | 94 | 72 | 97 | 96 | — |
| 8 | Rank It | 400 | 351 | 4 | 45 | 0 | 355 | 97 | 66 | 96 | 96 | — |
| 9 | Take the Deal? | 400 | 354 | 5 | 41 | 0 | 359 | 86 | 90 | 90 | 93 | — |
| 10 | One Has to Go | 400 | 317 | 5 | 78 | 0 | 322 | 98 | 57 | 83 | 84 | — |
| 11 | Defend the Ridiculous | 400 | 348 | 5 | 47 | 0 | 353 | 89 | 89 | 87 | 88 | — |
| 12 | What Would You Do? | 400 | 367 | 5 | 28 | 0 | 372 | 94 | 90 | 93 | 95 | — |
| 13 | Most Likely To | 400 | 296 | 4 | 100 | 0 | 300 | 93 | 70 | 69 | 68 | — |
| 14 | Who Knows Me Best? | 400 | 260 | 4 | 136 | 0 | 264 | 69 | 50 | 73 | 72 | — |
| 15 | Majority Wins | 420 | 212 | 4 | 204 | 0 | 216 | 94 | 26 | 47 | 49 | — |
| 16 | Minority Wins | 420 | 292 | 4 | 124 | 0 | 296 | 87 | 60 | 73 | 76 | — |
| 17 | Think Alike | 420 | 141 | 4 | 275 | 0 | 145 | 67 | 17 | 33 | 28 | — |
| 18 | Predict My Ranking | 420 | 283 | 4 | 133 | 0 | 287 | 95 | 45 | 69 | 78 | — |
| 19 | Group Awards | 400 | 299 | 4 | 97 | 1 | 304 | 82 | 65 | 85 | 72 | — |
| 20 | Draft Your Crew | 400 | 318 | 4 | 78 | 0 | 322 | 89 | 77 | 71 | 85 | — |
| 21 | Find Common Ground | 400 | 306 | 4 | 90 | 0 | 310 | 88 | 70 | 82 | 70 | — |
| 22 | Guess the Group Split | 420 | 269 | 4 | 147 | 0 | 273 | 97 | 77 | 62 | 37 | — |
| 23 | Name Five | 400 | 274 | 3 | 123 | 0 | 277 | 83 | 45 | 76 | 73 | — |
| 24 | Categories | 400 | 262 | 3 | 135 | 0 | 265 | 79 | 52 | 61 | 73 | — |
| 25 | Letter Categories | 20 | 17 | 3 | 0 | 0 | 20 | — | — | — | — | 20 |
| 26 | Alphabet Race | 20 | 14 | 6 | 0 | 0 | 20 | — | — | — | — | 20 |
| 27 | Last-Letter Chain | 20 | 17 | 3 | 0 | 0 | 20 | — | — | — | — | 20 |
| 28 | Rhyme Round | 20 | 17 | 3 | 0 | 0 | 20 | — | — | — | — | 20 |
| 29 | Word Association | 20 | 19 | 1 | 0 | 0 | 20 | — | — | — | — | 20 |
| 30 | Opposite Attack | 20 | 19 | 1 | 0 | 0 | 20 | — | — | — | — | 20 |
| 31 | Don't Say Yes or No | 420 | 129 | 4 | 287 | 0 | 133 | 41 | 28 | 30 | 34 | — |
| 32 | Forbidden Letter | 420 | 211 | 4 | 205 | 0 | 215 | 63 | 44 | 45 | 63 | — |
| 33 | No "Um" Allowed | 420 | 20 | 103 | 297 | 15 | 138 | 52 | 24 | 27 | 35 | — |
| 34 | Word Bomb | 420 | 249 | 3 | 168 | 0 | 252 | 89 | 51 | 50 | 62 | — |
| 35 | Charades | 400 | 265 | 5 | 130 | 0 | 270 | 90 | 84 | 52 | 44 | — |
| 36 | Reverse Charades | 400 | 269 | 3 | 128 | 0 | 272 | 82 | 79 | 54 | 57 | — |
| 37 | Guess the Word | 400 | 282 | 3 | 115 | 0 | 285 | 97 | 38 | 76 | 74 | — |
| 38 | Forbidden Clues | 420 | 295 | 3 | 122 | 0 | 298 | 103 | 57 | 63 | 75 | — |
| 39 | Forehead Guess | 418 | 292 | 2 | 124 | 0 | 294 | 115 | 38 | 71 | 70 | — |
| 40 | One-Word Clues | 420 | 194 | 15 | 211 | 0 | 209 | 102 | 30 | 38 | 39 | — |
| 41 | Sound Effects Only | 20 | 16 | 4 | 0 | 0 | 20 | — | — | — | — | 20 |
| 42 | Hum the Tune | 20 | 20 | 0 | 0 | 2 | 22 | — | — | — | — | 22 |
| 43 | Impression Guess | 400 | 347 | 3 | 50 | 0 | 350 | 92 | 79 | 91 | 88 | — |
| 44 | Emotion Switch | 400 | 299 | 1 | 100 | 0 | 300 | 92 | 67 | 53 | 88 | — |
| 45 | Gibberish Interpreter | 420 | 295 | 3 | 122 | 0 | 298 | 68 | 76 | 74 | 80 | — |
| 46 | Telephone Charades | 420 | 258 | 4 | 158 | 0 | 262 | 95 | 82 | 47 | 38 | — |
| 47 | Bad Answers Only | 400 | 262 | 31 | 107 | 0 | 293 | 89 | 26 | 89 | 89 | — |
| 48 | Finish the Sentence | 400 | 336 | 12 | 52 | 0 | 348 | 99 | 56 | 95 | 98 | — |
| 49 | Pitch This | 400 | 301 | 4 | 95 | 0 | 305 | 79 | 72 | 78 | 76 | — |
| 50 | Excuse Me! | 400 | 20 | 115 | 265 | 0 | 135 | 35 | 40 | 36 | 24 | — |
| 51 | Fake Movie Trailer | 400 | 261 | 4 | 135 | 0 | 265 | 57 | 63 | 75 | 70 | — |
| 52 | Instant Expert | 400 | 246 | 3 | 151 | 0 | 249 | 60 | 63 | 59 | 67 | — |
| 53 | One-Word Story | 400 | 267 | 4 | 129 | 0 | 271 | 72 | 67 | 66 | 66 | — |
| 54 | Story Curveball | 400 | 285 | 4 | 111 | 0 | 289 | 71 | 68 | 71 | 79 | — |
| 55 | Questions Only | 400 | 18 | 166 | 216 | 12 | 196 | 46 | 51 | 50 | 49 | — |
| 56 | Forbidden-Word Interview | 400 | 314 | 4 | 82 | 0 | 318 | 81 | 75 | 80 | 82 | — |
| 57 | Tongue-Twister Showdown | 20 | 16 | 4 | 0 | 0 | 20 | — | — | — | — | 20 |
| 58 | Don't Laugh | 400 | 357 | 7 | 36 | 0 | 364 | 83 | 91 | 97 | 93 | — |
| 59 | Two Truths and a Lie | 400 | 372 | 4 | 24 | 0 | 376 | 98 | 91 | 90 | 97 | — |
| 60 | True Story or Fake? | 420 | 373 | 2 | 45 | 0 | 375 | 115 | 89 | 87 | 84 | — |
| 61 | Word Imposter | 400 | 311 | 6 | 83 | 0 | 317 | 99 | 57 | 74 | 87 | — |
| 62 | Odd Word Out | 420 | 333 | 4 | 83 | 1 | 338 | 115 | 74 | 75 | 74 | — |
| 63 | Guess the Secret Rule | 20 | 17 | 2 | 1 | 2 | 21 | — | — | — | — | 21 |
| 64 | Secret Missions | 400 | 265 | 5 | 130 | 0 | 270 | 79 | 62 | 60 | 69 | — |
| 65 | Who Wrote It? | 400 | 299 | 9 | 92 | 1 | 309 | 93 | 52 | 77 | 87 | — |
| 66 | Alibi | 400 | 337 | 4 | 59 | 0 | 341 | 92 | 71 | 87 | 91 | — |
| 67 | Party Trivia | 20 | 16 | 4 | 0 | 0 | 20 | — | — | — | — | 20 |
| 68 | True or False | 20 | 13 | 7 | 0 | 0 | 20 | — | — | — | — | 20 |
| 69 | Closest Guess Wins | 20 | 15 | 5 | 0 | 0 | 20 | — | — | — | — | 20 |
| 70 | Higher or Lower | 20 | 15 | 5 | 0 | 0 | 20 | — | — | — | — | 20 |
| 71 | Emoji Puzzles | 20 | 14 | 6 | 0 | 0 | 20 | — | — | — | — | 20 |
| 72 | Riddle Race | 20 | 14 | 6 | 0 | 0 | 20 | — | — | — | — | 20 |
| 73 | Memory Flash | 60 | 54 | 6 | 0 | 0 | 60 | — | — | — | — | 60 |
| 74 | What's Missing? | 60 | 0 | 60 | 0 | 0 | 60 | — | — | — | — | 60 |
| 75 | 20 Questions | 400 | 208 | 16 | 176 | 20 | 244 | 94 | 46 | 51 | 53 | — |
| 76 | Telephone | 420 | 186 | 23 | 211 | 0 | 209 | 74 | 46 | 47 | 42 | — |
| 77 | Draw and Guess | 400 | 180 | 10 | 210 | 0 | 190 | 90 | 33 | 37 | 30 | — |
| 78 | Back-to-Back Drawing | 20 | 18 | 2 | 0 | 0 | 20 | — | — | — | — | 20 |
| 79 | Count to 20 | 0 | 0 | 0 | 0 | 0 | 0 | — | — | — | — | 0 |
| 80 | Memory Chain | 20 | 17 | 3 | 0 | 0 | 20 | — | — | — | — | 20 |

### Truth or Dare

Both actions stay available at each rating. The target for each action is 100.

| Tier | Truths before | Truths final | Dares before | Dares final |
| --- | ---: | ---: | ---: | ---: |
| G | 100 | 80 | 100 | 74 |
| PG | 100 | 73 | 100 | 61 |
| PG-13 | 100 | 100 | 100 | 78 |
| R | 100 | 95 | 100 | 84 |

## Coverage and evidence

Of the 236 rated decks, **5** reach the editorial target and **231** have fewer approved cards. For Truth or Dare each action must independently reach 100. [Shortfalls by game and tier](ratings-inventory.md)

### How cards were assessed

The team used the game-specific writing guides, audience standards and research register from the repository skill. Choice games needed a credible advocate on both sides, hidden targets needed a recoverable clue path, creative prompts needed different plausible responses, and factual reveals needed a checked source or calculation. [Writing and review skill](../.agents/skills/party-game-content/SKILL.md) · [Research register](../.agents/skills/party-game-content/references/research.md)

The writers read and recorded a disposition and six editorial scores for all **24,818** baseline entries. They assessed entertainment, originality, clarity, audience fit, interaction and mechanic fit. They used calibrated profiles on recurring types of turns and checked shared-source cards in their destination game. The scores express editorial judgment. They do not measure player enjoyment.

The team wrote **1,455 alternatives**. A quality reviewer and a separate audience reviewer assessed every candidate. The final selection admitted **590**, set aside **207** eligible reserves and declined **658**. Eligibility required six scores of at least 7, a total of at least 48/60, matching audience, safe participation and valid game fields. Among the drafts, 589 missed a score threshold, 104 missed their commissioned rating and 5 received a safety veto. Those categories overlap. A second commission filled vacancies in puzzles, word games and the six-word memory rounds.

An additional **553 line edits** removed repetitive instructions from existing scenarios. **343** survived fresh quality and audience review and count as replacements in the tables. The remainder were retired. Questions Only now leads with an incident and identifies the two roles. Excuse Me supplies the incident directly. No Um Allowed gives the speaker a topic without requiring the same debate opener each time.

The full starting catalog was compared using word and character similarity within each game and normalized whole-card fingerprints across games. Editors examined all 58 flagged lexical pairs and 29 high-frequency openings. The stricter final duplicate check also recognizes a repeated spoken target with a different leading article and a reversed secret pair. Cross-game source reuse stays visible in the inventory.

A second reader additionally checked 549 distinct complete turns in 70 other content-bearing games across 220 game/tier combinations. The two safety findings involved disclosing a real rumor and addressing another player’s therapist. Those slots were retired. Audience findings were checked against their other game mappings. The Questions Only copy review also removed two private scenes that introduced coercive terms or asked for real family details. The corresponding adaptations were checked. No rejected card was automatically reassigned to another rating.

### What changed at the table

- **Bad Answers Only · PG.** “Why do directors shout cut?” became “What should you do after saying “Watch the expert” and discovering you've never used this can opener?” The player invents a wrong answer to an awkward moment. The joke is still theirs to finish.
- **Hot Seat · PG.** “What would a dragon do badly on its first day in retail?” became “How do you celebrate privately when nobody else realizes you just won something?” The new prompt gives the person in the chair a story to tell.
- **Charades · PG-13.** “Reading an elaborate acrostic note and counting the initials” became “Offering your date an arm and getting their coat draped over it” A partner can read the new movement without hearing dialogue or seeing written letters.
- **Questions Only · G.** “A calendar printer and a very punctual beekeeper meet to discuss what happened. The calendar has a new day between Sunday and Monday.” became “Lost and found has one mitten. The penguin wants it for a sleeping bag. A tiny knight needs a shield.” Both roles have a reason to ask for the same item and to challenge the answer.
- **Guess the Secret Rule.** Original example annotations exposed two hidden rules. Revised examples let the observers infer the rule from what passes and fails.
- **Memory Flash and What’s Missing?** The two pools started with the same 60 words. Each now supports ten full six-word rounds. Their final pools have zero words in common.
- **After Dark.** The editorial and audience reviews included all private decks. Rewritten turns can be played fictionally. The tracked edition contains the encrypted archive. The plaintext cards and review notes stay in the owner-only editing workspace.

### Verification and limits

The confirmed playable banks have no exact complete-prompt collisions across audience levels in the catalog comparison. In a separate check of protected text and identifiers, one proposed public clue matched the target of a different private game. It was retired before branch publication. The final similarity pass flagged ten within-game pairs for close reading. Their answers or playable actions differ. One earlier pair was retired because changing the app still elicited the same answers about taking a break from messages.

- The catalog validator decrypted every After Dark deck and reported zero issues. The public and private production banks matched the approved projections for all 80 games. The 257 CSV rows reconcile to the same totals.
- Type checking, lint, all 48 unit tests and the Next.js production build passed. An owner-only recovery test reconstructed the editable private changes from the encrypted archive and the matching base packs.
- All 173 Chromium gameplay and navigation tests passed against the production build. Coverage includes direct routes, starting and replaying games, private handoffs, rating-specific draws, and layouts at 360, 390, 768 and 1,280 pixels.
- All 26 authentication and delivery integration tests passed using the local Supabase provider fixture. The suite checks guest access to all public tiers, server-side denial of R for guests and ineligible accounts, access after email confirmation and adult self-attestation, sign-out and direct deck requests. The build scan checked all 4,304 protected cards against the Git-visible sources and production outputs.
- These were editorial desk rehearsals and automated application tests. There was no live group playtest or measurement of laughs, skip rates or replay. Across the 231 under-target decks there are 6,824 missing slots against the former targets. The smallest current deck is Think Alike at PG with 17 usable rounds. Every under-target count is listed in the CSV and inventory.

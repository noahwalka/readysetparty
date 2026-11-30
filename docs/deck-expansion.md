# Production deck expansion

The catalog grew from **17,709 to 24,533 playable entries** across 80 games. The expansion filled 6,824 open slots in 231 rated decks. Each of the 59 rated games now offers at least 100 entries per rating. Truth or Dare offers **100 truths and 100 dares** in each rating. The 21 original experiences account for 483 entries, including the procedural game Count to 20. [Game inventory](ratings-inventory.md) · [Counts and partitions](deck-overhaul-counts.csv)

## What changed

A playable entry is one complete card in one game and audience. A target with three forbidden clues counts once. A shared premise adapted for two games counts once in each game. The starting counts come from the ledger at commit `65bb9ee`, after the previous release replaced every original slot. [Previous release](deck-overhaul-handoff.md) · [Starting ledger](https://github.com/noahwalka/readysetparty/blob/65bb9ee/docs/deck-overhaul-counts.csv)

| Audience | Before | Added | After |
| --- | ---: | ---: | ---: |
| G · Everyone | 5,075 | 975 | 6,050 |
| PG · Playful | 3,617 | 2,383 | 6,000 |
| PG-13 · Spicy | 4,230 | 1,770 | 6,000 |
| R · After Dark | 4,304 | 1,696 | 6,000 |
| Original experiences | 483 | 0 | 483 |
| **All entries** | **17,709** | **6,824** | **24,533** |

Five G decks already exceeded 100 and kept their existing entries. Forbidden Clues has 103, Forehead Guess 115, One-Word Clues 102, True Story or Fake? 115, and Odd Word Out 115. These 50 additional G entries explain the difference between G and the other audience totals.

Truth or Dare draws separately from its two banks. A player choosing either action gets a full 100-card deck.

| Rating | Truths before | Truths added | Dares before | Dares added | Truths after | Dares after |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| G | 80 | 20 | 74 | 26 | 100 | 100 |
| PG | 73 | 27 | 61 | 39 | 100 | 100 |
| PG-13 | 100 | 0 | 78 | 22 | 100 | 100 |
| R | 95 | 5 | 84 | 16 | 100 | 100 |

## Examples from the new decks

- **Would You Rather, G.** A flat stone plays a different song each time it skips. Throw it straight down and you can hear any one song all the way through. Both choices give the player something to argue for.
- **Rank It, PG-13.** Players put a bold opening line, a flirty comeback and a dignified escape from a failed line in their preferred order. All three work in the same imaginary encounter.
- **Forbidden Letter, PG.** Explain the flour found on a detective's hat without using **M**. “A pie fell off a shelf” and “I ducked under the sieve” are two playable answers.
- **Forbidden Clues, PG.** The target is a loose tooth in a caramel. The referee bars *chew*, *sticky* and *mouth*. “A sweet pulled out a wobbly little molar” leaves the team a way in.
- **Alibi, PG.** Paper fish fall from an umbrella during a costume parade. Witnesses must agree on the handle color, where the largest fish landed and what gathered the strays. Those details give the investigators something concrete to compare.
- **Draw and Guess, PG.** A dog catches a wedding bouquet while the waiting adults grab empty air. A team can recognize the reversal from a few shapes on paper.
- **After Dark.** Editors tested whether the sexual joke was clear as written and whether players could still use the controls safely. A charades scene needed a recognizable nonsexual action to mime. A private-role or interview card needed a fictional answer that participants could supply without disclosing personal experience. [Audience standards](../.agents/skills/party-game-content/references/ratings.md)

## Additions by game

Each rating column shows additions. **Before** and **After** count all playable entries in the game. A zero means the deck already met its target.

| # | Rated game | G added | PG added | PG-13 added | R added | Added | Before | After |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Would You Rather | 23 | 30 | 10 | 10 | 73 | 327 | 400 |
| 2 | Never Have I Ever | 11 | 17 | 12 | 14 | 54 | 346 | 400 |
| 3 | Truth or Dare | 46 | 66 | 22 | 21 | 155 | 645 | 800 |
| 4 | This or That | 8 | 43 | 8 | 19 | 78 | 322 | 400 |
| 5 | Hot Seat | 11 | 61 | 9 | 8 | 89 | 311 | 400 |
| 6 | Unpopular Opinions | 9 | 54 | 8 | 11 | 82 | 318 | 400 |
| 7 | Overrated or Underrated | 6 | 28 | 3 | 4 | 41 | 359 | 400 |
| 8 | Rank It | 3 | 34 | 4 | 4 | 45 | 355 | 400 |
| 9 | Take the Deal? | 14 | 10 | 10 | 7 | 41 | 359 | 400 |
| 10 | One Has to Go | 2 | 43 | 17 | 16 | 78 | 322 | 400 |
| 11 | Defend the Ridiculous | 11 | 11 | 13 | 12 | 47 | 353 | 400 |
| 12 | What Would You Do? | 6 | 10 | 7 | 5 | 28 | 372 | 400 |
| 13 | Most Likely To | 7 | 30 | 31 | 32 | 100 | 300 | 400 |
| 14 | Who Knows Me Best? | 31 | 50 | 27 | 28 | 136 | 264 | 400 |
| 15 | Majority Wins | 6 | 74 | 53 | 51 | 184 | 216 | 400 |
| 16 | Minority Wins | 13 | 40 | 27 | 24 | 104 | 296 | 400 |
| 17 | Think Alike | 33 | 83 | 67 | 72 | 255 | 145 | 400 |
| 18 | Predict My Ranking | 5 | 55 | 31 | 22 | 113 | 287 | 400 |
| 19 | Group Awards | 18 | 35 | 15 | 28 | 96 | 304 | 400 |
| 20 | Draft Your Crew | 11 | 23 | 29 | 15 | 78 | 322 | 400 |
| 21 | Find Common Ground | 12 | 30 | 18 | 30 | 90 | 310 | 400 |
| 22 | Guess the Group Split | 3 | 23 | 38 | 63 | 127 | 273 | 400 |
| 23 | Name Five | 17 | 55 | 24 | 27 | 123 | 277 | 400 |
| 24 | Categories | 21 | 48 | 39 | 27 | 135 | 265 | 400 |
| 31 | Don't Say Yes or No | 59 | 72 | 70 | 66 | 267 | 133 | 400 |
| 32 | Forbidden Letter | 37 | 56 | 55 | 37 | 185 | 215 | 400 |
| 33 | No "Um" Allowed | 48 | 76 | 73 | 65 | 262 | 138 | 400 |
| 34 | Word Bomb | 11 | 49 | 50 | 38 | 148 | 252 | 400 |
| 35 | Charades | 10 | 16 | 48 | 56 | 130 | 270 | 400 |
| 36 | Reverse Charades | 18 | 21 | 46 | 43 | 128 | 272 | 400 |
| 37 | Guess the Word | 3 | 62 | 24 | 26 | 115 | 285 | 400 |
| 38 | Forbidden Clues | 0 | 43 | 37 | 25 | 105 | 298 | 403 |
| 39 | Forehead Guess | 0 | 62 | 29 | 30 | 121 | 294 | 415 |
| 40 | One-Word Clues | 0 | 70 | 62 | 61 | 193 | 209 | 402 |
| 43 | Impression Guess | 8 | 21 | 9 | 12 | 50 | 350 | 400 |
| 44 | Emotion Switch | 8 | 33 | 47 | 12 | 100 | 300 | 400 |
| 45 | Gibberish Interpreter | 32 | 24 | 26 | 20 | 102 | 298 | 400 |
| 46 | Telephone Charades | 5 | 18 | 53 | 62 | 138 | 262 | 400 |
| 47 | Bad Answers Only | 11 | 74 | 11 | 11 | 107 | 293 | 400 |
| 48 | Finish the Sentence | 1 | 44 | 5 | 2 | 52 | 348 | 400 |
| 49 | Pitch This | 21 | 28 | 22 | 24 | 95 | 305 | 400 |
| 50 | Excuse Me! | 65 | 60 | 64 | 76 | 265 | 135 | 400 |
| 51 | Fake Movie Trailer | 43 | 37 | 25 | 30 | 135 | 265 | 400 |
| 52 | Instant Expert | 40 | 37 | 41 | 33 | 151 | 249 | 400 |
| 53 | One-Word Story | 28 | 33 | 34 | 34 | 129 | 271 | 400 |
| 54 | Story Curveball | 29 | 32 | 29 | 21 | 111 | 289 | 400 |
| 55 | Questions Only | 54 | 49 | 50 | 51 | 204 | 196 | 400 |
| 56 | Forbidden-Word Interview | 19 | 25 | 20 | 18 | 82 | 318 | 400 |
| 58 | Don't Laugh | 17 | 9 | 3 | 7 | 36 | 364 | 400 |
| 59 | Two Truths and a Lie | 2 | 9 | 10 | 3 | 24 | 376 | 400 |
| 60 | True Story or Fake? | 0 | 11 | 13 | 16 | 40 | 375 | 415 |
| 61 | Word Imposter | 1 | 43 | 26 | 13 | 83 | 317 | 400 |
| 62 | Odd Word Out | 0 | 26 | 25 | 26 | 77 | 338 | 415 |
| 64 | Secret Missions | 21 | 38 | 40 | 31 | 130 | 270 | 400 |
| 65 | Who Wrote It? | 7 | 48 | 23 | 13 | 91 | 309 | 400 |
| 66 | Alibi | 8 | 29 | 13 | 9 | 59 | 341 | 400 |
| 75 | 20 Questions | 6 | 54 | 49 | 47 | 156 | 244 | 400 |
| 76 | Telephone | 26 | 54 | 53 | 58 | 191 | 209 | 400 |
| 77 | Draw and Guess | 10 | 67 | 63 | 70 | 210 | 190 | 400 |
| | **Rated subtotal** | **975** | **2,383** | **1,770** | **1,696** | **6,824** | **17,226** | **24,050** |

## Original game experiences

These games have one experience each. In Count to 20 the group supplies the numbers aloud. The other 20 games use the following authored banks.

| # | Game | Playable entries |
| ---: | --- | ---: |
| 25 | Letter Categories | 20 |
| 26 | Alphabet Race | 20 |
| 27 | Last-Letter Chain | 20 |
| 28 | Rhyme Round | 20 |
| 29 | Word Association | 20 |
| 30 | Opposite Attack | 20 |
| 41 | Sound Effects Only | 20 |
| 42 | Hum the Tune | 22 |
| 57 | Tongue-Twister Showdown | 20 |
| 63 | Guess the Secret Rule | 21 |
| 67 | Party Trivia | 20 |
| 68 | True or False | 20 |
| 69 | Closest Guess Wins | 20 |
| 70 | Higher or Lower | 20 |
| 71 | Emoji Puzzles | 20 |
| 72 | Riddle Race | 20 |
| 73 | Memory Flash | 60 |
| 74 | What's Missing? | 60 |
| 78 | Back-to-Back Drawing | 20 |
| 79 | Count to 20 | 0 |
| 80 | Memory Chain | 20 |
| | **Original subtotal** | **483** |

## Editorial checks

The 231 expansion packets contained 8,322 distinct draft IDs for 6,824 slots. A final comparison against the live decks led to 39 substitutions in the new slots. For example, a second mystery about a window on the moon gave way to a trailer about a sidewalk turning to velvet. A duplicate fake fly in an ice cube gave way to a picnic blanket folded up with the sandwiches still inside. All 17,709 earlier cards retained their complete playable fields, relative order and approval fingerprints.

Writers supplied alternatives for each open slot. Another reader assessed the actual turn for entertainment, originality, clarity, relatability, interaction and mechanics. Selection required at least 7 on every axis, a total of at least 48 out of 60, an audience match and a safety pass. After Dark cards required a separate intensity decision. The batch checker also validates the fields that the game reads. The tracked ledger records card and review fingerprints. [Review rules](../.agents/skills/party-game-content/references/review.md) · [Slot ledger](deck-overhaul-slots.json)

For example, the 185 new Forbidden Letter cards each had two complete replies checked for the banned letter. Editors traced 112 new Word Bomb cards to new Categories prompts in the same audience and rehearsed them on the continuously running fuse. Acting reviewers checked two distinct roles in Reverse Charades and followed the movement through successive silent handoffs in Telephone Charades. These checks are editorial rehearsals. A live group session is still needed to measure laughter, hesitation, skips or replay choices. [Human playtest plan](../.agents/skills/party-game-content/references/playtest.md)

## Release verification

- The production catalog validator found zero issues across 80 games and 24,533 entries. The slot ledger verified 24,533 approvals and zero pending rows. Comparing the assembled catalog with the 17,709-card checkpoint confirmed the original cards remained intact and all 6,824 new IDs were unique.
- TypeScript, ESLint, the Next.js production build, all 46 unit tests and all 184 Playwright tests passed. The production build generated all 96 static pages.
- Anonymous production API requests returned 257 supported decks and matched all 24,533 cards to their expected game, rating and playable fields. All 63 unavailable game/rating pairs and five additional malformed or unknown requests returned errors without cards. The public-build scan checked all 6,000 After Dark fingerprints against 531 browser assets and prerendered responses and found zero matches.
- Additional Chromium checks started, finished and replayed every one of the 236 rated game/audience combinations at mobile or desktop widths. Each session requested only its selected game and rating. For nine social games, the browser also drew each card to exhaustion and reshuffled all four decks per game, covering 3,600 distinct draws across 36 sessions.

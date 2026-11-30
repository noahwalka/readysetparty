# Production deck overhaul · review handoff

The expansion following this release brought the catalog to 24,533 entries. The tables below preserve the previous release at `65bb9ee`. [Current expansion and verification](deck-expansion.md)

At this checkpoint, all 17,709 playable entries had a reviewed replacement on `content/deck-overhaul`. The release covers the 59 four-rating games and all 20 games with a single authored bank. Count to 20 is the 80th game and runs procedurally. Starting and final counts match in every game, rating and engine partition. The comparison with `main` at `1dda440` found zero unchanged normalized playable entries and no added or removed slot IDs. [Replacement release counts and partitions](https://github.com/noahwalka/readysetparty/blob/65bb9ee/docs/deck-overhaul-counts.csv) · [Current slot ledger](deck-overhaul-slots.json)

## Counts

| Audience | Starting | Retained | Replaced | Added | Final | Shortfall to expansion targets |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| G | 5,075 | 0 | 5,075 | 0 | 5,075 | 975 |
| PG | 3,617 | 0 | 3,617 | 0 | 3,617 | 2,383 |
| PG-13 | 4,230 | 0 | 4,230 | 0 | 4,230 | 1,770 |
| R | 4,304 | 0 | 4,304 | 0 | 4,304 | 1,696 |
| Unrated | 483 | 0 | 483 | 0 | 483 | 0 |
| **Total** | **17,709** | **0** | **17,709** | **0** | **17,709** | **6,824** |

Each number below counts a playable mapping. A common premise can supply different games. The catalog at this checkpoint had 14,330 distinct source IDs. For all 257 game/audience combinations, the CSV records the starting bank, replacements, additions, removals, final counts and target gap. Truth or Dare keeps separate truth and dare banks in every tier. [Checkpoint count detail](https://github.com/noahwalka/readysetparty/blob/65bb9ee/docs/deck-overhaul-counts.csv)

| Game | G | PG | PG-13 | R | Unrated | Original → final | Replaced since `6f37f47` |
| --- | ---: | ---: | ---: | ---: | ---: | --- | ---: |
| Would You Rather | 77 | 70 | 90 | 90 | — | 327 → 327 | 0 |
| Never Have I Ever | 89 | 83 | 88 | 86 | — | 346 → 346 | 0 |
| Truth or Dare | 154 | 134 | 178 | 179 | — | 645 → 645 | 0 |
| This or That | 92 | 57 | 92 | 81 | — | 322 → 322 | 0 |
| Hot Seat | 89 | 39 | 91 | 92 | — | 311 → 311 | 0 |
| Unpopular Opinions | 91 | 46 | 92 | 89 | — | 318 → 318 | 0 |
| Overrated or Underrated | 94 | 72 | 97 | 96 | — | 359 → 359 | 0 |
| Rank It | 97 | 66 | 96 | 96 | — | 355 → 355 | 0 |
| Take the Deal? | 86 | 90 | 90 | 93 | — | 359 → 359 | 0 |
| One Has to Go | 98 | 57 | 83 | 84 | — | 322 → 322 | 0 |
| Defend the Ridiculous | 89 | 89 | 87 | 88 | — | 353 → 353 | 0 |
| What Would You Do? | 94 | 90 | 93 | 95 | — | 372 → 372 | 0 |
| Most Likely To | 93 | 70 | 69 | 68 | — | 300 → 300 | 0 |
| Who Knows Me Best? | 69 | 50 | 73 | 72 | — | 264 → 264 | 0 |
| Majority Wins | 94 | 26 | 47 | 49 | — | 216 → 216 | 0 |
| Minority Wins | 87 | 60 | 73 | 76 | — | 296 → 296 | 0 |
| Think Alike | 67 | 17 | 33 | 28 | — | 145 → 145 | 0 |
| Predict My Ranking | 95 | 45 | 69 | 78 | — | 287 → 287 | 0 |
| Group Awards | 82 | 65 | 85 | 72 | — | 304 → 304 | 0 |
| Draft Your Crew | 89 | 77 | 71 | 85 | — | 322 → 322 | 0 |
| Find Common Ground | 88 | 70 | 82 | 70 | — | 310 → 310 | 0 |
| Guess the Group Split | 97 | 77 | 62 | 37 | — | 273 → 273 | 0 |
| Name Five | 83 | 45 | 76 | 73 | — | 277 → 277 | 0 |
| Categories | 79 | 52 | 61 | 73 | — | 265 → 265 | 0 |
| Letter Categories | — | — | — | — | 20 | 20 → 20 | 0 |
| Alphabet Race | — | — | — | — | 20 | 20 → 20 | 0 |
| Last-Letter Chain | — | — | — | — | 20 | 20 → 20 | 0 |
| Rhyme Round | — | — | — | — | 20 | 20 → 20 | 0 |
| Word Association | — | — | — | — | 20 | 20 → 20 | 0 |
| Opposite Attack | — | — | — | — | 20 | 20 → 20 | 0 |
| Don't Say Yes or No | 41 | 28 | 30 | 34 | — | 133 → 133 | 0 |
| Forbidden Letter | 63 | 44 | 45 | 63 | — | 215 → 215 | 0 |
| No "Um" Allowed | 52 | 24 | 27 | 35 | — | 138 → 138 | 0 |
| Word Bomb | 89 | 51 | 50 | 62 | — | 252 → 252 | 0 |
| Charades | 90 | 84 | 52 | 44 | — | 270 → 270 | 0 |
| Reverse Charades | 82 | 79 | 54 | 57 | — | 272 → 272 | 0 |
| Guess the Word | 97 | 38 | 76 | 74 | — | 285 → 285 | 0 |
| Forbidden Clues | 103 | 57 | 63 | 75 | — | 298 → 298 | 0 |
| Forehead Guess | 115 | 38 | 71 | 70 | — | 294 → 294 | 0 |
| One-Word Clues | 102 | 30 | 38 | 39 | — | 209 → 209 | 0 |
| Sound Effects Only | — | — | — | — | 20 | 20 → 20 | 0 |
| Hum the Tune | — | — | — | — | 22 | 22 → 22 | 0 |
| Impression Guess | 92 | 79 | 91 | 88 | — | 350 → 350 | 88 |
| Emotion Switch | 92 | 67 | 53 | 88 | — | 300 → 300 | 300 |
| Gibberish Interpreter | 68 | 76 | 74 | 80 | — | 298 → 298 | 298 |
| Telephone Charades | 95 | 82 | 47 | 38 | — | 262 → 262 | 0 |
| Bad Answers Only | 89 | 26 | 89 | 89 | — | 293 → 293 | 0 |
| Finish the Sentence | 99 | 56 | 95 | 98 | — | 348 → 348 | 348 |
| Pitch This | 79 | 72 | 78 | 76 | — | 305 → 305 | 305 |
| Excuse Me! | 35 | 40 | 36 | 24 | — | 135 → 135 | 0 |
| Fake Movie Trailer | 57 | 63 | 75 | 70 | — | 265 → 265 | 265 |
| Instant Expert | 60 | 63 | 59 | 67 | — | 249 → 249 | 249 |
| One-Word Story | 72 | 67 | 66 | 66 | — | 271 → 271 | 271 |
| Story Curveball | 71 | 68 | 71 | 79 | — | 289 → 289 | 289 |
| Questions Only | 46 | 51 | 50 | 49 | — | 196 → 196 | 196 |
| Forbidden-Word Interview | 81 | 75 | 80 | 82 | — | 318 → 318 | 318 |
| Tongue-Twister Showdown | — | — | — | — | 20 | 20 → 20 | 0 |
| Don't Laugh | 83 | 91 | 97 | 93 | — | 364 → 364 | 364 |
| Two Truths and a Lie | 98 | 91 | 90 | 97 | — | 376 → 376 | 376 |
| True Story or Fake? | 115 | 89 | 87 | 84 | — | 375 → 375 | 375 |
| Word Imposter | 99 | 57 | 74 | 87 | — | 317 → 317 | 317 |
| Odd Word Out | 115 | 74 | 75 | 74 | — | 338 → 338 | 0 |
| Guess the Secret Rule | — | — | — | — | 21 | 21 → 21 | 0 |
| Secret Missions | 79 | 62 | 60 | 69 | — | 270 → 270 | 270 |
| Who Wrote It? | 93 | 52 | 77 | 87 | — | 309 → 309 | 309 |
| Alibi | 92 | 71 | 87 | 91 | — | 341 → 341 | 341 |
| Party Trivia | — | — | — | — | 20 | 20 → 20 | 0 |
| True or False | — | — | — | — | 20 | 20 → 20 | 0 |
| Closest Guess Wins | — | — | — | — | 20 | 20 → 20 | 0 |
| Higher or Lower | — | — | — | — | 20 | 20 → 20 | 0 |
| Emoji Puzzles | — | — | — | — | 20 | 20 → 20 | 0 |
| Riddle Race | — | — | — | — | 20 | 20 → 20 | 0 |
| Memory Flash | — | — | — | — | 60 | 60 → 60 | 0 |
| What's Missing? | — | — | — | — | 60 | 60 → 60 | 0 |
| 20 Questions | 94 | 46 | 51 | 53 | — | 244 → 244 | 244 |
| Telephone | 74 | 46 | 47 | 42 | — | 209 → 209 | 209 |
| Draw and Guess | 90 | 33 | 37 | 30 | — | 190 → 190 | 0 |
| Back-to-Back Drawing | — | — | — | — | 20 | 20 → 20 | 0 |
| Count to 20 | — | — | — | — | 0 | 0 → 0 | 0 |
| Memory Chain | — | — | — | — | 20 | 20 → 20 | 0 |

## Editorial review

The resumed work began at the verified `6f37f47` ledger with 11,977 completed slots. Writers and independent reviewers finished the remaining 5,732 slots across 20 games in 77 game/rating commissions. The signed packets account for 6,859 candidate records, including superseded drafts and eligible reserves. Game-specific rehearsals tested actions such as inferring a target from yes/no answers, sustaining an improvised lecture and disguising authorship in private votes. The batch checker validated the selected fields and rating decisions before the ledger recorded their hashes. [Earlier batches and editorial decisions](deck-overhaul-progress.md)

Gibberish Interpreter and Story Curveball still share all 203 corresponding scene texts, with 25 in G, 56 in PG, 55 in PG-13 and 67 in R. Reviewers tested each scene both as something to interpret and as a twist that changes an existing story. The corresponding One-Word Story stems leave a grammatical opening for the next player. Reviewers also matched 353 True Story or Fake topics to their Two Truths and a Lie sources. For Telephone, a second review realigned 164 whisperable lines with their Don’t Laugh donor jokes. Eight short donor lines worked verbatim in both games.

After integration, a comparison of wording within each of the 20 resumed games identified prompts with overlapping vocabulary. Four previously approved slots received independently reviewed reserves. For example, 20 Questions once had both a grapefruit and a grapefruit spoon. The spoon slot now uses a foghorn, which gives players a different path through material, location and function.

### Examples from the resumed decks

- **Forbidden-Word Interview, G.** “Running a bakery” became “The crow who returns lost change.” The guest explains how it finds an owner and what it charges while avoiding “coin,” “shiny” and “beak.”
- **Story Curveball, PG.** A celebrity originally signed the sandwich instead of the guest book. Now a collector makes an offer for the autograph while someone is already chewing. The next storyteller has a decision to make.
- **Fake Movie Trailer, PG-13.** “Reserved for Someone Cool” became “My Date Saved the Good Seat for My Jacket.” The restaurant-romance genre gives the performer a location, two characters and a slight worth narrating.
- **Impression Guess, R.** A matchmaker recalling introductions became a therapist counseling an enchanted sex cushion. Players can suggest the role with a reassuring voice and a pretend consultation.
- **After Dark cuts.** A spicy passport-photo setup failed the intensity check because its joke worked as ordinary portrait comedy. A second erotic tasting lecture about edible underwear had sufficient intensity, but duplicated a lecture already selected. Both drafts stayed out.

## Verification at the replacement checkpoint

Release checks and browser results are recorded in the [progress report](deck-overhaul-progress.md#final-release-verification). The game routes, interface and account-free selection flow continue to use the existing implementation. The server delivers R when players explicitly choose that rating.

The count-preserving overhaul ended with 6,824 open slots across 231 rated decks. At that point the truth/dare counts were 80/74 in G, 73/61 in PG, 100/78 in PG-13 and 95/84 in R. Editorial rehearsals and automated playthroughs provide no measurement of real group laughter or replay appeal. Human group playtesting remains outstanding.

## Review branch

The replacement review compared `content/deck-overhaul` with `main`. Commit `65bb9ee` records the completed replacement release. These commands check a local checkout against its tracked ledger.

```sh
npm ci
npx tsx scripts/deck-overhaul-progress.ts
npm run validate
```

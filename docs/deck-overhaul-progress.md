# Production deck overhaul progress

**INCOMPLETE.** The work on `content/deck-overhaul` starts from `origin/main` at `1dda440`. The baseline validator counted 80 games, 59 rated games, 1,811 underlying pack entries and 17,709 playable mappings. The count summary covers all 257 game and audience combinations, including Count to 20, which runs without an authored deck. [Counts and partitions](deck-overhaul-counts.csv)

The slot ledger is the authoritative inventory. It names every pending slot and records the batch, SHA-256 of the integrated card, and SHA-256 of the selected review record for each approval. The first 801 approvals were reconstructed from the five saved review packets and matched to the assembled catalog. Later batches were recorded when integrated. The verifier fails if an approved card drifts or if a deck loses or gains a slot. [Slot ledger](deck-overhaul-slots.json)

Run from the repository root after each integration. Run the existing content batch checker before integrating the packet. The approval command takes the reviewed packet from the private editorial workspace.

```sh
npx tsx scripts/deck-overhaul-progress.ts --record BATCH PATH_TO_REVIEWED_PACKET
npx tsx scripts/deck-overhaul-progress.ts
npm run validate
```

Next continue Draft Your Crew PG and higher tiers. Continue Who Knows Me Best? After Dark, and Group Awards PG-13 and After Dark. Continue the remaining G portions of Predict My Ranking, Find Common Ground, and Guess the Group Split, then cover their other ratings. Use the playable catalog projection for overlap and shared-source comparisons and take the exact pending IDs from the slot ledger. Keep writer, mechanics and audience records in the private editorial workspace. Run the batch checker before integration and update the ledger and count table after validation. [Content-writing skill](../.agents/skills/party-game-content/SKILL.md)

A playable mapping is one card in one game and audience. A source ID is the explicit `sourceId` or the card's stable ID when it has no explicit shared source. The baseline has 13,247 distinct active source IDs and 16,071 normalized complete card structures. The catalog snapshots count the same shared source separately in each game where it is played.

| Starting deck audience | Playable mappings | Distinct source IDs within audience |
| --- | ---: | ---: |
| G | 5,075 | 3,865 |
| PG | 3,617 | 2,607 |
| PG-13 | 4,230 | 3,117 |
| R | 4,304 | 3,175 |
| Unrated | 483 | 483 |

## Production batches

| Batch | Commissioned slots | Replaced | Eligible reserves | Rejected |
| --- | ---: | ---: | ---: | ---: |
| Four rated games and two original word games | 124 | 122 | 20 | 54 |
| Five original decks | 100 | 100 | 22 | 21 |
| Two complete PG decks and four original decks | 122 | 122 | 21 | 20 |
| Nine original decks and the remaining Bad Answers Only PG slots | 283 | 283 | 42 | 43 |
| Hot Seat PG and four Excuse Me tiers | 174 | 174 | 7 | 109 |
| Think Alike, No “Um” Allowed G and PG-13, and Majority Wins PG | 233 | 233 | 25 | 64 |
| No “Um” Allowed R | 35 | 35 | 3 | 32 |
| Don’t Say Yes or No and Draw and Guess PG and R | 196 | 196 | 13 | 75 |
| Draw and Guess G and PG-13 | 127 | 127 | 11 | 44 |
| One-Word Clues PG | 30 | 30 | 8 | 16 |
| Forbidden Letter PG | 44 | 44 | 12 | 17 |
| Forbidden Letter PG-13 | 45 | 45 | 3 | 7 |
| One-Word Clues PG-13 | 38 | 38 | 2 | 13 |
| Forbidden Letter G | 63 | 63 | 22 | 2 |
| One-Word Clues R | 39 | 39 | 1 | 31 |
| One-Word Clues G | 102 | 102 | 24 | 3 |
| Forbidden Letter R | 63 | 63 | 9 | 45 |
| Name Five PG | 45 | 45 | 2 | 24 |
| Name Five G | 83 | 83 | 21 | 12 |
| Name Five PG-13 | 76 | 76 | 8 | 38 |
| First 20 Name Five R slots | 20 | 20 | 2 | 10 |
| Next 26 Name Five R slots | 26 | 26 | 0 | 28 |
| Word Bomb PG | 51 | 51 | 0 | 20 |
| Categories PG | 52 | 52 | 3 | 32 |
| First 40 Categories G slots | 40 | 40 | 3 | 9 |
| Final 27 Name Five R slots | 27 | 27 | 0 | 46 |
| Remaining 39 Categories G slots | 39 | 39 | 10 | 4 |
| First 45 Word Bomb G slots | 45 | 45 | 3 | 12 |
| Categories PG-13 | 61 | 61 | 8 | 22 |
| Remaining 44 Word Bomb G slots | 44 | 44 | 5 | 10 |
| Word Bomb PG-13 | 50 | 50 | 3 | 40 |
| First 49 Categories R slots | 49 | 49 | 9 | 26 |
| First 28 pending Bad Answers Only G slots | 28 | 28 | 9 | 3 |
| First 31 Word Bomb R slots | 31 | 31 | 1 | 26 |
| Next 28 pending Bad Answers Only G slots | 28 | 28 | 5 | 11 |
| Final 24 Categories R slots | 24 | 24 | 2 | 39 |
| Final 28 pending Bad Answers Only G slots | 28 | 28 | 11 | 11 |
| First 26 pending Would You Rather G slots | 26 | 26 | 4 | 12 |
| Final 31 Word Bomb R slots | 31 | 31 | 4 | 34 |
| Next 24 pending Would You Rather G slots | 24 | 24 | 13 | 3 |
| Initial Bad Answers Only PG-13 review | 28 | 26 | 0 | 16 |
| Two remaining slots in the first Bad Answers Only PG-13 commission | 2 | 2 | 2 | 1 |
| Final 22 pending Would You Rather G slots | 22 | 22 | 13 | 3 |
| Middle 28 Bad Answers Only PG-13 slots | 28 | 28 | 6 | 10 |
| Final Bad Answers Only PG-13 and first 33 Would You Rather PG slots | 62 | 62 | 22 | 40 |
| Final 32 Would You Rather PG slots | 32 | 32 | 1 | 60 |
| First 28 Bad Answers Only After Dark slots | 28 | 28 | 0 | 52 |
| Final 29 Would You Rather PG-13 Imaginary slots | 29 | 29 | 1 | 20 |
| Middle 28 Bad Answers Only After Dark slots | 28 | 28 | 1 | 28 |
| First 29 Most Likely To G slots | 29 | 29 | 4 | 11 |
| Final Bad Answers Only After Dark and remaining Would You Rather PG-13 slots | 84 | 84 | 14 | 162 |
| Middle 29 Most Likely To G slots | 29 | 29 | 0 | 15 |
| First 31 Most Likely To PG and middle 28 Would You Rather After Dark slots | 59 | 59 | 7 | 36 |
| First 28 Would You Rather After Dark slots | 28 | 28 | 0 | 54 |
| Final 30 Most Likely To G slots | 30 | 30 | 3 | 15 |
| Final Would You Rather After Dark, first Truth or Dare G, and first Most Likely To PG-13 slots | 93 | 93 | 21 | 54 |
| First 31 Most Likely To After Dark slots | 31 | 31 | 2 | 15 |
| Second 17 Truths and 17 Dares for Truth or Dare G | 34 | 34 | 12 | 32 |
| Final 34 Most Likely To PG slots | 34 | 34 | 11 | 29 |
| Final 34 Most Likely To PG-13 slots | 34 | 34 | 12 | 25 |
| Final 33 Most Likely To After Dark slots | 33 | 33 | 6 | 33 |
| First 17 Truths and 17 Dares for Truth or Dare PG | 34 | 34 | 12 | 44 |
| Third 20 Truths and 20 Dares for Truth or Dare G | 40 | 40 | 10 | 31 |
| Two reviewed G Truth question-form corrections | 2 | 0 | 0 | 2 |
| Final 17 G Dares and first 29 Minority Wins G ballots | 46 | 46 | 8 | 19 |
| Final 23 G Truths and next 29 Minority Wins G ballots | 52 | 52 | 19 | 8 |
| First 24 PG-13 Truths and final PG Dare commission | 44 | 44 | 7 | 22 |
| Middle 21 PG Dares | 21 | 21 | 3 | 26 |
| Middle PG Truths and first 22 After Dark Truths | 49 | 49 | 11 | 47 |
| First 24 PG-13 Dares | 24 | 24 | 6 | 33 |
| Second 24 PG-13 Truths | 24 | 24 | 4 | 13 |
| Final Minority Wins G ballots and final PG Truths | 55 | 55 | 20 | 13 |
| Second PG-13 Dares, After Dark Truths and Dares, and first Minority Wins PG ballots | 99 | 99 | 22 | 59 |
| Third PG-13 Truths | 25 | 25 | 1 | 17 |
| Second After Dark Dares, final PG-13 Dares and first Never Have I Ever G | 75 | 75 | 20 | 33 |
| Third After Dark Truths | 23 | 23 | 4 | 13 |
| Final PG-13 Truths and second Never Have I Ever G | 54 | 54 | 12 | 23 |
| Final Minority Wins PG ballots and final After Dark Truths | 54 | 54 | 10 | 26 |
| Third After Dark Dares and final Never Have I Ever G | 50 | 50 | 16 | 20 |
| First Minority Wins PG-13 ballots | 25 | 25 | 1 | 37 |
| First Never Have I Ever PG | 28 | 28 | 2 | 24 |
| Final After Dark Dares and first This or That G | 50 | 50 | 12 | 24 |
| First After Dark Minority Wins, middle This or That G and final Never Have I Ever PG commission | 83 | 83 | 33 | 24 |
| Middle Never Have I Ever PG and first This or That PG | 57 | 57 | 12 | 72 |
| Final This or That G choices | 31 | 31 | 12 | 8 |
| First Never Have I Ever PG-13 and second Minority Wins PG-13 | 53 | 53 | 16 | 70 |
| Middle Never Have I Ever PG-13 | 30 | 30 | 5 | 23 |
| Final Never Have I Ever PG-13 | 29 | 29 | 3 | 17 |
| Final This or That PG choices | 28 | 28 | 4 | 37 |
| Middle After Dark Minority Wins ballots | 25 | 25 | 3 | 28 |
| Middle Never Have I Ever After Dark | 29 | 29 | 1 | 21 |
| Final Minority Wins PG-13 ballots | 24 | 24 | 4 | 37 |
| First This or That PG-13 choices | 31 | 31 | 11 | 11 |
| First Never Have I Ever After Dark | 29 | 29 | 1 | 31 |
| First Hot Seat G questions | 31 | 31 | 7 | 15 |
| Final Minority Wins After Dark ballots | 26 | 26 | 5 | 47 |
| Final Never Have I Ever After Dark | 28 | 28 | 4 | 36 |
| Complete Hot Seat G, middle This or That PG-13 and first After Dark choices | 116 | 116 | 38 | 70 |
| First Hot Seat PG-13 questions | 31 | 31 | 12 | 10 |
| Middle This or That After Dark choices | 27 | 27 | 5 | 33 |
| Final This or That PG-13 choices | 30 | 30 | 1 | 21 |
| Middle Hot Seat PG-13 questions | 30 | 30 | 8 | 14 |
| First Hot Seat After Dark questions | 31 | 31 | 8 | 34 |
| Final Hot Seat PG-13 and This or That After Dark choices | 57 | 57 | 9 | 49 |
| First Unpopular Opinions G and Majority Wins G | 62 | 62 | 32 | 12 |
| Middle Hot Seat After Dark questions | 31 | 31 | 16 | 6 |
| First Overrated or Underrated G topics | 31 | 31 | 18 | 4 |
| Middle Majority Wins G ballots | 31 | 31 | 15 | 7 |
| Complete Unpopular Opinions G | 60 | 60 | 38 | 6 |
| Final Hot Seat After Dark and Majority Wins G | 62 | 62 | 24 | 32 |
| First Rank It G, middle Overrated or Underrated G and first Unpopular Opinions PG | 85 | 85 | 33 | 29 |
| Final Overrated or Underrated G topics | 32 | 32 | 20 | 2 |
| Final Unpopular Opinions PG debates | 23 | 23 | 4 | 14 |
| Complete Rank It G | 66 | 66 | 11 | 33 |
| First Unpopular Opinions PG-13 debates | 31 | 31 | 1 | 21 |
| First Overrated or Underrated PG topics | 36 | 36 | 7 | 15 |
| First Take the Deal G bargains | 29 | 29 | 4 | 18 |
| First Rank It PG lists | 33 | 33 | 0 | 22 |
| Final Overrated or Underrated PG topics | 36 | 36 | 9 | 13 |
| Final Rank It PG lists | 33 | 33 | 8 | 32 |
| Middle Unpopular Opinions PG-13 debates | 31 | 31 | 7 | 25 |
| Middle Take the Deal G bargains | 28 | 28 | 6 | 34 |
| Final Unpopular Opinions PG-13 debates | 30 | 30 | 4 | 18 |
| Final Take the Deal G bargains | 29 | 29 | 9 | 13 |
| First Majority Wins PG-13 ballots | 24 | 24 | 1 | 19 |
| Final Majority Wins PG-13 ballots | 23 | 23 | 7 | 13 |
| First Unpopular Opinions After Dark debates | 30 | 30 | 2 | 20 |
| First Overrated or Underrated PG-13 topics | 33 | 33 | 3 | 19 |
| Final Majority Wins After Dark ballots | 24 | 24 | 3 | 19 |
| Final Unpopular Opinions After Dark debates | 29 | 29 | 4 | 18 |
| First Rank It PG-13 lists | 40 | 40 | 3 | 24 |
| First Majority Wins After Dark ballots | 25 | 25 | 6 | 40 |
| Middle Overrated or Underrated PG-13 topics | 32 | 32 | 4 | 18 |
| Middle Unpopular Opinions After Dark debates | 30 | 30 | 4 | 30 |
| First One Has to Go G groups | 40 | 40 | 17 | 10 |
| First Take the Deal PG bargains | 40 | 40 | 1 | 67 |
| Middle One Has to Go G groups | 29 | 29 | 15 | 7 |
| Middle Rank It PG-13 lists | 28 | 28 | 13 | 10 |
| Final One Has to Go G groups | 29 | 29 | 13 | 9 |
| Middle Take the Deal PG bargains | 25 | 25 | 7 | 48 |
| Final Overrated or Underrated PG-13 topics | 32 | 32 | 9 | 13 |
| First Take the Deal PG-13 bargains | 30 | 30 | 10 | 30 |
| Final Rank It PG-13 lists | 28 | 28 | 4 | 19 |
| First One Has to Go PG groups | 30 | 30 | 13 | 9 |
| Final Take the Deal PG bargains | 25 | 25 | 2 | 37 |
| First Defend the Ridiculous G claims | 33 | 33 | 12 | 10 |
| Middle Take the Deal PG-13 bargains | 30 | 30 | 3 | 19 |
| First Rank It After Dark lists | 35 | 35 | 7 | 17 |
| First Overrated or Underrated After Dark topics | 34 | 34 | 0 | 24 |
| Final One Has to Go PG groups | 27 | 27 | 9 | 13 |
| Middle Defend the Ridiculous G claims | 28 | 28 | 11 | 11 |
| Final Defend the Ridiculous G claims | 28 | 28 | 13 | 9 |
| Final Take the Deal PG-13 bargains | 30 | 30 | 4 | 19 |
| Middle Rank It After Dark lists | 30 | 30 | 7 | 17 |
| First One Has to Go PG-13 groups | 32 | 32 | 15 | 7 |
| Middle Overrated or Underrated After Dark topics | 31 | 31 | 6 | 18 |
| First Defend the Ridiculous PG claims | 32 | 32 | 8 | 26 |
| First Take the Deal After Dark bargains | 32 | 32 | 4 | 44 |
| Middle Defend the Ridiculous PG claims | 29 | 29 | 9 | 13 |
| Final Rank It After Dark lists | 31 | 31 | 4 | 54 |
| Middle One Has to Go PG-13 groups | 26 | 26 | 7 | 15 |
| Final Defend the Ridiculous PG claims | 28 | 28 | 12 | 10 |
| Final Overrated or Underrated After Dark topics | 31 | 31 | 10 | 36 |
| First What Would You Do? G situations | 32 | 32 | 5 | 17 |
| Middle Take the Deal After Dark bargains | 31 | 31 | 2 | 50 |
| Final Take the Deal After Dark bargains | 30 | 30 | 7 | 29 |
| First Defend the Ridiculous PG-13 claims | 30 | 30 | 3 | 27 |
| Middle What Would You Do? G situations | 31 | 31 | 16 | 6 |
| Middle Defend the Ridiculous PG-13 claims | 29 | 29 | 10 | 12 |
| Final One Has to Go PG-13 groups | 25 | 25 | 4 | 18 |
| Final What Would You Do? G situations | 31 | 31 | 16 | 6 |
| First What Would You Do? PG situations | 31 | 31 | 14 | 8 |
| Final Defend the Ridiculous PG-13 claims | 28 | 28 | 3 | 19 |
| Middle What Would You Do? PG situations | 29 | 29 | 13 | 9 |
| Final What Would You Do? PG situations | 30 | 30 | 15 | 7 |
| First What Would You Do? PG-13 situations | 31 | 31 | 4 | 18 |
| First Defend the Ridiculous After Dark claims | 30 | 30 | 11 | 49 |
| First One Has to Go After Dark groups | 31 | 31 | 3 | 88 |
| Middle What Would You Do? PG-13 situations | 31 | 31 | 7 | 27 |
| First Who Knows Me Best? G questions | 35 | 35 | 11 | 13 |
| Final What Would You Do? PG-13 situations | 31 | 31 | 0 | 22 |
| First What Would You Do? After Dark situations | 32 | 32 | 0 | 24 |
| Final Who Knows Me Best? G questions | 34 | 34 | 19 | 5 |
| First Group Awards G honors | 30 | 30 | 10 | 24 |
| Middle Defend the Ridiculous After Dark claims | 29 | 29 | 4 | 48 |
| Middle What Would You Do? After Dark situations | 31 | 31 | 2 | 37 |
| First Who Knows Me Best? PG questions | 26 | 26 | 8 | 14 |
| Middle Group Awards G honors | 26 | 26 | 11 | 11 |
| Final Who Knows Me Best? PG questions | 24 | 24 | 10 | 12 |
| Final Group Awards G honors | 26 | 26 | 12 | 10 |
| Final Defend the Ridiculous After Dark claims | 29 | 29 | 3 | 28 |
| First Draft Your Crew G missions | 30 | 30 | 9 | 13 |
| First Who Knows Me Best? PG-13 questions | 26 | 26 | 3 | 19 |
| Final What Would You Do? After Dark situations | 32 | 32 | 5 | 43 |
| First Group Awards PG honors | 26 | 26 | 0 | 22 |
| Middle Draft Your Crew G missions | 30 | 30 | 17 | 5 |
| Middle One Has to Go After Dark groups | 27 | 27 | 0 | 124 |
| Final Draft Your Crew G missions | 29 | 29 | 16 | 6 |
| Middle Group Awards PG honors | 21 | 21 | 13 | 9 |
| Final One Has to Go After Dark groups | 26 | 26 | 0 | 34 |
| Middle Who Knows Me Best? PG-13 questions | 24 | 24 | 2 | 26 |
| First Find Common Ground G topics | 30 | 30 | 15 | 7 |
| First Guess the Group Split G questions | 30 | 30 | 20 | 2 |
| First Predict My Ranking G lists | 30 | 30 | 19 | 4 |
| Final Group Awards PG honors | 18 | 18 | 9 | 13 |
| First Draft Your Crew PG missions | 29 | 29 | 14 | 8 |
| Middle Find Common Ground G topics | 29 | 29 | 19 | 3 |
| Final Who Knows Me Best? PG-13 questions | 23 | 23 | 4 | 24 |
| Middle Predict My Ranking G lists | 32 | 32 | 21 | 1 |
| Middle Guess the Group Split G questions | 32 | 32 | 19 | 4 |
| First Group Awards PG-13 honors | 26 | 26 | 2 | 20 |
| Final Find Common Ground G topics | 29 | 29 | 9 | 13 |
| Middle Draft Your Crew PG missions | 25 | 25 | 14 | 8 |
| First Who Knows Me Best? After Dark questions | 26 | 26 | 3 | 27 |
| Final Guess the Group Split G questions | 35 | 35 | 21 | 3 |
| First Find Common Ground PG topics | 24 | 24 | 7 | 15 |
| Final Draft Your Crew PG missions | 23 | 23 | 16 | 6 |
| Middle Group Awards PG-13 honors | 29 | 29 | 5 | 19 |
| First shared Guess the Word and Forehead Guess G targets | 64 | 64 | 28 | 16 |
| First Guess the Group Split PG questions | 25 | 25 | 16 | 12 |
| Final Predict My Ranking G lists | 33 | 33 | 18 | 9 |
| Final Group Awards PG-13 honors | 30 | 30 | 6 | 18 |
| **Total** | **8,951** | **8,945** | **2,032** | **5,389** |

The two question-form corrections reapproved existing Truth or Dare G slots truth-or-dare-g-truth-8 and truth-or-dare-g-truth-17. The Replaced column counts each stable slot once.

The branch has 135 fully replaced decks, including all 20 original authored banks. Count to 20 remains procedural. All four tiers are complete for Would You Rather, Bad Answers Only, Think Alike, Excuse Me, No “Um” Allowed, Don’t Say Yes or No, Draw and Guess, One-Word Clues, Forbidden Letter, Name Five, Categories and Word Bomb. Most Likely To is complete in all four tiers. Truth or Dare G is complete across 80 Truths and 74 Dares. Truth or Dare PG is complete across 73 Truths and 61 Dares. Truth or Dare PG-13 is complete across 100 Truths and 78 Dares. After Dark is complete across 95 Truths and 84 Dares. Minority Wins is complete at 87 G, 60 PG, 73 PG-13 and 76 R. Never Have I Ever is complete at 89 G, 83 PG, 88 PG-13 and 86 R. Hot Seat is complete at 89 G, 46 PG, 91 PG-13 and 92 R. This or That is complete at 92 G, 57 PG, 92 PG-13 and 81 R. Majority Wins is complete at 94 G, 26 PG, 47 PG-13 and 49 R. Unpopular Opinions is complete at 91 G, 46 PG, 92 PG-13 and 89 R. Overrated or Underrated is complete at 94 G, 72 PG, 97 PG-13 and 96 R. Rank It is complete at 97 G, 66 PG, 96 PG-13 and 96 R. Take the Deal is complete at 86 G, 90 PG, 90 PG-13 and 93 R. One Has to Go is complete at 98 G, 57 PG, 83 PG-13 and 84 R. Defend the Ridiculous is complete at 89 G, 89 PG, 87 PG-13 and 88 R. What Would You Do? is complete at 94 G, 90 PG, 93 PG-13 and 95 R. Who Knows Me Best? G, PG and PG-13 are complete at 69, 50 and 73, with 26 After Dark approvals. Group Awards G, PG and PG-13 are complete at 82, 65 and 85. Draft Your Crew G and PG are complete at 89 and 77. Find Common Ground G is complete at 88, with 24 PG approvals. Guess the Group Split G is complete at 97, with 25 PG approvals. Predict My Ranking G is complete at 95. Guess the Word and Forehead Guess each have 32 G approvals with the same active donor targets.

No playable slots were added or removed. The 8,945 replacements use their original slot IDs and introduce new premises. The total remains 17,709 entries, including 8,764 original slots still to rewrite. There are 6,824 unfilled slots against the existing editorial targets. The complete bank now contains 14,330 distinct active source IDs and 16,779 normalized structures. Source counts increase where newly written destination cards replace a shared source premise.

## Editorial decisions

The 60-card calibration ran through the batch checker as an offline reference. Production writers overdrafted commissioned slots. Separate quality and audience passes rehearsed the mechanics, checked eligible selections against the current decks and alternatives, and scored each candidate. For R, the reviews separately considered sexual intensity, humor and voluntary participation. Reviews here were editorial desk rehearsals. No human playtest took place.

- **Would You Rather · G.** The window seat versus quiet café becomes a portrait from one ten-second glance or from ten seconds of a friend's description. One voter can prefer what an artist notices directly. Another can value what their friend notices even if it makes the likeness less predictable.
- **Bad Answers Only · PG.** The elevator-music audition becomes a price sticker giving away the supposedly homemade cookies. The setup supports distinct wrong explanations, such as a baking prize, a tiny cookie warranty or an excuse from the guest who forgot to remove it.
- **Letter Categories.** The letter C goes from Animals to Watercraft. Canoe, catamaran and cruise ship offer recognizable starting answers. The final 20 pairs preserve the game's distinct initial letters.
- **Party Trivia.** The first question moves from guessing Australia's capital to comparing Lesotho and Eswatini. The reveal identifies Lesotho and cites the mapped country boundaries.
- **Memory Flash and What’s Missing.** The primary memory banks have 60 newly selected words apiece. Their six-word rounds preserve the original pool size, and the two word lists have zero shared labels.
- **R review.** An ordinary window-seat-versus-booth date dilemma failed intensity. Its comforts and costs gave the room a choice, but the choice did not have an adult sexual premise.
- **R review.** A purchase choice that varied only the box color of the same vibrator cleared the intensity check and failed quality. Neither option changed the experience or gave a sincere advocate anything to defend. Drafts and detailed reviews are kept in the ignored editorial workspace.

- **Would You Rather · PG.** A neighborhood pet parade versus a family talent show became the choice between winning a race now through a goose-honking door or protecting that shortcut for a later round.
- **Would You Rather · PG-13.** A complimenting mirror versus a coat that cues departures became a dry beach towel handed out by a flirting sculpture or a pair of damp towels without the sculpture's pickup line.
- **Bad Answers Only · R.** The question about whether a bad date would make a good accountant became an adult sex toy with a wildly oversized instruction foldout and a question about the table of contents.
- **R intensity veto.** A lunar eclipse interrupting a werewolf fantasy did not make the resulting astronomy or its comic answer space raunchy. The same dilemma worked for an ordinary moonlit outing.
- **R humor veto.** The vibrator ad that claimed to have produced a quiet electric toothbrush passed the R intensity review. The commercial compared speed and quietness without a third beat, and the final question narrowed the turn to a basic toothbrush part.

- **Truth or Dare · PG.** A shopping-trip movie trailer became a puppet mayor trying to deliver an official speech after someone slips “wobblebottom” into the ceremony. The player speaks one short line from their seat.
- **Truth or Dare · PG-13.** A general question about missing a flirt became a period comedy in which a request to undo a corset comes with a diagram. The player chooses exactly when they would want the date to signal that the hint landed.
- **Truth or Dare · R.** A second chance after a mediocre first date became a fictional offer to refund each fake orgasm, with an absurdly long receipt. The player picks the part of the pitch they would enjoy seeing taken literally.
- **Minority Wins · G.** A choice between two hiding places for a time capsule became a choice between a pencil balanced on an eraser and a round mug stain for a book cover about untidy desks. Both images can plausibly earn a vote.

- **Rank It · G.** The opening list replaces rain on glass, a distant train and pages turning with three memorable events. A group can favor an accidental joke, a repair earned on the second try, or a carefully planned surprise.
- **Take the Deal · G.** A secret reading room contingent on another person reading the same book becomes a coat that packs itself down to a small bag. Unfolding it takes an uninterrupted minute, including in rain. People can defend either lighter travel or getting immediate shelter.

- **Majority Wins · PG-13.** An announcement-style choice became an elevator repeatedly mistaking the same grown-ups’ flirting for floor requests. The printed alternatives let voters favor an unambiguous invitation or a double entendre they can keep playing with.
- **Overrated or Underrated · PG-13.** “Telling someone you like them on the last day of term” became an adult romance filing “I keep thinking about your mouth” under “good conversations.” Plausible verdicts reward either an understated shared joke or a clearer record of the flirt.
- **Unpopular Opinions · R.** A first-date payment rule became a staged dispute about rewarding a private sexual mishap with a six-second kazoo solo at the curtain call. The original slot and its curated source ID are preserved.

- **One Has to Go · G.** Bookmarks, book jackets, chapter titles and footnotes became four everyday finish signals. Players can give up a lid’s final click, a walk signal’s chirp, the chatter of a closed zipper or a message chime, each with a different small reassurance at stake.

## Delivery

The existing feature branch tracks the remote branch of the same name. The cloud proxy currently returns HTTP 403 on CONNECT to `api.github.com`, and the GitHub web form redirects to sign-in. A draft pull request remains pending. [GitHub compare and draft-PR form](https://github.com/noahwalka/readysetparty/compare/main...content/deck-overhaul?expand=1)

## Verification

- The repository's batch checker passed for the calibration and each of the 222 production batches.
- The catalog validator and inventory generation reported zero issues for the current batch. Reconciliation and the slot-ledger verifier found exactly 8,945 approved changes in the assembled runtime catalog. Game and tier counts, all partitions, and every slot ID reconcile to the baseline.
- The production Webpack build, route type generation, TypeScript check, lint and all 46 unit tests passed. The public-asset audit scanned 531 browser assets and prerendered responses for fingerprints from all 4,304 After Dark cards.
- A direct HTTP check against the production build compared all 257 anonymous deck responses to their runtime sources, including all 17,709 cards. It checked game and tier metadata, supported card fields, IDs, within-game duplicate signatures, cache headers and four invalid requests.
- All 184 Playwright tests passed in Chromium against the production server. Coverage included anonymous rating selection and delivery, direct entry to all 80 games, advancing and replaying sessions, and responsive layouts.
- A separate Chromium exercise drew every card in all four Excuse Me tiers and all four Gibberish Interpreter tiers, then verified reshuffle. It checked all 433 draws against the projection at that checkpoint, including the unchanged destination decks where the shared source previously supplied content.
- At an earlier checkpoint, a separate Chromium exercise exhausted and reshuffled all seven new Think Alike, No “Um” Allowed, and Majority Wins decks. It matched all 268 draws to the active card text and checked both options on every Majority Wins ballot.
- At the 1,392-slot checkpoint, the catalog, lint, type check, build, public-asset audit, 46 unit tests and 184 Playwright tests all passed. All 257 anonymous API responses matched the assembled catalog. A separate Chromium check matched 323 draws to the active prompts and verified exhaustion and reshuffle across all eight Don’t Say Yes or No and Draw and Guess decks.
- At the 1,612-slot checkpoint, catalog and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 45 targeted Chromium tests passed. All 257 anonymous API responses matched the assembled catalog. A separate Chromium check matched 220 draws to the active prompts, including their original banned letters, and verified exhaustion and reshuffle across both updated One-Word Clues decks and three updated Forbidden Letter decks.
- At the 1,753-slot checkpoint, the catalog and inventory, lint, type checking, production build, public-asset audit, 46 unit tests, 26 targeted Chromium tests and checks of all 257 anonymous API responses passed. A separate Chromium exercise drew all 141 G and R One-Word Clues cards without repeats and verified explicit reshuffle in each tier.
- At the 1,861-slot checkpoint, the catalog and inventory, lint, type checking, production build, public-asset audit, 46 unit tests and 37 targeted Chromium tests passed. All 257 anonymous API responses matched the catalog. A separate Chromium exercise drew all 45 Name Five PG and all 63 Forbidden Letter R cards without repeats and verified both reshuffles. All banned letters across the 215 Forbidden Letter slots still match the baseline.
- At the 2,040-slot checkpoint, catalog and inventory, lint, type checking, the production build, public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous API responses matched the assembled catalog. A separate Chromium exercise verified all 232 draws and explicit reshuffles across Name Five G, PG-13 and R, including the 20 approved R replacements.
- At the 2,209-slot checkpoint, catalog and inventory, lint, type checking, the production build, public-asset audit, 46 unit tests and 37 targeted Chromium tests passed. The 257 anonymous API decks matched the runtime catalog. A separate Chromium exercise checked all 255 draws and reshuffles across the affected Categories, Word Bomb and Name Five audiences, including eight Word Bomb passes on the same hidden fuse. The 51 Word Bomb PG responses are authored independently of Categories PG, with both ordered ID sets preserved.
- At the 2,425-slot checkpoint, catalog and inventory, lint, type checking, the production build, public-asset audit, 46 unit tests and 37 targeted Chromium tests passed. All 257 anonymous API decks matched the runtime catalog. A separate Chromium exercise verified all 302 draws and explicit reshuffles across Categories G and PG-13, Word Bomb G and the completed Name Five R deck.
- At the 2,475-slot checkpoint, catalog and inventory, lint, type checking, production build, public-asset audit, 46 unit tests and 26 targeted Chromium tests passed. All 257 anonymous API decks matched the runtime catalog. A separate Chromium exercise drew and reshuffled all 50 Word Bomb PG-13 prompts and verified eight passes on one hidden deadline. The 50 stable IDs now display prompts independent of Categories PG-13.
- At the 2,689-slot checkpoint, catalog and inventory, lint, type checking, production build, public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous deck responses matched the runtime catalog. In a separate production browser run, all 301 cards across the affected Categories R, Word Bomb R, Bad Answers Only G and Would You Rather G decks played once before explicit reshuffle. It checked both choices on every ballot and passed the phone eight times on one Word Bomb fuse.
- At the 2,794-slot checkpoint, catalog and inventory, lint, type checking, production build, public-asset audit, 46 unit tests and 46 targeted Chromium tests passed. All 257 anonymous API decks matched the runtime catalog. A separate Chromium check matched all 228 draws across Word Bomb R, Bad Answers Only PG-13 and Would You Rather G, checked both choices on every ballot and verified explicit reshuffle. All 252 Word Bomb slots now serve original prompts, with no verbatim reuse from their corresponding Categories decks.
- At the 2,916-slot checkpoint, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, 46 unit tests and 38 targeted Chromium tests passed. All 257 anonymous API responses matched the runtime catalog. A separate browser exercise played the 89 Bad Answers Only PG-13 cards and all 70 Would You Rather PG cards once before explicit reshuffle. It awarded a judge's point and checked both choices on all 70 ballots.
- At the 3,001-slot checkpoint, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, 46 unit tests and 38 targeted Chromium tests passed. The 257 anonymous API responses matched the runtime catalog. Chromium checked all 89 Bad Answers Only R draws and 90 Would You Rather PG-13 ballots, including both options, exhaustion and deliberate reshuffle. Of those draws, 61 and 34 respectively were approved replacements at this checkpoint.
- At the 3,114-slot checkpoint, the content review and catalog checks, inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous API responses matched the assembled runtime catalog. A separate Chromium exercise played and reshuffled all 89 Bad Answers Only R cards, all 90 Would You Rather PG-13 ballots and all 93 Most Likely To G prompts. It checked both ballot options, a judge's point and the nomination countdown and tie directions. All Bad Answers Only R and Would You Rather PG-13 slots had passed both editorial reviews, as had 34 Most Likely To G slots.
- At the 3,230-slot checkpoint, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, 46 unit tests and 44 targeted Chromium tests passed. All 257 anonymous deck responses matched the runtime catalog. A separate Chromium run played all 90 Would You Rather R ballots, 93 Most Likely To G prompts and 70 Most Likely To PG prompts through exhaustion and explicit reshuffle. It checked both choices on every ballot and verified the nomination countdown and tie directions for both Most Likely To tiers.
- At the 3,384-slot checkpoint, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, 46 unit tests and 44 targeted Chromium tests passed. All 257 anonymous API decks matched the runtime catalog. A separate Chromium exercise checked 474 draws across Would You Rather R, Most Likely To G, PG-13 and R, and Truth or Dare G. It exhausted 80 Truth and 74 Dare slots independently, confirmed skipping kept the same player, and verified reshuffling one partition left the other exhausted.
- At the 3,452-slot checkpoint, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, 46 unit tests and 44 targeted Chromium tests passed. All 257 anonymous API responses matched the runtime catalog. Chromium exhausted and explicitly reshuffled all 70 Most Likely To PG prompts and separately exercised all 80 Truth and 74 Dare draws from Truth or Dare G.
- At the 3,639-slot checkpoint, the batch checker, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. The preceding Playwright run exposed two G Truths that read as instructions. Both were reapproved as questions. A separate Chromium exercise checked 512 draws across Most Likely To PG-13 and R, Truth or Dare G and PG and Minority Wins G. It checked the punctuation of every G Truth and Dare, exhausted and reshuffled the partitions independently, matched both options on every Minority Wins ballot, and exercised both minority directions and a unanimous vote.
- At the 3,691-slot checkpoint, catalog validation and inventory, lint, type checking, production build, public-asset audit, 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous API responses matched the catalog. Chromium exhausted all 80 approved G Truths and all 74 approved G Dares independently. It also checked the updated Minority Wins G ballots, both split directions and unanimous scoring, and round exhaustion and reshuffle.
- At the 3,805-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. A separate Chromium exercise made 491 Truth or Dare draws across PG, PG-13 and R. It exhausted each Truth and Dare partition independently, kept the same player on Skip, and verified that reshuffling one partition left the other exhausted.
- At the 3,908-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. A separate Chromium exercise verified all 399 draws across Truth or Dare PG and PG-13 and the completed Minority Wins G deck. It verified independent Truth and Dare exhaustion and reshuffle, both choices on every ballot, both minority outcomes and zero points for unanimity.
- At the 4,007-slot checkpoint, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. A separate Chromium exercise checked 417 draws across Truth or Dare PG-13 and R and Minority Wins PG. It exhausted and reshuffled each Truth and Dare partition separately, verified that Skip kept the current player, matched both choices on all 60 Minority Wins PG ballots, and checked both minority outcomes and unanimous scoring.
- At the 4,130-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. Chromium verified 446 draws across Truth or Dare PG-13 and R and Never Have I Ever G. It matched all 89 rendered Never Have I Ever sentences including the app's opening and punctuation, checked Next and Skip, and verified deliberate reshuffling.
- At the 4,238-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. Chromium checked 417 draws from the complete PG-13 Truth or Dare deck, the R Truth or Dare deck with all 95 Truths approved, and the complete Minority Wins PG deck. The exercise verified separate Truth and Dare exhaustion and reshuffle, both options on every ballot, and minority and unanimous scoring.
- At the 4,341-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. Chromium checked 424 draws across Truth or Dare R, Minority Wins PG-13 and Never Have I Ever G and PG. It played all 89 completed G sentences and all 83 PG sentences with their runtime prefix and punctuation, exercised Next and Skip, and verified exhaustion and reshuffle.
- At the 4,391-slot checkpoint, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. Chromium drew and reshuffled every Truth and Dare partition in every tier, all 645 approved slots, and matched both labels on all 92 This or That G cards. The first Playwright run exposed invalid JavaScript-generated precision in its Closest Guess Wins test input. The corrected input uses the game's allowed precision and keeps the existing assertions. Chromium separately verified invalid input, equal-distance scoring, correction and saved totals for all 20 estimate cards, including the 4.4-liter answer.
- At the 4,531-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous API responses matched the runtime catalog. Chromium checked 308 draws across Never Have I Ever PG, both updated This or That tiers, and Minority Wins R. It compared every rendered option, verified both minority outcomes and unanimous scoring, and exhausted and reshuffled each deck. Both Never Have I Ever adaptations and the G and PG Majority Wins decks also matched their previous verified snapshots card for card.
- At the 4,615-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, 46 unit tests and 44 targeted Playwright tests passed. The 257 anonymous responses matched the runtime catalog. Chromium checked 253 draws from Minority Wins PG-13, Never Have I Ever PG-13 and the complete This or That G deck. It verified both choices and minority scoring, the complete Never Have I Ever sentences, and deck exhaustion and reshuffle. Both PG-13 Never Have I Ever adaptations and Majority Wins G also matched their previous verified source snapshots.
- At the 4,727-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous responses matched the runtime catalog. Chromium checked 294 draws across Minority Wins PG-13 and R, the 88-card Never Have I Ever PG-13 deck and the 57-card This or That PG deck. It verified both minority outcomes and unanimous scoring, the actual sentences and choice labels, and exhaustion and reshuffle in each deck. Both Never Have I Ever PG-13 adaptations and Majority Wins PG also matched their previously verified served cards.
- At the 4,840-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous responses matched the runtime catalog. A separate Chromium exercise checked all 251 draws across the complete PG-13 Minority Wins deck, Never Have I Ever After Dark, and This or That PG-13. It verified both minority outcomes, unanimous scoring, both choice labels where applicable, the complete Never Have I Ever sentences, and exhaustion and reshuffle. The two After Dark Never Have I Ever adaptations and Majority Wins PG-13 still match their previously verified served cards.
- At the 4,925-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous responses matched the runtime catalog. A separate Chromium exercise exhausted and reshuffled all 251 cards in Hot Seat G, Minority Wins After Dark, and Never Have I Ever After Dark. It checked minority scoring in both directions and on unanimity. In Hot Seat it verified the exact timer display through Next and Skip, continued seating on Skip, and timer reset after Pass Spotlight. The first run of the separate check expected the timer digits without their displayed seconds suffix. The rerun used the exact display and a controlled clock.
- At the 5,041-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous responses matched the runtime catalog. A separate Chromium exercise checked all 262 draws across the completed Hot Seat G deck and both modified This or That decks. It matched both choices on every ballot, verified the Hot Seat timer through Next, Skip and Pass Spotlight, and exhausted and reshuffled all three decks. Both previously verified Majority Wins editions stayed identical to their served snapshots. The established source ID on This or That PG-13 slot 46 also reconciled.
- At the 5,159-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous responses matched the runtime catalog. Chromium separately checked all 264 draws in the complete This or That PG-13 deck, This or That After Dark and Hot Seat PG-13. It matched both visible options, verified the spotlight timer and the effect of Next, Skip and Pass, and exhausted and reshuffled all three decks.
- At the 5,340-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous responses matched the runtime catalog. Chromium separately verified 449 draws across Majority Wins G, Unpopular Opinions G, the completed This or That After Dark deck and both updated Hot Seat tiers. It matched every ballot option, verified scoring for both majority directions and unanimous votes, checked zero points on a tie, verified the spotlight clock and player rotation, and exhausted and reshuffled every exercised deck. The first separate check assumed three default Majority Wins seats. The rerun used the actual two-seat setup and added two seats to exercise a tie.
- At the 5,524-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous responses matched the runtime catalog. Chromium separately drew every card in Majority Wins G, Unpopular Opinions G, Overrated or Underrated G, and Hot Seat After Dark, for 371 draws. It checked both majority results, unanimity, zero points on a tie, the Hot Seat timer and rotation, and exhaustion and reshuffle. The first Overrated or Underrated batch's 53 alternate renders also kept the source identity and assigned letter in the actual Forbidden Letter fallback. The served Forbidden Letter G and PG decks matched their prior snapshots.
- At the 5,664-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. The direct check matched all 257 deck responses. Chromium drew and reshuffled all 237 cards in Unpopular Opinions PG, Overrated or Underrated G and Rank It G. It checked every Rank It option in its actual order. The 91 three-option and six four-option Rank It G slots retained their original sizes. The served G and PG cards in Forbidden Letter and Predict My Ranking matched their previous snapshots.
- At the 5,826-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous responses matched the runtime catalog. Chromium separately drew and reshuffled 347 cards across Unpopular Opinions PG-13, Overrated or Underrated PG, completed Rank It G and Take the Deal G. It matched every ordered ranking list and both offer and catch on every deal. A separate check used the actual Forbidden Letter fallback to verify the final source positions and two topical legal replies for each of the ten promoted PG reserves. The served G and PG decks for Forbidden Letter and Predict My Ranking remained identical to their prior snapshots.
- At the 5,987-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous responses matched the 17,709-card catalog. Chromium separately drew and reshuffled 316 cards across Rank It PG, Overrated or Underrated PG, Unpopular Opinions PG-13 and Take the Deal G. All 66 Rank It PG lists preserved the original three-choice shape and exact order. The fallback checks verified two topical legal replies for each of the 17 promoted Forbidden Letter reserves and matched all 66 three-choice Predict My Ranking fallbacks. Both served destination decks stayed identical in G and PG.
- At the 6,156-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous deck responses matched the projection. Chromium drew and reshuffled 411 cards across Unpopular Opinions PG-13 and R, Overrated or Underrated PG-13, Majority Wins PG-13 and Take the Deal G. It matched both choices on every Majority Wins ballot and checked both majority outcomes, unanimity and zero points on a tie. It also matched both fields on all 86 Take the Deal G cards. The 33 new Forbidden Letter fallback topics retained their identity and assigned letters. The fallback check validated 81 topical fictional responses after allowing candidates with more than two sample replies. Twelve served sibling decks matched the previous snapshot. Two promoted Unpopular Opinions cards retain their original curated source IDs.
- At the 6,416-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and all 184 Playwright tests passed. All 257 anonymous deck responses matched 17,709 served cards, and four invalid requests were rejected. Chromium separately drew and reshuffled 519 cards across Majority Wins R, Unpopular Opinions R, Overrated or Underrated PG-13, Rank It PG-13, One Has to Go G and Take the Deal PG. It matched all four choices on 98 elimination groups, all three choices on 96 ranking lists and both fields on 90 bargains. Majority Wins confirmed both vote outcomes, unanimity and zero points on a tie. All 96 ranking fallbacks retained their ordered options, including the 40 rewrites, and the 65 revised rating topics retained their Forbidden Letter position and usable replies. Sixteen served sibling decks matched their prior snapshots.
- At the 6,672-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 44 targeted Playwright tests passed. All 257 anonymous responses matched the 17,709-card projection. Chromium separately drew and reshuffled 528 cards across the completed PG-13 rating and ranking decks, both One Has to Go decks in this checkpoint, and Take the Deal PG and PG-13. It matched every ordered choice and every offer and catch. The adapter verified all 96 PG-13 ranking lists and all 97 PG-13 rating topics, including 236 editorial sample replies checked against their assigned Forbidden Letter bans. All sixteen served sibling decks matched the previous snapshot.
- At the 6,859-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests and 58 targeted Playwright tests passed. All 257 anonymous API responses matched the 17,709-card catalog. Chromium matched and reshuffled 480 draws across Defend the Ridiculous G, No “Um” Allowed G, Rank It R, Overrated or Underrated R, One Has to Go PG and Take the Deal PG-13. The two speech games each exercised the 30-second timer through expiry and reset on advance. No “Um” Allowed also exercised manual slips, undo and a clean turn. The adapter checks verified all 96 After Dark ranking fallbacks, all 89 clean speech fallbacks, and 34 new After Dark topic positions with 79 permitted editorial replies. All 12 served sibling decks matched their prior values.
- At the 7,042-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and all 184 Playwright tests passed. All 257 anonymous deck responses matched 17,709 served cards, and four invalid requests were rejected. Chromium separately drew and reshuffled 478 cards across Defend the Ridiculous PG, No “Um” Allowed PG, Rank It R, Overrated or Underrated R, One Has to Go PG-13 and Take the Deal PG-13. It matched every ordered choice and offer with its catch. Both speech games ran their 30-second clocks to expiry and reset on advance. No “Um” Allowed also exercised manual slips, undo and a clean turn. Adapter checks confirmed all 89 PG speech fallbacks, 32 of which use rewritten claims, and all 65 rewritten R rating topics with 149 editorial sample replies that respect their assigned letter bans. Twelve served sibling decks matched the previous snapshot. The GitHub GraphQL request for the draft PR still returned Forbidden.
- At the 7,219-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 58 targeted Playwright tests passed. All 257 anonymous deck responses matched 17,709 served cards, and four invalid requests were rejected. The asset audit checked all 4,304 After Dark card fingerprints across 531 browser assets and prerendered responses. Native Chromium sessions drew and reshuffled 559 cards across Defend the Ridiculous PG, No “Um” Allowed PG, Rank It R, Overrated or Underrated R, One Has to Go PG-13, Take the Deal R, and Predict My Ranking R. Both speech timers ran through expiry and reset. No “Um” Allowed exercised manual slips, undo, and a clean turn. All 78 private ranking lists retained their option order, with private selection, handoff, reveal, rehide, and rotation verified. The adapter separately confirmed all 96 rewritten After Dark ranking lists, all 89 G and 89 PG speech claims, and all 96 rewritten After Dark rating topics with 240 editorial replies that respect the assigned banned letters. All 12 served sibling decks matched their prior snapshots.
- At the 7,373-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 58 targeted Playwright tests passed. All 257 anonymous responses matched 17,709 served cards, with four invalid requests rejected. Native Chromium drew and reshuffled 301 cards across Defend the Ridiculous PG-13, No “Um” Allowed PG-13, Take the Deal R, and What Would You Do? G. Both speech clocks ran through expiry and reset. No “Um” Allowed exercised manual slips, undo, and a clean turn. All 93 rewritten After Dark bargains displayed their paired catches. The adapter verified all 87 possible PG-13 speech fallbacks, including 30 rewrites, with the 27 pinned No “Um” Allowed PG-13 cards matching their prior values. The first What Would You Do? draft browser check initially used the R snapshot for its stable-ID assertion. The corrected draft fixture checked all 94 G cards and all 54 candidate scenarios. The GitHub GraphQL request for the draft PR still returned Forbidden.
- At the 7,489-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and all 184 Playwright tests passed. All 257 anonymous responses matched the 17,709-card catalog, with four invalid requests rejected. Native Chromium drew and reshuffled 381 cards across Defend the Ridiculous PG-13, No “Um” Allowed PG-13, One Has to Go PG-13, and What Would You Do? G and PG. It verified every option on all 83 four-choice lists, the complete clean scenario deck, the current PG scenario deck, both speech timers, and manual No “Um” Allowed marks and undo. The adapter checked all 87 PG-13 speech fallbacks, including 59 rewritten claims, and compared all 27 pinned destination cards with their prior values. The batch checker initially rejected the final clean scenario commission because its write mode was missing. After restoring the commission metadata, all 53 exact candidate rows matched the originally reviewed drafts and the batch checker passed.
- At the 7,607-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 58 targeted Playwright tests passed. All 257 anonymous deck responses matched the 17,709 served cards, with four invalid requests rejected. Native Chromium drew and reshuffled 391 cards across Defend the Ridiculous PG-13, No “Um” Allowed PG-13, and all three affected What Would You Do? ratings. Both speech clocks reached expiry and reset. The filler-word game exercised a manual slip, undo and a clean turn. All 87 PG-13 speech fallbacks match their rewritten source claim after the instruction prefix, and the 27 served companion cards match their prior snapshot. The asset check screened all 4,304 After Dark cards against 531 assets and prerendered responses.
- At the 7,699-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 58 targeted Playwright tests passed. All 257 anonymous requests matched the 17,709 served entries, and four invalid requests were rejected. Chromium drew and reshuffled 300 cards across Defend the Ridiculous R, No “Um” Allowed R, One Has to Go R, and What Would You Do? PG-13. It matched all four choices in order, both speech clocks through expiry and reset, and No “Um” Allowed marks and undo. The adapter verified all 88 After Dark speech claims, including the 30 rewrites, alongside all 35 pinned filler-word cards. Twelve served sibling decks matched their prior values. The asset audit checked all 4,304 After Dark card fingerprints across 531 assets and prerendered responses.
- At the 7,765-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and all 184 Playwright tests passed. The production API matched all 257 anonymous decks and 17,709 entries, and rejected four invalid requests. Chromium independently drew all 69 Who Knows Me Best? G questions and all 93 What Would You Do? PG-13 scenarios without repetition and then reshuffled each deck. The spotlight check covered the private decision before oral reveal, manual score undo, and rotation after Next or Skip. A full field comparison matched the 66 selected rows, stable curated source IDs and all 255 unaffected decks. The asset audit checked 4,304 After Dark card fingerprints across 531 assets and prerendered responses.
- At the 7,831-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 58 targeted Playwright tests passed. All 257 anonymous deck responses matched the 17,709 served entries, and four invalid requests were rejected. Native Chromium drew and reshuffled all 69 Who Knows Me Best? G questions and all 95 What Would You Do? R scenarios, exercised the spotlight reveal and score undo, and checked rotation on Next or Skip. The field comparison checked the exact 66 reviewed rows, every stable ID and the other 255 decks. The batch checker initially rejected a missing write mode in the After Dark scenario commission. Restoring the metadata preserved all 56 candidate rows and the checker then passed. The draft PR lookup continued to return GitHub GraphQL Forbidden.
- At the 7,861-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 44 targeted Playwright tests passed. The anonymous production API matched all 257 decks and 17,709 entries and rejected four invalid requests. Chromium drew all 82 Group Awards G cards once before reshuffling and matched all 30 reviewed replacements, the concurrent pointing and shared-tie instructions, and the enabled Next and Skip controls. Full field comparison covered stable and curated source IDs and all 256 unaffected decks. The asset audit checked 4,304 After Dark fingerprints across 531 assets and prerendered responses.
- At the 7,890-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 58 targeted Playwright tests passed. The production API matched all 257 anonymous deck responses and 17,709 entries and rejected four invalid requests. Chromium drew all 88 Defend the Ridiculous R claims and all 35 No “Um” Allowed R cards without repetition. Both games exercised the 30-second clock through expiry and reset, followed by reshuffle. The filler-word game also exercised a slip, undo and a clean turn. The adapter matched all 88 possible claims, including 59 rewritten claims, and all 12 pinned sibling decks matched the comparison snapshot. Full projection checks matched the 29 selected rows and all 256 unaffected decks. The asset audit checked 4,304 After Dark fingerprints across 531 assets and prerendered responses.
- At the 7,973-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and all 184 Playwright tests passed. The production API matched all 257 anonymous deck responses and 17,709 entries and rejected four invalid requests. Chromium independently drew and reshuffled 227 cards across What Would You Do? R, Who Knows Me Best? PG, and Group Awards G without repetition. The spotlight exercised private selection before oral reveal, manual scoring and undo, and rotation after Next or Skip. Group Awards retained simultaneous pointing and the shared-tie instruction. The full projection matched all 83 reviewed replacements and every field of the other 254 decks, including stable slot and curated source IDs. The asset audit compared 4,304 After Dark card fingerprints with 531 assets and prerendered responses.
- At the 8,023-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 44 targeted Playwright tests passed. The production API matched all 257 anonymous deck responses and 17,709 entries and rejected four invalid requests. Chromium drew all 50 Who Knows Me Best? PG questions and all 82 Group Awards G honors without repetition and then reshuffled each deck. The spotlight stayed private until oral reveal and exercised scoring, undo and rotation. Group Awards showed concurrent pointing with a shared award on a tie. Full comparison confirmed all 50 reviewed replacements and every field of the other 255 decks. The asset audit checked 4,304 After Dark fingerprints across 531 assets and prerendered responses. The draft PR lookup still returned GitHub GraphQL Forbidden.
- At the 8,082-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 58 targeted Playwright tests passed. All 257 anonymous deck responses matched their 17,709 entries, and four invalid requests were rejected. Native Chromium drew and reshuffled 212 cards across Defend the Ridiculous R, No “Um” Allowed R, and Draft Your Crew G. Both speech clocks reached expiry and reset, with manual slip, undo and clean-turn checks. All 89 crew missions displayed their three roles in order, plus the captain instruction. The projection confirmed the exact 59 reviewed rows, the curated Crew source ID, and all 255 other decks. The adapter matched all 88 rewritten R source claims and all 35 pinned No “Um” Allowed cards, with 12 pinned sibling decks unchanged. The ledger rejected an initial Crew integration staged from an older source snapshot. Restoring the verified feature commit as the source base and rerunning integration produced an exact ledger match. The promotion script also rejected a deliberate stale-base check before editing any cards.
- At the 8,140-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 44 targeted Playwright tests passed. All 257 anonymous deck requests matched 17,709 served entries, with four invalid requests rejected. Native Chromium drew and reshuffled all 73 Who Knows Me Best? PG-13 questions and all 95 What Would You Do? R scenarios. The spotlight exercised quiet choice before spoken reveal, manual point correction, and Next and Skip rotation. The served projection matched every reviewed change, including all 32 final After Dark scenarios, and all 255 unaffected decks. The public-asset check screened all 4,304 After Dark fingerprints against 531 assets and prerendered responses.
- At the 8,223-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and all 184 Playwright tests passed. All 257 anonymous deck responses matched 17,709 served entries, and four invalid requests were rejected. Chromium drew and reshuffled 238 cards across One Has to Go R, Group Awards PG, and Draft Your Crew G. It checked all four choices on each elimination group and all three ordered crew roles, as well as the captain, pointing and shared-tie instructions. A full comparison verified the 83 selected rows and all 254 unaffected decks. The public-asset audit checked 4,304 After Dark fingerprints against 531 assets and prerendered responses.
- At the 8,299-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 44 targeted Playwright tests passed. The anonymous API matched all 257 decks and 17,709 entries, and rejected four invalid requests. Chromium drew 238 cards across all 84 One Has to Go R groups, 65 Group Awards PG honors, and 89 Draft Your Crew G missions and reshuffled each deck. It verified all four ordered elimination choices and all 267 ordered crew role labels. The projection matched all 76 selected replacements and all 254 other decks. An initial API and browser request reached the port before the production server had started. Both checks passed against the ready server. The public-asset audit matched 4,304 After Dark card fingerprints against 531 assets and prerendered responses. The draft PR lookup continued to return GitHub GraphQL Forbidden.
- At the 8,413-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 44 targeted Playwright tests passed. All 257 anonymous deck responses matched the 17,709 cards, and four invalid requests were rejected. Native Chromium drew and reshuffled 353 cards across Who Knows Me Best? PG-13, Find Common Ground G, Guess the Group Split G, and Predict My Ranking G. It exercised the shared agreement counter and Undo, predictor-inclusive tally and predictor-only score correction, and private ranking with all 285 choices displayed in order and concealment before counterparty reveal. The adapter verified all 12 Rank It donor option orders and all 12 Never Have I Ever source links. Six of the latter retained exact fallback wording and six use reviewed context tailored to the prediction game. Twelve donor or parallel decks matched every prior field. Projection checks matched all 114 replacements and every field of the other 253 decks.
- At the 8,512-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and all 184 Playwright tests passed. All 257 anonymous deck responses matched 17,709 served cards and four invalid requests were rejected. Native Chromium drew 303 cards across all 65 Group Awards PG honors, 77 Draft Your Crew PG missions, 88 Find Common Ground G prompts, and 73 Who Knows Me Best? PG-13 questions. The checks verified all 231 ordered crew roles, simultaneous nominations and a shared tie, the agreement counter cap and Undo, and private choice before spoken reveal with point correction. All four decks exhausted and reshuffled. Projection checks matched all 99 reviewed replacements and every field of the other 253 decks. The public-asset audit checked 4,304 After Dark fingerprints across 531 assets and prerendered responses.
- At the 8,602-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 44 targeted Playwright tests passed. All 257 anonymous deck responses matched 17,709 served cards and four invalid requests were rejected. Chromium drew and reshuffled 277 cards across all 95 Predict My Ranking G lists, 97 Guess the Group Split G questions, and 85 Group Awards PG-13 honors. It checked all 285 visible ranking choices in order, private reveal and rehide, predictor-only scoring and Undo, and shared award ties. Projection verified 90 exact replacements and every field of 254 unaffected decks. The adapter verified 44 active Rank It source IDs and 132 ordered labels, as well as 43 active Never Have I Ever source IDs across two actual adapter variants, with six direct questions and 37 reviewed contextual adaptations. One earlier curated source ID persists without an active donor. A provenance script initially included that known historic override in the active-donor list. The corrected check verifies the historic slot and every active donor separately. The 12 served donor and parallel decks matched every prior field. The public-asset audit checked 4,304 After Dark fingerprints across 531 assets and prerendered responses. The GitHub draft pull request lookup continued to return Forbidden.
- At the 8,717-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and all 184 Playwright tests passed. The anonymous API matched all 257 decks and all 17,709 served entries, and rejected four invalid requests. Chromium drew and reshuffled all 334 cards across 88 Find Common Ground G prompts, 77 Draft Your Crew PG missions, 72 Who Knows Me Best? After Dark questions and 97 Guess the Group Split G questions. It verified agreement and correction through the three-answer cap, all 231 ordered crew roles, private answer before oral reveal, and predictor-inclusive voting and score correction. The release comparison confirmed 115 reviewed slots and every field of 253 other decks. The completed Split G deck keeps 78 active Never Have I Ever source links across both actual variants, including the two exact reviewed recuts. The historical override matched its prior approved text. The adapter also matched 44 previously verified Rank It links, their 132 ordered choices, and 12 unchanged served donor or parallel decks. The public-asset audit checked all 4,304 After Dark fingerprints across 531 assets and prerendered responses.
- At the 8,793-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 44 targeted Playwright tests passed. All 257 anonymous deck responses matched 17,709 cards and four invalid requests were rejected. Chromium drew and reshuffled all 232 cards across 70 Find Common Ground PG prompts, 77 Draft Your Crew PG missions, and 85 Group Awards PG-13 honors. It verified all 231 ordered crew roles, three agreements with Undo and round reset, and simultaneous nominations with shared ties. The release comparison verified 76 exact approved replacements, including the curated Crew source ID, and matched every field in the other 254 decks. The public-asset audit checked all 4,304 After Dark fingerprints against 531 assets and prerendered responses.
- At the 8,882-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and 52 targeted Playwright tests passed. All 257 anonymous deck responses matched 17,709 cards and four invalid requests were rejected. Chromium drew and reshuffled 289 cards across Guess the Word G, Forehead Guess G, and Guess the Group Split PG. The clue games exercised hiding and handoff, timed rounds, scoring and Undo, and Forehead Guess's large type at 360 pixels. The voting deck exercised prediction lock, the predictor's inclusion, bounded totals, scoring and Undo, and a six-player miss. All 89 reviewed replacements and every field of 254 other decks matched the release projection. The adapter verified all 95 active G word links, including the 32 new shared source targets, and separately tracked the Forehead historical override. All 25 active Split PG links matched their sources and both generated questions. Twelve same-ID companion cards retained their separately authored content and the two served companion and donor decks were unchanged. The public-asset audit checked 4,304 After Dark fingerprints across 531 assets and prerendered responses.
- At the 8,945-slot checkpoint, content review, catalog validation and inventory, lint, type checking, the production build, the public-asset audit, all 46 unit tests, and all 184 Playwright tests passed. Anonymous API responses matched all 257 decks and all 17,709 entries, and four invalid requests were rejected. Chromium drew and reshuffled all 180 cards in Predict My Ranking G and Group Awards PG-13. It checked all 285 ordered ranking choices, private selection and oral handoff, reveal and rehide, score correction, simultaneous awards and shared ties. The projection matched all 63 reviewed slots and every field of the other 255 decks. The audit matched 76 active Rank It donors and 228 exact adapted choices, with a separate historical Predict attribution preserved. Both Group Awards curated IDs retained their metadata. An initial draft-reference check used the outgoing ranking options during a source rewrite. The corrected check matches the options against the actual rewritten donor and the prior independently reviewed option order. The public-asset audit checked 4,304 After Dark fingerprints across 531 assets and prerendered responses.

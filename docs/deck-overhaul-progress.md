# Production deck overhaul progress

**INCOMPLETE.** The work on `content/deck-overhaul` starts from `origin/main` at `1dda440`. The baseline validator counted 80 games, 59 rated games, 1,811 underlying pack entries and 17,709 playable mappings. The count summary covers all 257 game and audience combinations, including Count to 20, which runs without an authored deck. [Counts and partitions](deck-overhaul-counts.csv)

The slot ledger is the authoritative inventory. It names every pending slot and records the batch, SHA-256 of the integrated card, and SHA-256 of the selected review record for each approval. The approved records were reconstructed from the five saved review packets and matched to the assembled catalog. The verifier fails if an approved card drifts or if a deck loses or gains a slot. [Slot ledger](deck-overhaul-slots.json)

Run from the repository root after each integration. Run the existing content batch checker before integrating the packet. The approval command takes the reviewed packet from the private editorial workspace.

```sh
npx tsx scripts/deck-overhaul-progress.ts --record BATCH PATH_TO_REVIEWED_PACKET
npx tsx scripts/deck-overhaul-progress.ts
npm run validate
```

Continue with the pending G, PG-13, and R slots in Think Alike and No “Um” Allowed. Read each game's skill guide and its related source and destination games before authoring or reviewing. Keep separate quality and audience verdicts for each candidate and rerun them after a wording revision. [Content-writing skill](../.agents/skills/party-game-content/SKILL.md)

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
| **Total** | **803** | **801** | **112** | **247** |

The branch has 28 completely replaced decks. All 20 authored original banks are complete. Count to 20 remains procedural. The complete public rated decks include Think Alike PG, No “Um” Allowed PG, Bad Answers Only PG, Hot Seat PG, and Excuse Me G and PG. All four Excuse Me decks are complete.

No playable slots were added or removed. The 801 replacements use their original slot IDs and introduce new premises. The total remains 17,709 entries, including 16,908 original slots still to rewrite. There are 6,824 unfilled slots against the existing editorial targets. The complete bank now contains 13,380 distinct active source IDs and 16,207 normalized structures. Source counts increase where newly written destination cards replace a shared source premise.

## Editorial decisions

The 60-card calibration ran through the batch checker as an offline reference. Production writers overdrafted commissioned slots. Separate quality and audience passes rehearsed the mechanics, checked eligible selections against the current decks and alternatives, and scored each candidate. For R, the reviews separately considered sexual intensity, humor and voluntary participation. Reviews here were editorial desk rehearsals. No human playtest took place.

- **Would You Rather · G.** The window seat versus quiet café becomes a portrait from one ten-second glance or from ten seconds of a friend's description. One voter can prefer what an artist notices directly. Another can value what their friend notices even if it makes the likeness less predictable.
- **Bad Answers Only · PG.** The elevator-music audition becomes a price sticker giving away the supposedly homemade cookies. The setup supports distinct wrong explanations, such as a baking prize, a tiny cookie warranty or an excuse from the guest who forgot to remove it.
- **Letter Categories.** The letter C goes from Animals to Watercraft. Canoe, catamaran and cruise ship offer recognizable starting answers. The final 20 pairs preserve the game's distinct initial letters.
- **Party Trivia.** The first question moves from guessing Australia's capital to comparing Lesotho and Eswatini. The reveal identifies Lesotho and cites the mapped country boundaries.
- **Memory Flash and What’s Missing.** The primary memory banks have 60 newly selected words apiece. Their six-word rounds preserve the original pool size, and the two word lists have zero shared labels.
- **R review.** An ordinary window-seat-versus-booth date dilemma failed intensity. Its comforts and costs gave the room a choice, but the choice did not have an adult sexual premise.
- **R review.** A purchase choice that varied only the box color of the same vibrator cleared the intensity check and failed quality. Neither option changed the experience or gave a sincere advocate anything to defend. Drafts and detailed reviews are kept in the ignored editorial workspace.

## Verification

- The repository's batch checker passed for the calibration and each of the five production batches.
- The catalog validator and inventory generation reported zero issues at `0649eac`. Reconciliation and the slot-ledger verifier found exactly the approved 801 changes in the assembled runtime catalog. Game and tier counts, all partitions, and every slot ID reconcile to the baseline.
- The production Webpack build, route type generation, TypeScript check, lint and all 46 unit tests passed. The public-asset audit scanned 531 browser assets and prerendered responses for fingerprints from all 4,304 After Dark cards.
- A direct HTTP check against the production build compared all 257 anonymous deck responses to their runtime sources, including all 17,709 cards. It checked game and tier metadata, supported card fields, IDs, within-game duplicate signatures, cache headers and four invalid requests.
- All 184 Playwright tests passed in Chromium against the production server. Coverage included anonymous rating selection and delivery, direct entry to all 80 games, advancing and replaying sessions, and responsive layouts.
- A separate Chromium exercise drew every card in all four Excuse Me tiers and all four Gibberish Interpreter tiers, then verified reshuffle. It checked all 433 draws against the final projection, including the unchanged destination decks where the shared source previously supplied content.

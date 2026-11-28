# Batch review and limitations

Two researchers supplied source notes on writing, players and the November 2024 update. Two different writers drafted the cards. A third agent served as mechanic and comedy editor, and an independent audience reviewer rated the displayed turns without seeing the editor’s decisions. A separate catalog pass checked actual engines and representative entries. Cross-game originality checks and final integration followed. No human table participated.

## What happened to the 127 drafts

| Game and tier | Drafts | Selected | Reserve | Revise | Rerate | Reject |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| would-you-rather · G | 7 | 4 | 2 | 1 | 0 | 0 |
| would-you-rather · PG | 7 | 4 | 0 | 2 | 0 | 1 |
| would-you-rather · PG-13 | 9 | 4 | 1 | 3 | 1 | 0 |
| would-you-rather · R | 14 | 8 | 3 | 3 | 0 | 0 |
| most-likely-to · G | 7 | 4 | 1 | 1 | 0 | 1 |
| most-likely-to · PG | 7 | 4 | 0 | 3 | 0 | 0 |
| most-likely-to · PG-13 | 10 | 4 | 2 | 3 | 0 | 1 |
| most-likely-to · R | 18 | 8 | 3 | 2 | 4 | 1 |
| bad-answers-only · G | 7 | 4 | 1 | 2 | 0 | 0 |
| bad-answers-only · PG | 13 | 4 | 2 | 3 | 3 | 1 |
| bad-answers-only · PG-13 | 8 | 4 | 0 | 4 | 0 | 0 |
| bad-answers-only · R | 20 | 8 | 1 | 6 | 4 | 1 |
| **Total** | **127** | **60** | **16** | **33** | **12** | **6** |

Of 52 proposed R cards, the blind intensity reviewer passed 43 and failed nine. A separate boundary veto ruled out one of those 43. For example, the costume gag in `cal-mlt-r-04` depended on a performer accidentally exposing more than the agreed reveal. A different case, `cal-wyr-r-06`, cleared the audience reviewer’s hypothetical-safety test, but the mechanic editor vetoed its real-name-or-identifiable-performance trade-off. Both cuts stand. All 24 selected R cards passed both readers’ intensity and boundary checks.

## Decisions that changed the lineup

- `cal-wyr-pg-06` repeated the premature slow clap from live `most-likely-to-pg-edition-4`. The ant-bridge nomination `cal-mlt-g-05` echoed another game’s `draft-your-crew-event-g-49`. The parking-as-flirting nomination `cal-mlt-pg13-01` reversed the joke in its own live `most-likely-to-pg-13-edition-36` deck entry. All three were cut from selection.
- `cal-bao-pg-05` put a coat on a reserved chair. The independent audience reader saw an everyday G mistake. `cal-bao-pg-12` instead gives wrong-answer players a specific act of mischief and irate guests at a surprise party. Its three rehearsed response directions are in the packet.
- `cal-wyr-pg13-09` introduces a genuine double reading on a pool date. Each choice risks misreading the compliment. `cal-mlt-r-17` gives potential nominees a fictional practical problem; they can earn the nomination through resourcefulness. This changes who might get picked in a run heavy on acting and improvising.
- Match the likely player response as well as the object. A commercial interrupting a playlist for sex led back to a live joke about the same interruption. The three surviving vibrator premises ask for different work: choosing a trade-off, nominating a person for a fictional eulogy, and inventing a wrong explanation for a travel lock. The sandcastle moat is shared imagery, but the pilot’s choice between defending and decorating has its own payoff.

## Originality and playtest status

The comparison covered 127 drafts, 26 separate example texts and 17,709 live game/card mappings. The 153 pilot/example text IDs were distinct. Across 227 whole-card and option comparison strings and 29,492 live comparison fields, normalized equality found zero live text or ID collisions. The reviewers also checked nearest textual matches, two-option reversals, recurring actions, synonyms and likely punchlines. Reading low-overlap semantic matches changed the selections. The independent editor also rehearsed each of the 26 teaching texts, including the deliberately unplayable cuts. The six teaching pairs deliberately compare two tiers. No selected pilot card needed a further cut after the final comparison. This check cannot establish originality against every published game. [Comparison method](../review.md)

The residual risk is sequence fatigue. Many R nominations still invite the room to cast its best performer. During the human test, count repeated nominees and listen for genuinely different reasons to pick somebody. Check whether repeated objects across different games feel familiar in an enjoyable way or stale. Two teaching examples also use a one-star-review setup. Strong desk scores establish neither enjoyment nor replay value. [Human-playtest plan](../playtest.md)

## Verification

The offline batch checker validated the 12 commissions against the real registries and card field rules. The regression tests verified that every selected card appears verbatim in the handout and that a perfect humor score cannot override a failed R intensity verdict. The catalog validator, all 46 unit tests, seven deck-delivery API tests, TypeScript, lint and the production build passed. A static module scan found no calibration imports; a separate scan found none of the 153 candidate/example IDs or 190 distinct player-facing text fields in 531 browser assets and prerendered responses. The catalog sample and API comparisons are documented in the [catalog inspection](../catalog-calibration.md).

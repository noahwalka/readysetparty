# Production deck overhaul handoff

Continue on `content/deck-overhaul` in `noahwalka/readysetparty`. The branch starts from `origin/main` at `1dda440f029117bce7e47f7d496dfd2218ae1f05`. Any device with repository access can use the pushed branch and its ledgers.

## Verified checkpoint

The branch has **11,977 of 17,709 playable entries rewritten and reviewed**. There are **5,732 originals left across 20 games**. The catalog still contains 80 games, 59 rated games and 257 decks. All authored unrated banks are complete. Count to 20 remains procedural. Impression Guess is complete in G, PG and PG-13. Its 88 After Dark entries are the next suggested batch.

- [Progress, baseline and verification](deck-overhaul-progress.md) includes representative before and after examples and both kinds of After Dark rejections.
- [Per-game and per-rating counts](deck-overhaul-counts.csv) includes published counts, rewrites, replacements, additions, removals, pending originals and expansion shortfalls.
- [Stable slot ledger](deck-overhaul-slots.json) is the authority for what still needs replacement. It records the published card and approval hashes for completed slots.
- [Rating and pack inventory](ratings-inventory.md) identifies registries, tiers and served banks.

| Game | G | PG | PG-13 | R | Originals left |
| --- | ---: | ---: | ---: | ---: | ---: |
| 20 Questions | 94 | 46 | 51 | 53 | 244 |
| Alibi | 92 | 71 | 87 | 91 | 341 |
| Don't Laugh | 83 | 91 | 97 | 93 | 364 |
| Emotion Switch | 92 | 67 | 53 | 88 | 300 |
| Fake Movie Trailer | 57 | 63 | 75 | 70 | 265 |
| Finish the Sentence | 99 | 56 | 95 | 98 | 348 |
| Forbidden-Word Interview | 81 | 75 | 80 | 82 | 318 |
| Gibberish Interpreter | 68 | 76 | 74 | 80 | 298 |
| Impression Guess | 0 | 0 | 0 | 88 | 88 |
| Instant Expert | 60 | 63 | 59 | 67 | 249 |
| One-Word Story | 72 | 67 | 66 | 66 | 271 |
| Pitch This | 79 | 72 | 78 | 76 | 305 |
| Questions Only | 46 | 51 | 50 | 49 | 196 |
| Secret Missions | 79 | 62 | 60 | 69 | 270 |
| Story Curveball | 71 | 68 | 71 | 79 | 289 |
| Telephone | 74 | 46 | 47 | 42 | 209 |
| True Story or Fake? | 115 | 89 | 87 | 84 | 375 |
| Two Truths and a Lie | 98 | 91 | 90 | 97 | 376 |
| Who Wrote It? | 93 | 52 | 77 | 87 | 309 |
| Word Imposter | 99 | 57 | 74 | 87 | 317 |
| **Total** | **1,552** | **1,263** | **1,371** | **1,546** | **5,732** |

## Resume work

1. Clone the repository if needed. Fetch and check out `origin/content/deck-overhaul` as a local branch tracking that remote ref. If the branch already exists locally, switch to it and use `git pull --ff-only`. Install the lockfile dependencies with `npm ci` on Node 22.12 or later. Run `npx tsx scripts/deck-overhaul-progress.ts` from the repository root to verify the checkout.
2. Read [AGENTS.md](../AGENTS.md) and the [party-game-content skill](../.agents/skills/party-game-content/SKILL.md). Follow the linked rating, game, research, calibration, rejected-example and review guides. Use the 60-card pilot to understand the standard and keep it separate from the live catalog.
3. Use the ledger to commission only pending slots. Rewrite the actual served decks and compare the published payloads to the intended cards. Inspect base packs, shared adapters, edition overrides and `src/server/decks/after-dark.json` to establish which bank supplies each slot. Keep stable IDs, relevant fields, title/genre and other engine partitions, and source lineage. Count distinct sources separately from playable mappings. Gibberish Interpreter and Story Curveball share 203 equal-text links at this checkpoint. Review each shared prompt in both mechanics.
4. Apply the owner’s tier standards. G is clean, clever and broadly accessible. PG is clean mischief, social mishaps, playful teasing or mild gross-out with no sexual premises. PG-13 needs noticeable suggestion in the premise, such as flirtation, mild innuendo, double meanings or dating embarrassment. R needs unmistakable, non-graphic adult sexual comedy stated on the card before players answer. Review intensity and humor separately and veto a failure of either. Keep play voluntary. Never require sexual activity, nudity, touching, drinking, private disclosure or contacting outsiders.
5. Draft extra candidates and use an independent reviewer where available. Compare adjacent tiers, all relevant live slots, the other drafts and each destination of a shared card. Check exact duplicates, reversed choices, recurring setups and likely punchlines. Rehearse the actual mechanic and label desk rehearsals untested by human players. Run `npm run content:review -- "$reviewed_packet"` on each private packet. Record approved cards with `npx tsx scripts/deck-overhaul-progress.ts --record BATCH "$reviewed_packet"` after integrating the exact selections. The progress report explains the record step and paths.
6. Verify each release projection, then run `npm run validate -- --write-inventory`, `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`, `npm run validate:public` and relevant `npm run test:e2e` suites. For the final release, play through served game mechanics, confirm anonymous access, game IDs, rating isolation, required fields and duplicate-free sessions, and run the full suite. Preserve gameplay, branding, UI and account-free access.

## Transfer and pull request

The branch and ledgers are sufficient to continue. The previous workspace also has a separate private bundle of unshipped drafts and review notes. It is optional and needs to be transferred privately to reuse it. Its contents are work in progress and must clear the normal review and release gates before serving.

Git push to `content/deck-overhaul` succeeded. The cloud session's GitHub PR requests returned `Forbidden`, so there is no verified draft PR from this session. Once the overhaul is complete, the partner can use their GitHub access to check for an existing PR and open one draft from `content/deck-overhaul` into `main`. Include the completed per-game and per-rating counts, representative before and after examples and both kinds of After Dark rejections, actual validation results and any remaining gaps. The owners retain merging and deployment. All editing and pushes belong on the feature branch.

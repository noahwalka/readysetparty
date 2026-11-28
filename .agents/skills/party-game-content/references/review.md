# Reviewing a candidate batch

Commission one game, a tier (or the existing unrated experience), and a number of slots. Name what the room should do and what a failed turn would look like. Sample existing cards near the intended topic, including any upstream or downstream game. A reviewer may dislike a very effective puzzle. Score what the target players are invited to do. **These are editorial judgments.** Real participation, laughter and desire to play again require player observation.

## Run the six stages

| Stage | Evidence to record |
| --- | --- |
| 1. Draft | Give each original version a candidate ID. Note its game, tier, theme, intended payoff and comic mechanism. Overdraft each commission. |
| 2. Game-mechanic review | Read aloud, check fields against the reader, try its pass and rehearse several legal responses. Record clarity, humor and expected interaction separately. |
| 3. Rating and intensity review | Assign the tier using the whole turn. For each R commission record `raunchiness` as `pass` or `fail`, with the reason in `ratingReason`. For a kept R card the adult premise must be clear before anyone answers. |
| 4. Originality and repetition | Compare exact playable units, then paraphrase the closest premises. Scan adjacent tiers and batch order for the same expected answer or joke told through different props. |
| 5. Boundary review | Independently veto unsafe or intrusive turns. Rehearse an unconditional pass. A consent issue remains a veto at any humor score. |
| 6. Revision and final selection | Record keep, revise, rerate or reject. Rank eligible alternatives for variety. A rewrite or new tier needs a fresh decision. Mark each AI-reviewed candidate untested until a human session actually occurs. |

## Score all six dimensions

Score each original, rejected alternative and rewritten version on a 1–10 integer scale. Use the order in the table when recording an array. A 1–3 indicates a broken premise, a 4–6 a substantive rewrite, a 7 a defensible but ordinary result, an 8 strong evidence for this commission, and a 9–10 exceptional specificity or range in the rehearsal. Give a particular reason for any score deciding the outcome.

| Dimension | What earns a high score | A revealing test |
| --- | --- | --- |
| Entertainment value | The turn has a payoff appropriate to the game. Laughter is one payoff. Suspense, discovery, disagreement or a satisfying solution also count. | Finish the turn. Can you point to the beat where another person would want to respond? |
| Originality | Familiar material has an unexpected lens, a particular observation or a fresh trade-off. The deck gains a genuinely different experience. | Remove the nouns. If the same question and answers survive from another card, examine the pair together. |
| Clarity and natural wording | A player can say it in one take and act on it without decoding a second premise. Fields fit their display and timing. | Read it aloud once without the author present. State what a player must do. |
| Audience relatability | The intended audience has multiple routes in, including a hypothetical answer where appropriate. No credential, expensive experience or embarrassing admission is the price of entry. | Try two contrasting player backgrounds and one newcomer to the group. |
| Player interaction | Someone else has a reason to listen, react, vote, infer, build on the answer or attempt a different solution. | Rehearse two turns with different voices. Identify the interaction the card actually enables. |
| Fit for the mechanics | Every field is usable under the *specific* timer, reveal, pass, role assignment or answer rule. Genuine alternatives exist in a choice game. A factual game can have one unambiguous correct answer. | Run the shortest credible turn using the guide for this game. Also test any adapter that consumes this card. |

**Selection rule.** All six scores must be at least 7 and their sum at least 48, i.e. a mean of at least 8. Use the full sum before rounding. A score of 6 vetoes even a 9 average. Safety must independently pass and the rating reviewer’s assigned tier must match the commission. A failed R intensity verdict vetoes selection even when all six scores are perfect. These numerical thresholds are house heuristics. The technical card format must pass too. Meeting the thresholds makes a candidate eligible. Use taste, diversity and available slots to make the final cut. A strong G card can still be the wrong selection for PG.

## Compare beyond exact duplicates

1. Compare the complete playable unit, including both choices, category, answer or secret, instructions and variant mappings. For symmetrical ballots, also try reversing the options. Use the stable `sourceId` to tell deliberate adaptations from accidental copies. Recheck the complete filtered production bank after integration.
2. Blindly paraphrase each premise in plain English, then list the kind of response it invites. Compare those descriptions against other drafts, adjacent ratings and nearby existing cards. Synonym swaps and changed props often produce the same turn. Keep a short reference to the closest relative and explain a material difference or cut the weaker one.
3. Group the batch by theme and joke construction (etiquette rule, role reversal, escalation, choice of convenience, etc.). Look at a run as a player would experience it. A different prop with the same answer, repeated exposure of the same kind of player, or eight equally “quirky” hypotheticals can flatten even a duplicate-free deck. Spread the surviving cards across different play experiences.
4. Strip tier labels and strong language. Can the rating reviewer still explain the audience and emotional stakes? Rework an item whose only differentiator is a profanity or an extra adjective. Record the specific adult premise in the private draft packet or offline calibration exercise.
5. For creative-response games, record **three distinct plausible answers** from different angles. For Would You Rather, give one credible advocate for each side and the cost each accepts. For Most Likely To, try two possible nominees, then test a newcomer or quiet player. The joke should survive a tie and an abstention. For Truth or Dare, test both an easy pass and a willing player's complete turn. Keep dares in the room, voluntary and practical. Check Truth and Dare counts separately.

### Look across games

The batch checker compares the complete card within its game and surfaces word overlap. Also search each distinctive object **together with the action or payoff** across the whole catalog. Include `src/packs/`, `src/content/` and the server's After Dark catalog. Search each dilemma option separately. For example, a new ant parade seemed original until the editor searched for ants *and* a bridge in a different game. Try synonyms, reversed roles, different verb forms and the mechanism without the nouns. Track the two closest live IDs and any decision-changing match. The same prop can survive when players do substantially different work.

For the worked calibration, reviewers compared the **rendered** fields of all game/tier mappings, including adapters. They normalized case, Unicode, whitespace and punctuation, tested complete and reversed choices, and repeated the search with fixed game stems removed. When suitable local tools are available, rank word unigram/bigram TF–IDF and character trigram/four-gram similarity, reading at least the closest two live and two draft results per field and each proposed selection. The pilot used weights of 60% word and 40% character similarity for triage. No score establishes authorship or a semantic match. The low-scoring slow-clap and miniature-bridge cases required reading and targeted phrase searches. The same checks can be done with text search and manual comparisons.

## Record the decision

Use a JSON packet shaped like the [worked public review](pilot.json). Run the command from the repository root:

```sh
npm run content:review -- .agents/skills/party-game-content/references/pilot.json
```

Each commission has `gameId`, `tier` (`null` for an unrated game), `mode` (`write` or `review`), `slots` and `candidates`. For existing cards, set `existingId` to the existing stable `card.id` so the comparison exempts only that card in its original game and tier. Keep revised versions in separate packets. Draft more alternatives than the requested slots for writing. For procedural-only work, document the mechanic check directly. There is no prompt packet to score.

- Keep player-facing fields inside `card`, including the ID and any split, option or answer fields the engine needs. Store `purpose`, `theme` and `structure` beside it.
- QC records the six `scores`, `reason`, `rehearsal` and `novelty`. QC also records its own recommendation in `qcDecision`. A veto from independent QC blocks the current version. The independent audience reviewer supplies `assigned`, `safe` and `ratingReason`. The gate derives audience compliance by comparing the assigned and commissioned ratings. Unrated original games are assessed against G.
- `select` fills a slot. `reserve` records an eligible spare and must pass the same gates. `rewrite` requires a fresh review of the revision. `rerate` sends an otherwise promising idea to another tier for a new review. `reject` retires the version. Record failed candidates as well as the winners. A commissioned slot may stay empty. A different tier is a new commission. Moving the text there requires a fresh comparison to that tier.
- The checker uses the production field rules, compares complete-card signatures within a game across its available banks, counts word-overlap matches, checks numeric gates and reports available coverage of R. Word overlap is a search aid. Editors make semantic, thematic, safety and taste decisions. Use a fresh packet to review a later revision. Keep a reference to the prior decision privately or with the public editorial history as appropriate.
- Store draft R packets under the ignored `private-decks/` directory or in a private editorial workspace. Run the same batch command for every tier. It compares against every published deck, including After Dark. The requested [calibration packet](calibration/README.md) can be reviewed inside the skill alongside its teaching examples. It has no runtime imports. A live-deck promotion is a separate task.

## Earlier public pilot

A writer drafted eight public candidates for four slots. Another agent scored all eight and rehearsed both sides of the choices or three different comic answers. A third reviewed the complete turns independently for audience and safety. Their original QC and rating decisions are recorded alongside the final decisions in the [pilot packet](pilot.json).

| Commission | Selected | Other decisions |
| --- | --- | --- |
| G · Would You Rather | One of four drafts. The choice between finding good books and experiencing a favorite again scored 50/60. | Two drafts echoed live dilemmas. A fourth earned 47/60 because its risky option offered too little in return. One slot stayed open. |
| PG · Bad Answers Only | Two of four drafts. The crosswalk and birthday-song observations scored 53/60 and 52/60. Each produced three different answers in rehearsal. | The shopping-cart prompt scored 49/60, but the independent reviewer classified its object humor as G. It was cut from PG. A microphone prompt repeated a live premise and also missed the commissioned tier. |

The selected candidates illustrate an editorial decision. The live decks do not draw from this packet. No player feedback, laughter, or change in replay rate was measured.

## Close the feedback loop

Use the [human-playtest plan](playtest.md) to test the newer calibration by tier, with privacy-preserving notes and a decision that can be retested.

A first round at a willing table can reveal what desk-play missed. Note the group size and familiarity, whether the reader needed to explain the card, whether there was more than one answer, skips, and whether anyone volunteered to go again. Invite an optional comment such as “Which one would you take out?” Multiple laughs from one outspoken player and comfortable participation by the whole room are different observations. Record aggregate notes with consent. Avoid collecting names, private answers or sensitive histories. Report any small sample as such. Keep a dated note of the wording and the evidence behind changes. If no players participated, say **desk-play only**.

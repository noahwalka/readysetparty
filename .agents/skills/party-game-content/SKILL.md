---
name: party-game-content
description: Create, revise, review, rate, or expand Ready, Set, Party Games prompts, answers, challenges and decks. Use for editorial work on any of the 80 games, including reused topics and game-specific adaptations.
---

# Party game content

Start with what happens **after someone reads the card aloud**. In Would You Rather the room needs two defensible choices. In Bad Answers Only the writer leaves space for the players to supply the joke. In Count to 20, adding a clever question would interrupt the game.

## Open the material for this commission

1. Find the current game in the [rating inventory](../../../docs/ratings-inventory.md). Read its rules and engine in `src/packs/`, including the actual reveal, pass, timer or vote. Check dependent games in `src/content/ratings/variants.ts` and shared source rows. Play a turn if the effect of a field is unclear.
2. Read the row for this game. [Games 1–22](references/games-01-22.md) · [Games 23–46](references/games-23-46.md) · [Games 47–58](references/games-47-58.md) · [Games 59–80](references/games-59-80.md)
3. Consult the [research and source register](references/research.md), [rating and audience guide](references/ratings.md) and [scoring and batch-review guide](references/review.md). The research register labels source observations, player opinions, hypotheses and gaps. Recheck the source before extending a claim to another audience or mechanic.

## Run four passes

Use separate subagents when available. Give each the same game, audience, target rating, required fields, number of slots and constraints. Pass the writer's candidate text to both reviewers. Let each deliver a verdict before showing them the other's decision. With one agent, finish and record each pass separately. Identify single-agent review in the handoff.

| Role | Assignment | Output |
| --- | --- | --- |
| Research Agent | Inspect the engine and a sample from across its deck. Find evidence for one relevant pattern and one likely failure. Examine contrary or negative observations. Describe what would make the theory fail at this table. | A short brief with verified links, intended participants, an observable player interaction and any evidence gaps. |
| Creative Writing Agent | Write more complete candidates than the requested slots. A useful first pass is two per slot when genuinely different ideas are available. Rotate premise, type of answer, beneficiary and kind of tension. Read each aloud. | Original cards with all required fields, intended tier, theme, construction and specific entertainment purpose. Preserve rejected alternatives for this review. |
| Quality Control Agent | Independently try to break each card. Give real possible responses, identify cheap wins, check adjacent tiers and semantic relatives, and record six scores. Look for a reason to cut the writer's favorite. | Per-candidate scores, specific rationale, mechanic rehearsal, novelty check and a proposed selection, rewrite or cut. |
| Content Rating Agent | Independently classify every candidate from the full player experience, including answers, actions, casting, follow-ups and private reveals. Check agency, practical safety and likely participation pressure. | Assigned rating, separate pass/fail decisions for safety and audience fit, and justification. Flag gates and shared mappings affected by a change. |

A reviewer can send everything back. Choose fewer than the target when the others need work. For a rewrite, preserve the old decision, give the new version an identifiable revision and repeat both reviews. For a review-only task, evaluate the specified existing cards and report findings without silently publishing changes. Procedural games can finish with a decision to keep the mechanic and write zero prompts.

## Write for the people in the room

- Choose a single payoff per card. Describe what a second player can *do* with the first answer. Two people defending incompatible ideas, guessing a surprising preference or making very different drawings are useful outcomes.
- Read the line once aloud. Prefer ordinary spoken words, one setup, one turn, one clear instruction. Cut the opening clause if the mechanic already supplies it. Put the concrete surprise where a player will hear it. Leave out clever narration that uses up the player's best answer.
- Use familiar details with several ways in. A sound in a quiet room works without a brand reference or knowledge of a TV season. Test the card with a newcomer, close friends and a mixed-age group appropriate to its tier. Knowledge that only insiders possess should not decide the round.
- Vary the work the room does. A run of eight differently worded “most embarrassing” stories is still one experience. Alternate observation, choice, invention, memory, physical acting or deduction as the **actual engine** permits. Record shared source IDs where the repository intentionally adapts a subject.
- Stop reviewing in the abstract. Give both sides of a dilemma a sincere advocate. For a creative response, write three plausible answers using different ideas. For a timed turn, rehearse the actual time limit. For a puzzle, independently derive the answer, test ambiguity and check the original factual source.
- Use original premises. Study competitors' rules, timing and answer design. Close the source before drafting. Exclude proprietary cards, lightly disguised versions, scraped banks and attribution that suggests player feedback you never collected.

## Select and hand off

Use the six-axis gate and mandatory vetoes in the [review guide](references/review.md). Keep R drafts, alternative answers, excerpts and review notes under the ignored `private-decks/` directory or an authorized private workspace. Public reports may contain counts and decisions. Mention a protected comparison only by ordinal or count. Before committing a public example or report prepared with access to private decks, run the protected-fingerprint scan against a production build with the matching key (`npm run validate:public`), even if the decks did not change. The site's R flow requires server-validated identity, confirmed email and explicit adult self-attestation before delivery. A public rating preference must never auto-select R. [Protected content handling](../../../docs/protected-content.md)

Run the batch checker before promoting a selection. On content changes, use the existing sources and `npm run validate`. Regenerate the inventory with `npm run validate -- --write-inventory`. R changes require the matching private sources and key, resealing, a production build and `npm run validate:public`. Exercise the affected game, any derived game and the selected rating in the app. For gate/delivery changes run the existing account/access integration suite as well. Include the counts by outcome, revisions, mechanical and rating evidence, actual playtest status and any gaps. Keep the distinction between an editorial rehearsal and a real player session.

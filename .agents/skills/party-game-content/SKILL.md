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

## Commission a batch

Use the [role briefs and handoffs](references/briefs.md). Give the researcher the audience and mechanic first. Hand the writer verified findings and open questions, then send complete drafts to someone who did not write them. With one agent, make separate passes and say who did them. Preserve the first verdict when a card is revised. The six stages and vetoes are in the [review guide](references/review.md).

Keep four kinds of claims distinct. The owner defines what belongs in a tier. A source describes a particular creator, product or table. A rehearsal is an editorial estimate. Evidence about our players requires a human session. [Research register](references/research.md) · [Human playtest plan](references/playtest.md)

## Write for the people in the room

- Choose a single payoff per card. Describe what a second player can *do* with the first answer. Two people defending incompatible ideas, guessing a surprising preference or making very different drawings are useful outcomes.
- Read the line once aloud. Prefer ordinary spoken words, one setup, one turn, one clear instruction. Cut the opening clause if the mechanic already supplies it. Put the concrete surprise where a player will hear it. Leave out clever narration that uses up the player's best answer.
- Use familiar details with several ways in. A sound in a quiet room works without a brand reference or knowledge of a TV season. Test the card with a newcomer, close friends and a mixed-age group appropriate to its tier. Knowledge that only insiders possess should not decide the round.
- Vary the work the room does. A run of eight differently worded “most embarrassing” stories is still one experience. Alternate observation, choice, invention, memory, physical acting or deduction as the **actual engine** permits. Record shared source IDs where the repository intentionally adapts a subject.
- Stop reviewing in the abstract. Give both sides of a dilemma a sincere advocate. For a creative response, write three plausible answers using different ideas. For a timed turn, rehearse the actual time limit. For a puzzle, independently derive the answer, test ambiguity and check the original factual source.
- Use original premises. Study competitors' rules, timing and answer design. Close the source before drafting. Exclude proprietary cards, lightly disguised versions, scraped banks and attribution that suggests player feedback you never collected.

## Select and hand off

Keep the rating reviewer’s intensity decision separate from the humor score for every After Dark candidate. Record how this particular mechanic would be funny even if nobody shared any personal history. Cut a premise that needs someone to volunteer a dirty answer before its rating makes sense. [Rating decisions](references/ratings.md)

Use the existing batch checker before promoting any selection. Live content changes additionally require `npm run validate`, a refreshed inventory and play through affected engines and adaptations. Only a separate production commission authorizes editing the live banks. Keep ordinary unpublished R drafts and review notes in the private editorial workspace. The owner-requested [calibration exercise](references/calibration/README.md) is a reusable offline reference for agents. Keep its cards, teaching examples and decisions outside application imports, public assets and deck generators.

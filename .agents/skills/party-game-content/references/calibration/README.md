# Calibration packet

This offline exercise prepares three games for human playtesting. All cards, rehearsals and suggested answers are untested. The packet uses the same commission and card format as the existing editorial checker. Runtime decks have no dependency on this directory.

| Game | What the room does | G | PG | PG-13 | R |
| --- | --- | ---: | ---: | ---: | ---: |
| Would You Rather | Choose between two supplied options, then explain the trade-off. | 4 | 4 | 4 | 8 |
| Most Likely To | Nominate someone for a recognizable behavior or fictional role. | 4 | 4 | 4 | 8 |
| Bad Answers Only | Invent an intentionally wrong answer for a rotating judge. | 4 | 4 | 4 | 8 |
| **Selected** | | **12** | **12** | **12** | **24** |

[Read the 60 selected cards](cards.md) · [All candidate texts and reviews](pilot.json) · [Six intensity comparisons, rejected drafts and revisions](examples.md) · [Batch decisions](batch-review.md) · [Playtest plan](../playtest.md)

## Read a candidate

A commission supplies its game and intended tier. `card` contains the playable fields and ID. `theme` and `structure` name the topic and comic mechanism. `purpose` describes the editorial mechanic assessment. `rehearsal` shows possible answers or nominations invented at the desk. `humor`, `clarity`, `novelty`, `assigned`, `ratingReason`, `raunchiness` and `safe` record distinct judgments. Scores use the six axes in the [review guide](../review.md). The final decision reason accompanies the card.

**Select** means keep for the 60-card pilot. **Reserve** means a reviewed spare outside those 60. **Rewrite**, **rerate** and **reject** retain the reasons other versions were cut. A card must receive a new review before it can move to another tier. The teaching examples are a separate exercise and never count toward the 60.

## Prepare a table

From the repository root, run the existing editorial checker:

```sh
npm run content:review -- .agents/skills/party-game-content/references/calibration/pilot.json
```

Print one chosen tier for your table. Replace `G` with `PG`, `PG-13` or, for adults who opt in, `R`. This prints the selected cards without the editor’s suggested responses.

```sh
node - G <<'JS'
const { commissions } = require('./.agents/skills/party-game-content/references/calibration/pilot.json');
const tier = process.argv[2];
for (const batch of commissions.filter(c => c.tier === tier)) {
  console.log('\n' + batch.gameId);
  for (const { card } of batch.candidates.filter(c => c.decision === 'select')) {
    console.log(card.id, [card.text, ...(card.parts || [])].join('  /  '));
  }
}
JS
```

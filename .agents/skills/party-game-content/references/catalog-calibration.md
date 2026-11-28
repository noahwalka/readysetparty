# Catalog calibration against the new rating brief

## What was checked

On November 28, 2026, the review used checkout `d39353e`, the six pack registries and their play components. The catalog has 80 games. Fifty-nine offer four separate tiers. Twenty other games use original banks and Count to 20 uses a procedural counter. The deck API uses G to address an original experience even though its screen offers no rating switch. The active catalog has 17,709 playable entries, including 4,304 R mappings. Shared sources can produce several playable entries. [Registry](../../../../src/lib/registry.ts) · [Counts by game and tier](../../../../docs/ratings-inventory.md)

The sampling rule was fixed before reading. For each offered game–tier pair and each populated original bank, take the card at zero-based index `floor(length / 2)` in the assembled deck before shuffling. For each filter in Would You Rather, Truth or Dare and Tongue-Twister Showdown, also take the first card of the other group. Read the options, catch, private target, taboo words, emotion, questions, hidden answer or diagram as applicable. This produced **265 planned sample readings** — 61 each for G, PG, PG-13 and R and 21 original cards. Count to 20 received a rules and counter check. The group supplements account for eight extra rated cards and one extra original card.

A local production server returned all **257 valid game–tier or original-deck requests**. Their total card count, every card’s game/tier label and all sampled source fields matched the assembled banks. Three negative controls returned HTTP 400 (R for Count to 20, PG for Letter Categories, and an unknown tier for Would You Rather). These are functional checks. The theme tables below record an editorial reading of the sample. A fixed midpoint can land near similar source constructions or a bank boundary. No human responses were collected, no historical player data was examined and the unsampled cards have not received an individual intensity or boundary verdict in this inspection.

## How selection and card fields work

The picker sends one rating with the start request. G, PG and PG-13 come from the selected key in the assembled public pack. Where a variant adapts another game, the source also comes from that same tier and the destination edition is applied after adaptation. R loads the array for the exact game from the server-side After Dark catalog. An empty rated bank fails instead of falling back. The client checks the response game and rating, supplies only that returned array to the engine and remembers preferences for G, PG and PG-13. R takes an explicit selection on a fresh game page. An existing round’s Play again can reuse the user’s selection. **The route already delivers exclusive pools. The mismatch lies in their editorial membership and the current R picker description**, which allows candid relationships and stronger language without a sexual premise. The UI and runtime were left untouched. [Game session](../../../../src/components/game-session.tsx) · [Serving path](../../../../src/server/serve-deck.ts) · [Public adaptation](../../../../src/content/ratings/catalog.ts) · [R lookup](../../../../src/server/after-dark.ts) · [Current picker descriptions](../../../../src/lib/ratings.ts)

The common stored fields are `id` and `text`. The API adds game, rating and category information; it preserves authored category hints. Social cards use `parts` for actual secondary choices or cues, including an empty array on text-only turns. People ballots and rankings use `options`. A word game’s `extra` may contain a letter, category or possible opposites depending on the engine. An acting card may include `forbidden`, `emotion` or diagram tuples. Private engines read `alternate`, rule examples or a three-question witness interview from the relevant formats. Quiz engines consume hidden answers, accepted wording, numbers, units and explanations. Some banks supply vocabulary for a newly assembled round. For a pilot, keep editorial rehearsal answers, nominated people, sample confessions, real player entries, audience estimates and decisions in review metadata. [Shared entry type](../../../../src/lib/types.ts) · [Per-game validation](../../../../scripts/content-audit.ts) · [Game format details, 1–22](games-01-22.md) · [23–46](games-23-46.md) · [47–58](games-47-58.md) · [59–80](games-59-80.md)

## Where current ratings diverge

Against the [owner’s rating tests](ratings.md), all 61 sampled R mappings would be returned for intensity review. Adult life, awkward romance and a plainly sexual comic premise are different things. Some cards could still make a good turn in a different classification after an independent review. This result covers 61 readings and gives no percentage estimate for the full R library.

| Current R card ID | What a player is asked to do | Specific issue |
| --- | --- | --- |
| `would-you-rather-r-everyday-47` | Choose when to announce or define a relationship. | A credible adult relationship trade-off lacks raunchy stakes on either side. |
| `truth-or-dare-r-truth-6` and `truth-or-dare-r-dare-1` | Assess a first date or deliver a mock breakup speech to an app. | Neither the disclosure nor the actual stage action supplies a full-strength adult comic situation. The split bank needs two different editorial checks. |
| `most-likely-to-r-edition-49` | Nominate someone who admits rehearsing a bad date. | Removing one swear leaves the same awkward-date nomination. |
| `bad-answers-only-r-48` | Invent wrong meanings of a “complicated” life. | A player might decide to make an answer dirty. The displayed setup supplies no adult sexual joke of its own. |
| `reverse-charades-extended-r-39` | Act a seduction interrupted by a robot vacuum. | The interruption is legible on stage. The group receives a lightly suggestive setup and must create any stronger adult specificity. Casting a whole household also leaves the fictional participants’ roles unclear. |
| `forbidden-clues-ensemble-r-45` | Clue the concept of adult responsibilities while avoiding three ordinary related words. | The target and forbidden clues together are about growing up. |
| `two-truths-and-a-lie-r-52` and `true-story-or-fake-from-two-truths-and-a-lie-r-52` | Write statements or tell a story about professional boundaries. | The same tame cue survived in two different private mechanics. Review both destinations, including what someone assigned a true story can decline. |
| `20q-r-65` | Identify a custody handoff by asking yes/no questions. | An adult responsibility is the target. The inference game does not create a sexual comic premise. |

A separate exploratory search for overt adult vocabulary also surfaced `dont-laugh-r-57`. The read-aloud line mentions kink-shaming, then builds its joke around household cushions. The isolated word does not establish the required premise. This targeted example is outside the midpoint counts.

Lower-tier labels also need editorial scrutiny. The sampled PG-13 direct-question Hot Seat card, haircut category in Think Alike and generic introduction in Bad Answers Only can play as ordinary mixed-age turns. Some sampled PG structures, such as a restaurant’s silly dish name or an invented entrance noise, rely on silliness alone. Test whether the **specific printed situation** earns the mischief or suggestiveness promised by its tier. A writer should check the response opportunity and independently apply the tier test when considering a rerate.

## Passing in the room

A player can decline without explaining, performing, revealing private material, drinking, being touched or incurring an editorial penalty. Test that permission at the **individual** and **whole-card** levels. The registry’s `pass` flag describes passing the device. “Hide and pass” conceals a secret; it does not decline participation. Finish game and Change rating are session exits.

| Surface | Available path | Gap that affects writing or a human session |
| --- | --- | --- |
| Conversation, comedy and dares | Skip retires the visible card. Truth or Dare returns to the Truth/Dare choice and awards no points. Hot Seat can pass the spotlight; One-Word Story has Pass turn. Bad Answers Only can move to its next judge without choosing a winner. | A skipped Truth or Dare redraw keeps the named player’s turn. Finish turn rotates it without requiring a performance. A judge’s Skip disables after awarding a point, with Next judge still available. Most other group discussion games do not record an individual abstention. Let people pass aloud. [Social play](../../../../src/packs/social/Play.tsx) |
| Nominations, ballots and predictions | The people pack offers Skip card outside the countdown, ranking and ballot component. No votes or winner are required for this action. | Majority/Minority can score a ballot only when every listed participant has an A/B value. Group Split counts out of the whole roster. Use a group skip when needed. Never record an abstention as a vote or treat silence as a disclosure. [People play](../../../../src/packs/people/Play.tsx) · [Ballot and prediction](../../../../src/packs/people/Votes.tsx) |
| Timed word games and elimination | Judged challenges accept Skip card before a result. The circle and hidden-timer modes offer Skip category. Original rounds also support replacing a seed, word or category. | In Categories, the per-player controls are Valid answer or Eliminate; skipping the category changes the shared topic. In Word Bomb, Pass to hands over a running fuse, while Skip category changes the prompt. Do not frame an opt-out as an elimination or loss. [Word turns](../../../../src/packs/words/TurnGames.tsx) · [Challenges](../../../../src/packs/words/WordChallenges.tsx) |
| Acting, drawing and relay | Revealed clue cards offer Pass without subtracting points. Gibberish Interpreter offers Skip scenario before and during the performance. A relay’s first reader and the chain/guess stages can Skip prompt. | The initial covered clue/relay screen requires a reveal before its card-level skip appears. A host can receive the covered phone and discard the card without making the declining player read or perform. In Back-to-Back Drawing, Skip design appears on the revealed drawing; after time expires, the route to the next design goes through Compare. [Clue round](../../../../src/packs/acting/ClueRound.tsx) · [Relay](../../../../src/packs/acting/Relay.tsx) · [Diagram](../../../../src/packs/acting/DiagramRound.tsx) |
| Secrets, written responses and missions | Private rounds generally offer Skip round; Two Truths and a Lie offers Skip storyteller, optional use of its cue and a redraw while spares last. Secret Missions offers Sit out when reading a mission. | Who Wrote It requires a nonblank answer from each roster member to proceed normally. Alibi needs each witness’s three replies. Skipping the whole round can avoid this, but cannot retain everyone else’s answers and abstain for one person. In Missions, the sit-out decision is visible in the eventual group report. Do not promise private abstention. [Private play](../../../../src/packs/private/Play.tsx) · [Written rounds](../../../../src/packs/private/WrittenRounds.tsx) · [Missions](../../../../src/packs/private/OtherRounds.tsx) |
| Puzzles and counters | Trivia, memory and 20 Questions have a shared skip; even the 20 Questions handoff permits Skip round before reveal. Count to 20 needs no content pass. | Closest Guess Wins requires a number for every listed player to score. It permits a whole-round skip. Avoid claims that each listed player can abstain while the remainder are scored. [Quiz round](../../../../src/packs/quiz/QuizRound.tsx) · [Private target](../../../../src/packs/quiz/TwentyQuestions.tsx) · [Numeric guesses](../../../../src/packs/quiz/NumericPlay.tsx) |

## Rated sample by game

These are short descriptions of the midpoint observations in G, PG, PG-13 and R. They identify the turn being discussed without reproducing the card bank. The group supplements are listed separately below.

| Extra group sample | G | PG | PG-13 | R |
| --- | --- | --- | --- | --- |
| Would You Rather, Imaginary | narrated walk / applauding trees | fridge-magnet ghost / posture goblin | visible crush / audible attraction | alternate spouse / alternate single self |
| Truth or Dare, other choice | truth about journey comforts | shoe-shop mime | pickup line delivered as a weather report | breakup speech to an app |

| # | Game | G | PG | PG-13 | R |
| ---: | --- | --- | --- | --- | --- |
| 1 | Would You Rather | large mural / tiny town paintings | long menu / silly dish names | private / bewildering public compliment | announce a relationship / define it privately |
| 2 | Never Have I Ever | watching a spider rebuild | hiding a hiccup | concealing a smile | suggestive playlist in a family car |
| 3 | Truth or Dare | mime a color experiment | invent an entrance noise | improve a second date | give a mediocre date another chance |
| 4 | This or That | acorns / mushrooms | spoiler / misquoted ending | last dance / first song | flirting while cooking / fixing things |
| 5 | Hot Seat | sketchbook cover | forgetting an introduction | direct question from a friend | overnight bag priorities |
| 6 | Unpopular Opinions | humming as participation | pointing at the menu | replies delayed on purpose | bringing one’s pillow |
| 7 | Overrated or Underrated | aimless boat ride | talking to the GPS | keeping an outfit | office “spouse” convention |
| 8 | Rank It | model boats, trains, gliders | grape catch, book balance, coin spin | outfit, bio, message | helping someone move |
| 9 | Take the Deal? | library robot / extra book | leftovers / bedtime ritual | conversation / confess band ignorance | four-day workweek / book-club day |
| 10 | One Has to Go | containers | silly occasion outfits | book and film genres | mementos of a breakup |
| 11 | Defend the Ridiculous | number eight’s parade | compliment curtain call | which verse to send a crush | caring about vacuum cleaners |
| 12 | What Would You Do? | following a flock-shaped arrow | a sneeze triggers opera | apology before a party | complicated inherited heirloom |
| 13 | Most Likely To | counting train bridges | burnt toast as art | receipt smiley anxiety | rehearsing a bad date |
| 14 | Who Knows Me Best? | extra bag pocket | ignored by an automatic door | care package after heartbreak | closets / duvets in a second marriage |
| 15 | Majority Wins | lighthouse / cave | pep talk / drumroll | blunt / polite rejection | surnames after marriage |
| 16 | Minority Wins | musical mice / serious ducks | backward jumper / funny socks | voice notes / bad cooking photos | friend’s breakup interrupts date |
| 17 | Think Alike | bookend substitutes | escaped sandwich fillings | salvage a bad haircut | landlord’s listing exaggerations |
| 18 | Predict My Ranking | three growing spaces | alarm sounds during toast | three crush situations | time away from chores, work or holiday logistics |
| 19 | Group Awards | domino steady hand | laundry-label dramaturgy | five-word apology | sitting next to a date’s ex |
| 20 | Draft Your Crew | tactile map team | giant borrows seesaw | retract yearbook quote | date-night calendar planners |
| 21 | Find Common Ground | tours of old buildings | imitating noises | date-invitation details | brunch questions to avoid |
| 22 | Guess the Group Split | wrong turn as adventure | reviewing one’s sandwich | bad pickup line as joke | hypothetical wedding budget |
| 23 | Name Five | crescent-shaped objects | untimely squeaks | slow-dance details | labeling boxes for a move |
| 24 | Categories | railway station | pretend band objects | friendship debates | interview-like date phrases |
| 31 | Don't Say Yes or No | saving a fancy sticker | overexplained rules and lost | bad pickup line as a joke | friend abandons dating rules |
| 32 | Forbidden Letter | assembled gift, no B | candy sorting, no M | book recommendation as flirting, no P | soundproof neighborhood, no P |
| 33 | No "Um" Allowed | backpack guest room | bake-sale sampler reviews | old usernames explain themselves | destination wedding savings plan |
| 34 | Word Bomb | library objects | rainy-day fort accessories | spoiled comment threads | responsibilities of a fun aunt |
| 35 | Charades | making a daisy chain | packing a pool float | comparing platform-shoe heights | jacket-toss wardrobe failure |
| 36 | Reverse Charades | hanging paper lanterns | astronauts and loose noodles | repairing a corsage | seduction interrupted by a robot vacuum |
| 37 | Guess the Word | cardboard | singing in the shower | one-sided conversation | breakup settlement |
| 38 | Forbidden Clues | dandelion, three barred clues | prank buzzer, three barred clues | yearbook quote, three barred clues | “adulting,” with bills and responsibility barred |
| 39 | Forehead Guess | cinnamon | singing in the shower | text typo | breakup settlement |
| 40 | One-Word Clues | paper airplane | duck-face selfie | wallflower | relationship status update |
| 43 | Impression Guess | carousel operator | fishing guide catching socks | online status newscaster | morning-after breakfast exit coach |
| 44 | Emotion Switch | ripe pear / gratitude | rolling donut / panic | overheard voice note / panic | mortgages / desire |
| 45 | Gibberish Interpreter | framed napkins | lecture receives wrong trophy | invented band booked for a gig | renter discovers borrowed real-estate photo in a dating profile |
| 46 | Telephone Charades | leading a parade | packing a pool float | comparing platform shoes | squeezing a divorce cake into a fridge |
| 47 | Bad Answers Only | calendar makers and spare days | menu in the guest book | introducing strangers | meaning of a “complicated” life |
| 48 | Finish the Sentence | straight shelf | disqualified windmill | calculated response delay | previous tenant’s romantic memento |
| 49 | Pitch This | bucket for shells | push-door fanfare | embarrassing yearbook pen | dating bio about emotional availability |
| 50 | Excuse Me! | lighthouse costume at chess | plant in team huddle | seat for unresolved tension | lease renewal asks about the future |
| 51 | Fake Movie Trailer | lost shadows / fantasy | webcam wink / farce | heart error / tech romance | sensible midlife crisis / road comedy |
| 52 | Instant Expert | furniture coronations | meeting doodles as cave art | redirecting lunch talk | storage habits as compatibility |
| 53 | One-Word Story | pebble concert ticket | kazoo solo improves | fifth goodbye | anniversary monthly increase |
| 54 | Story Curveball | coin grows mint | chore assigned to a legend | same route after goodbye | ex’s streaming profile |
| 55 | Questions Only | lemonade in rain gauge | microphone transmits asides | swapped yearbook quotations | breakup podcast reviews |
| 56 | Forbidden-Word Interview | insect passengers | doorway championships | polite guest responses | fact-checking dating bios |
| 58 | Don't Laugh | sock opera preferences | emergency salad | swans and geese in a love note | credit-card relationship pun |
| 59 | Two Truths and a Lie | souvenir | overly serious game | live microphone | professional boundaries |
| 60 | True Story or Fake? | old photograph | overly serious game | pointless online debate | professional boundaries |
| 61 | Word Imposter | stethoscope | laser tag | apology text | timed sabbatical |
| 62 | Odd Word Out | tentacle / fin | awkward wave / failed high five | first impression / awkward introduction | ring appraisal / jewelry insurance |
| 64 | Secret Missions | nature-documentary narration | “professional potato” in a story | replying with “k” | merger-proposal dinner invitation |
| 65 | Who Wrote It? | giant borrows umbrella | slow shopping trolley brag | what to avoid saying during a slow dance | realistic dating notification |
| 66 | Alibi | banner in windy park | toy hamburger styling | one-day romance anthem | roommates’ freezer dispute |
| 75 | 20 Questions | atlas | duck-face selfie | awkward mirror selfie | custody handoff |
| 76 | Telephone | awake pigeons | notebook sketch of a boot | walking together after goodbye | airline baggage relationship pun |
| 77 | Draw and Guess | daisy crown | burger with mustache | empty balcony serenade | mattress halves divided by a moat |

## Original experiences

Each row describes its midpoint reading or the procedural check. The second Tongue-Twister Showdown sample covered the other difficulty. The authored item, hidden result and instructions are different editorial units.

| # | Game | Original bank or procedural observation |
| ---: | --- | --- |
| 25 | Letter Categories | D paired with jobs. The letter and label must afford several answers. |
| 26 | Alphabet Race | Explorer discoveries. The software traverses the alphabet. |
| 27 | Last-Letter Chain | Canyon, with optional nature theme. N must lead to another legal word. |
| 28 | Rhyme Round | Ring. Spoken responses must rhyme. |
| 29 | Word Association | Paint. Players supply the association chain. |
| 30 | Opposite Attack | Rise, with fall and sink as acceptable opposites on reveal. |
| 41 | Sound Effects Only | Departing train. The performer supplies nonverbal sound. |
| 42 | Hum the Tune | The Blue Danube. The hidden title supplies a hummable tune. |
| 57 | Tongue-Twister Showdown | Brick bakers in the Tricky group and mint mittens in Warm-up. Repetitions come from the UI. |
| 63 | Guess the Secret Rule | Adjacent AR spelling rule, with two accepted and two rejected examples for the keeper. |
| 67 | Party Trivia | Quito, with an equator-distance explanation and a dated geographic source. |
| 68 | True or False | Bangkok versus Beijing latitude, a true/false reveal with explanation and source. |
| 69 | Closest Guess Wins | Checkerboard squares of all sizes. The calculation sums eight squares for a total of 204. |
| 70 | Higher or Lower | Three to the fourth versus four cubed. Both values and the shared units are recorded. |
| 71 | Emoji Puzzles | Bread, cheese and fire. The food category and acceptable alternate sandwich wording matter on reveal. |
| 72 | Riddle Race | Carousel horse. The explanation addresses competing guesses. |
| 73 | Memory Flash | Acorn. It is one item in a six-word recall set. |
| 74 | What's Missing? | Peacock. One item disappears from the generated set. |
| 78 | Back-to-Back Drawing | Bridge made from two triangles and one bar. Shape tuples and their coordinates match the text. |
| 79 | Count to 20 | No stored card. The host increments or restarts the shared count. |
| 80 | Memory Chain | Detective’s notebook. Players supply successive remembered clues. |

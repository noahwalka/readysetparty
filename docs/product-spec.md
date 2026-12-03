# Ready, Set, Party Games product specification

## Current shared-device release

The public site offers all 80 games through one shared device. People can enter, play, choose any supported rating and favorite games without signing in. This revision updates the homepage, audience selection, storage and deck delivery. The original brief below preserves the per-game requirements. [Current inventory](ratings-inventory.md)

### Homepage and navigation

The homepage uses the game-night lounge composition, existing brand logo, “Less scrolling. More laughing.” headline, **Find a Game** library link and **Surprise Us** random-game action. Readers can continue to eight featured games, browse categories, explore After Dark and revisit recently played games. The library, Favorites and individual game rules have direct routes. The responsive layout keeps the headline and actions readable beside the neon question-mark cards and dice.

### Ratings and local play

- Fifty-nine games offer G (Everyone), PG (Playful), PG-13 (Spicy) and R (After Dark, 18+). The other 21 keep the original experience. These are the site's editorial classifications.
- The rules screen defaults to G on a new device. A previously saved G, PG or PG-13 choice can become the initial selection. R requires a deliberate choice within the current game and is never saved as a default. The After Dark directory opens a game's rules.
- Selecting a rating and starting a game fetches that game's deck from its public runtime endpoint. A fresh checkout can serve all four ratings. Adult labels communicate the intended audience. Optional accounts are for saving favorites and history. [Deck contract](deck-delivery.md) · [Account setup](auth-setup.md)
- Guests save favorites and timestamped play history on the device. Signed-in users can save them privately across devices when the Supabase provider is configured. Group size and the last G, PG or PG-13 choice stay device-local. Active play keeps names, secret roles, votes, answers and scores in memory. Players control reveal and conceal during a private handoff.
- The live catalog has 24,533 playable entries. Each rated game supplies at least 100 entries per audience. Truth or Dare supplies 100 truths and 100 dares per audience. Original experiences account for 483 entries. [Expansion report](deck-expansion.md) · [Classification rules](ratings-plan.md) · [Earlier editorial history](content-overhaul.md)

## Original brief

Build a complete, playable first version of my website, "Ready, Set, Party Games," in the connected repository. Implement the application, content, and tests. Do not stop at a plan, a landing page, or a grid of nonfunctional game cards.

PRODUCT AND SCOPE

The audience is teenagers, college students, and adults playing together in the same room. The default experience uses ONE shared phone, tablet, or laptop. People talk, act, guess, and vote in person; the website supplies prompts, timers, private reveals, and optional scoring.

Include ALL 80 games specified below. Variations may share components, but each named game must be discoverable, deep-linkable, and playable with its own rules and appropriate behavior. A prompt-only game can be simple; a secret-role or memory game cannot be disguised as a generic prompt deck.

No accounts, downloads, database, paid APIs, AI-generated prompts at runtime, online multiplayer, camera/microphone access, payments, ads, or tracking services in this version. Do not claim offline support unless it is actually implemented and tested.

FIRST: INSPECT THE REPOSITORY

Read applicable AGENTS.md files, README, source code, package configuration, and existing tests. Preserve working functionality, existing assets, and unrelated changes. Reuse the project's framework, package manager, and conventions; do not replace an existing app unnecessarily.

If the repository is empty, use Next.js, TypeScript, and Tailwind CSS with mutually compatible, supported stable versions. Verify setup against current documentation. Keep dependencies minimal and use the existing lockfile, or npm for a new project.

Save this brief in docs/product-spec.md. Create docs/build-progress.md with all 80 games, implementation milestones, content counts, testing status, and known issues. Briefly explain your approach, then begin implementation in the same task. Make sensible reversible decisions rather than stopping for cosmetic questions. Ask only about actual blockers or consequential actions outside this scope.

Do not expose credentials, overwrite unrelated work, force-push, push to the default branch, merge, deploy, purchase services, or change billing. Leave changes ready for review and report their actual Git status.

VISUAL DIRECTION

Use the exact brand name "Ready, Set, Party Games," including both commas. Make it cool, polished, and social, not childish, casino-themed, or corporate-dashboard-like.

Use a dark charcoal/deep navy background, readable off-white text, restrained violet/cyan accents, rounded cards, clear typography, and generous spacing. A subtle ring motif is appropriate. Avoid excessive neon glow, confetti, decorative popping lines, or busy backgrounds.

Use an approved logo only if it is actually available in the repository or task attachments. Otherwise create a clean text wordmark; do not invent an approved asset or depend on images from another conversation. Keep assets local and use a consistent icon family. Motion should be subtle and respect reduced-motion preferences.

Suggested homepage headline: "One phone. Everyone in."
Suggested supporting text: "Pick a game, gather your people, and get the party started."
Primary action: "Find a game." Secondary action: "Surprise us."

PAGES AND NAVIGATION

Build a polished homepage, an all-games directory, useful category views, individual game pages, and a working not-found page. Use stable routes such as /games/would-you-rather. Every route must work when loaded directly or refreshed.

Feature these eight games prominently: Would You Rather, Most Likely To, Never Have I Ever, Truth or Dare, Charades, Name Five, Categories, and Bad Answers Only. Call them "Featured," not "Most popular" unless popularity is actually measured. Do not invent reviews, player counts, or testimonials.

The directory needs search, category filters, suitable-player-count filtering, equipment labels, favorites, and a random-game action that respects active filters. Handle empty results clearly. Save favorites, recent games, and non-sensitive preferences locally, with a clear reset option.

Game cards show the name, a useful short description, recommended player range, category, equipment, and whether the phone gets passed around. Distinguish recommendations from hard minimum-player requirements. Paper-and-pen games must say so before starting.

Each game page provides concise rules, setup only when needed, large readable gameplay, relevant controls, easy replay, and navigation back to the library. Simple conversation games should launch without mandatory names or a setup form. Use player/team setup where the mechanics genuinely require it. Show results only where meaningful; do not force competitive scoring onto conversation games.

Include appropriate page titles, descriptions, semantic headings, crawlable game explanations, and a sitemap. Make the production base URL configurable rather than inventing a domain. Do not index private gameplay state or put it in URLs.

SHARED IMPLEMENTATION

Use a typed game registry with stable IDs/slugs, categories, rules, equipment, player constraints, engine type, content references, and supported settings. Keep content separate from UI. Reuse engines for prompt decks, timed challenges, clue rounds, voting, private reveals, quizzes, and facilitated activities; add specialized logic where needed. Avoid one giant component or 80 copied implementations.

Only expose settings that work and have content behind them. Shuffle without repeating within a session until the deck is exhausted. Then offer an explicit reshuffle or finish. Do not silently cycle through a tiny deck. Support skip without punishment.

Timers must support appropriate start/pause/reset behavior, clean up on navigation, avoid duplicate intervals, and behave predictably when the tab is backgrounded. Derive remaining time from a deadline rather than counting interval ticks. Document the chosen pause policy. Sound is optional and user-controlled; every audio cue also has a visible equivalent.

Support optional manual scoring with correction/undo. Human players judge spoken answers, acting, drawing, and rule violations. Do not pretend the application can hear, see, or automatically validate these actions.

Private information requires a deliberate flow: "Pass to [player]" -> "Reveal" -> "Hide and pass." Conceal it when leaving the screen or backgrounding the app. Hidden prompts and roles must not remain visible in the accessibility tree or ordinary back navigation. Keep private answers/roles in memory, not local storage, URLs, logs, or analytics. This is casual pass-and-play concealment, not tamper-proof security against the device owner. Explain that refreshing resets a private game.

Render player-entered text safely as text, validate lengths and required fields, and provide sensible default player names. Handle unavailable/corrupted local storage gracefully. Do not require a backend for local party sessions. Load game content on demand where practical.

ALL 80 REQUIRED GAMES

Implement the following specific versions. Include rules for turn order, judging, ties, and ending the game where relevant. The app facilitates in-person actions rather than trying to automate everything.

A. Conversation and choices

1. Would You Rather: Show two dilemmas. Players choose and explain aloud. Include next, skip, and category selection.
2. Never Have I Ever: Show experience prompts. Explain the finger-counting version; no drinking requirement.
3. Truth or Dare: Let the current player choose a truth or dare. Use separate decks, a skip action, and optional turn rotation.
4. This or That: Show fast, lightweight preference pairs rather than elaborate dilemmas.
5. Hot Seat: Rotate the spotlight between players and give each a sequence of questions, with an optional turn timer.
6. Unpopular Opinions: Show discussion topics and invite players to defend their opinions.
7. Overrated or Underrated: Show an item or experience and ask players to choose one verdict.
8. Rank It: Show three to five things for players to rank aloud and debate.
9. Take the Deal?: Show a tempting reward with an absurd downside. Players accept or reject it.
10. One Has to Go: Show four options. Players eliminate one and explain why.
11. Defend the Ridiculous: Assign an absurd opinion and give a player a short timed defense.
12. What Would You Do?: Show imaginative hypothetical situations for group responses.

B. People in the room

13. Most Likely To: Show a scenario and a short reveal countdown so everyone can point simultaneously.
14. Who Knows Me Best?: Ask a question about the featured player. Others guess aloud before that player answers. Allow manual points and rotate players.
15. Majority Wins: Everyone chooses A/B simultaneously. The host records each player's choice; calculate points for the larger group. Ties score zero.
16. Minority Wins: Use the same voting flow, but award the smaller nonempty group. Ties and unanimous rounds score zero.
17. Think Alike: Give a pair a category, count down, and have them answer simultaneously. Manually mark a match for a point.
18. Predict My Ranking: One player privately orders three options. Hide their ranking while others predict aloud, then reveal and score manually.
19. Group Awards: Present playful award categories for an in-person vote. Keep awards lighthearted rather than humiliating.
20. Draft Your Crew: Give a fictional mission and roles. Players assign people in the room to those roles and defend their choices.
21. Find Common Ground: Give a topic and challenge the group to find three non-obvious shared answers.
22. Guess the Group Split: Record a player's predicted number of yes votes, then the actual count. An exact prediction earns a point.

C. Timed words and quick thinking

23. Name Five: Give a category and an adjustable short timer. Players name five valid items; the group judges success.
24. Categories: Players take turns naming items without repeats. Include an optional per-turn timer and manual elimination/round reset.
25. Letter Categories: Generate a playable letter/category combination. Players answer aloud; allow skipping difficult combinations.
26. Alphabet Race: Work through a category from A to Z with visible letter progression and an explicit skip rule.
27. Last-Letter Chain: Start with a word. Each spoken answer must begin with the previous word's last letter. Include optional categories and manual judging.
28. Rhyme Round: Supply a starting word and take turns producing new rhymes under an optional timer.
29. Word Association: Supply a seed word and facilitate a rapid association chain with manual challenges.
30. Opposite Attack: Show a word, allow a quick response, and reveal acceptable opposite answers for group judging.
31. Don't Say Yes or No: Supply interview questions and a timed turn. Mark a loss manually when the player uses either forbidden word.
32. Forbidden Letter: Supply a topic and forbidden letter. The player answers without words containing that letter; humans judge.
33. No "Um" Allowed: Give a topic and a 30-second speaking challenge. Let the group mark success or a slip.
34. Word Bomb: Run a hidden randomized deadline while players pass the phone after valid answers. Passing changes the holder but MUST NOT reset the deadline. Show a clear expiration state and optional sound.

D. Acting, describing, and guessing

35. Charades: Privately show acting prompts, run timed turns, and provide correct/pass controls with optional team scoring.
36. Reverse Charades: Give the acting group a prompt while one teammate guesses. Reuse timed-round controls with the correct role instructions.
37. Guess the Word: Give a clue-giver a target word to describe without saying it. Count manually marked correct answers during a turn.
38. Forbidden Clues: Show a target plus three forbidden clue words. A human referee judges violations; support pass/correct/violation.
39. Forehead Guess: Show very large words facing the group while the holder guesses. Use helper-operated correct/pass controls; do not require tilt sensors.
40. One-Word Clues: Show a target to clue-givers and explain that each may give only one word. Support reveal and manual scoring.
41. Sound Effects Only: Supply objects/actions to communicate through nonverbal sounds. Include timed guessing controls.
42. Hum the Tune: Privately show song titles for players to hum. Do not include recordings, lyrics, or external music integrations.
43. Impression Guess: Privately show recognizable character/public-figure names or character types for impressions; no generated voice or likeness assets.
44. Emotion Switch: Pair an ordinary sentence with a hidden emotion. The actor reads it accordingly while the group guesses the emotion.
45. Gibberish Interpreter: Assign a speaker, interpreter, and scenario. Time the improvised performance; scoring is optional and manual.
46. Telephone Charades: Reveal an action only to the first player, guide sequential handoffs, then reveal the original after the last person's guess.

E. Comedy, creativity, and storytelling

47. Bad Answers Only: Show an ordinary question. Players give intentionally wrong funny answers; rotate a judge and allow manual winner selection.
48. Finish the Sentence: Show funny sentence starters; the group votes on the best completion.
49. Pitch This: Give a terrible invention and time a short sales pitch.
50. Excuse Me!: Give an awkward fictional situation and challenge players to invent the best excuse.
51. Fake Movie Trailer: Supply an original made-up movie title and genre for an improvised trailer.
52. Instant Expert: Give an absurd imaginary subject for a confident timed explanation.
53. One-Word Story: Supply a starter and track turns while each player contributes one spoken word.
54. Story Curveball: Introduce a new required character, object, or event on each storytelling turn.
55. Questions Only: Supply a scene and timer. Players converse only in questions; violations are marked manually.
56. Forbidden-Word Interview: Supply an interview topic and three forbidden words for the interviewee. Include question suggestions and a timer.
57. Tongue-Twister Showdown: Supply original tongue twisters with repeat-count/difficulty settings and manual success/failure.
58. Don't Laugh: Supply absurd lines to read with a straight face. The group judges whether the reader laughed.

F. Bluffing and private information

59. Two Truths and a Lie: A player privately enters three statements and marks the lie. Hide the selection, let the group vote aloud, then reveal it.
60. True Story or Fake?: Privately assign a storyteller either a true-story or invented-story challenge with a topic. Allow skipping unsuitable topics. Reveal the assignment after the group votes.
61. Word Imposter: Require at least three players. Randomly assign one imposter; everyone else privately receives the same word. Guide clue giving, record the final group accusation, then reveal roles. The group wins if correct; otherwise the imposter wins. Allow one revote for ties; an unresolved tie means the imposter survives.
62. Odd Word Out: Give most players one word and one player a related word without labeling anyone's role. Guide clues, accusation, and reveal. Use an explicit tie rule.
63. Guess the Secret Rule: Privately show one rulekeeper a pattern with accepted/rejected examples. Others propose examples aloud; the rulekeeper judges. Provide final rule reveal.
64. Secret Missions: Assign each player a harmless private task. Keep missions hidden during play; allow manual completion tracking and an end-of-game reveal.
65. Who Wrote It?: Collect one private answer per player through hide-and-pass screens. Shuffle answers while preserving authors internally. Show each answer for group guessing, then reveal its author. Do not expose authors early, including when answers happen to match.
66. Alibi: Give two players a fictional scenario and preparation timer. Ask each the same questions separately, record answers without exposing the first person's answers to the second, then reveal side-by-side for manual matching and scoring.

G. Trivia, puzzles, and memory

67. Party Trivia: Provide questions, hidden answers, brief explanations, and optional manual team scores.
68. True or False: Provide statements, a choice, and a reveal explaining the correct answer.
69. Closest Guess Wins: Collect numerical guesses, reveal a verified answer with units, calculate absolute differences, and award tied closest guesses equally.
70. Higher or Lower: Compare two compatible, clearly defined quantities. Reveal verified values and handle equal values explicitly.
71. Emoji Puzzles: Show emoji clues for phrases, activities, foods, or titles, with answer reveal and reasonable accepted alternatives.
72. Riddle Race: Show original riddles with optional timers, hidden answers, and manual scoring.
73. Memory Flash: Briefly display a randomized list of distinct words, fully hide it, collect recall entries, then reveal and score unique correct items case-insensitively. Duplicate entries must not earn extra points.
74. What's Missing?: Show distinct items, hide them briefly, then show the same set minus exactly one item. Collect a guess and reveal the missing item.
75. 20 Questions: Privately show one player a target. Provide a visible question counter up to 20 and solved/failed/reveal controls; questions and answers happen aloud.

H. Group and paper-assisted games

76. Telephone: Privately show a sentence to the first player, guide the whisper chain, and reveal the original after the final spoken version.
77. Draw and Guess: Supply private drawing prompts, a timer, and manual team scoring. Clearly require paper and pens; do not build a drawing canvas.
78. Back-to-Back Drawing: Supply simple original geometric designs for one person to describe while another draws on paper. Include a timer and comparison reveal.
79. Count to 20: Explain counting without fixed turns and restarting on simultaneous speech. Provide manual progress/restart controls; do not imply microphone-based detection.
80. Memory Chain: Give a starter/category and track turns as players repeat and extend a spoken list. Provide manual successful-turn, mistake, and restart controls without displaying answers during recitation.

CONTENT REQUIREMENTS

Provide at least 20 distinct, usable entries for each game that depends on a content bank. Provide at least 40 for each of the eight featured games. Truth or Dare must have at least 20 truths and 20 dares. Structured entries such as target-plus-forbidden-words count as one complete entry, not four. Games driven by user input or procedural mechanics do not need artificial filler decks.

Create original writing with varied situations, difficulty, and humor. Do not copy competitor prompt packs, game branding, lyrics, or artwork. Avoid trivial template variations merely to inflate counts. Only offer categories/difficulties with sufficient actual content, and document smaller category sizes honestly.

Keep default content appropriate for teenagers and adults: no explicit sexual prompts, forced disclosure, humiliation, dangerous dares, pressure to drink, unwanted contact, or contacting strangers. Every personal prompt and dare can be skipped without penalty.

Verify factual quiz content with reliable sources and record source URLs and review dates in content metadata. Prefer stable facts. For quantities, include units, definitions, and relevant dates. Do not fabricate sources or use disputed answers as certain. If source access is unavailable, use independently checkable math/logic questions rather than inventing factual verification.

Have validation report actual content counts, duplicate IDs, missing answers, malformed entries, invalid game mappings, and empty settings. Do not hide thin content behind fake counters.

IMPLEMENTATION ORDER

Work in milestones within this task:
A. Inspect, document the plan, build the design system and game registry.
B. Deliver the homepage, directory, and eight featured games end to end.
C. Add the remaining prompt, timed, acting, and facilitator games.
D. Implement private-information, voting, quiz, and memory mechanics.
E. Complete content, accessibility, responsive polish, tests, and documentation.

Continue beyond the first eight toward all 80. After each milestone, run relevant checks, fix failures, and update docs/build-progress.md. Prefer a working increment over a large untested code dump.

TESTING AND ACCEPTANCE CRITERIA

Use the repository's existing test tools or add a lightweight unit-test setup and browser tests such as Playwright where supported. Provide real commands for development, type checking, linting, testing, and production builds. Do not add scripts that falsely succeed without checking anything.

Verify:
- Exactly 80 distinct required games exist in the registry, are discoverable, and have working direct routes.
- Each game has correct rules, valid setup, real content/mechanics, a usable play flow, and a replay/reset path. No "coming soon," dead buttons, or generic placeholders.
- Automated route/start smoke tests cover all 80; deeper interaction tests cover every engine and every specialized mechanic. Starting a page alone is not proof the gameplay works.
- Search, filters, favorites, random selection, empty states, direct refreshes, and invalid slugs behave correctly.
- Shuffling exhausts decks correctly; scoring, undo, ties, unanimous votes, player validation, timer cleanup, and Word Bomb's non-resetting deadline are tested.
- Secret-role assignment, reveal/hide transitions, anonymous author mapping, and concealment across navigation behave correctly.
- Memory games actually hide stimuli; recall scoring and missing-item generation are correct; numeric quizzes handle units, ties, and invalid input.
- Layout works at approximately 360px, 390px, 768px, and 1280px widths without horizontal overflow. Gameplay controls are comfortable to use one-handed.
- Keyboard navigation, visible focus, labels, contrast, dialogs, reduced motion, and roughly 44px minimum touch targets work. Do not make screen readers announce every timer tick.
- No uncaught console errors, broken assets, misleading claims, exposed secrets, or unnecessary network calls are introduced.
- Type checks, lint, tests, and a production build pass. Run the browser and inspect representative screens when tooling permits; capture screenshots of the homepage, library, a timed game, and a private-reveal game.

Distinguish tests actually run from manual checks and unverified assumptions. If browser tools or dependency installation are blocked, report the exact blocker instead of claiming the checks passed. Do not delete tests or weaken assertions just to obtain a green result.

HANDOFF

Update README with exact installation/start/build/test commands, environment requirements, architecture, how to add games and content, local-storage behavior, private-session limitations, and deployment instructions without deploying.

Finish with a concise report of what was built; how to run it; actual game/content counts; test commands and results; known limitations; and whether changes are local, committed, pushed, or in a PR. Separate implemented from verified.

If tool/session limits prevent completion, leave the app runnable, record precisely what remains in docs/build-progress.md, and report the real completion count. Never claim all 80 work if they do not.

Start by inspecting the repository, then implement the website.
---

## Historical ratings revision

An intermediate release introduced four ratings, account-based access to After Dark, and cross-device preferences. It also established the per-tier editorial targets and stable card metadata used in the current game catalog. The current release uses anonymous public runtime delivery and device-local preferences. Historical audit and test figures for the earlier release are preserved in the editorial record. [Editorial release record](content-overhaul.md)

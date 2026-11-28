import type { Game } from "@/lib/types";

type Definition = [
  number,
  string,
  string,
  string,
  string,
  number,
  [number, number],
  string[],
];
const definitions: Definition[] = [
  [
    35,
    "charades",
    "Charades",
    "Act out a secret prompt while everyone else tries to read your moves.",
    "clue round",
    2,
    [4, 12],
    [
      "One actor secretly reads the card. The rest of their team guesses out loud.",
      "Act silently without spelling, mouthing words, or pointing to text.",
    ],
  ],
  [
    36,
    "reverse-charades",
    "Reverse Charades",
    "One guesser faces an entire ensemble of silent actors.",
    "clue round",
    3,
    [4, 12],
    [
      "Pick a guesser. Everyone else on the team privately reads the same card.",
      "Act together without speaking or spelling. Only the guesser calls out answers.",
    ],
  ],
  [
    37,
    "guess-the-word",
    "Guess the Word",
    "Talk a teammate toward a target without giving the word away.",
    "clue round",
    2,
    [3, 10],
    [
      "Give the phone to one clue-giver. Their team guesses the hidden word aloud.",
      "Describe it without saying it, spelling it, or using a word that contains it.",
    ],
  ],
  [
    38,
    "forbidden-clues",
    "Forbidden Clues",
    "Describe the target while dodging the three most tempting clues.",
    "clue round",
    3,
    [4, 10],
    [
      "A clue-giver and referee privately read the target and three forbidden words. The other players guess.",
      "Describe the target without saying it, a forbidden word, or a form of either. The referee can mark a violation to discard this card without a point.",
    ],
  ],
  [
    39,
    "forehead-guess",
    "Forehead Guess",
    "Face the screen toward the room and guess what everyone can see.",
    "clue round",
    2,
    [3, 10],
    [
      "The holder looks away and points the phone toward the group. A helper taps Reveal only when the holder cannot see.",
      "The group describes each displayed word without saying it. The holder guesses aloud; the helper taps Correct or Pass.",
    ],
  ],
  [
    40,
    "one-word-clues",
    "One-Word Clues",
    "Each clue-giver gets a single word to steer the guesser home.",
    "clue round",
    3,
    [3, 10],
    [
      "Choose one guesser. The clue-givers share the secret card while the guesser looks away.",
      "Go clockwise. Each clue-giver may say exactly one word, once, without using any part of the target. The guesser gets one guess after each clue. Pass if all clues run out.",
    ],
  ],
  [
    41,
    "sound-effects-only",
    "Sound Effects Only",
    "Make the sound of a scene without saying a single word.",
    "clue round",
    2,
    [3, 10],
    [
      "The performer reads the hidden card. Everyone else listens and guesses the object or activity.",
      "Use only nonverbal sounds. Keep hands still, and skip any sound you cannot comfortably make.",
    ],
  ],
  [
    42,
    "hum-the-tune",
    "Hum the Tune",
    "Hum a familiar melody and let the room name that tune.",
    "clue round",
    2,
    [3, 10],
    [
      "The performer secretly reads a song title. The rest of the team guesses the title aloud.",
      "Hum the melody without lyrics, quoted lines, or spoken hints. Pass songs you do not know.",
    ],
  ],
  [
    43,
    "impression-guess",
    "Impression Guess",
    "Become a character in a peculiar situation and let the room guess who.",
    "clue round",
    2,
    [3, 10],
    [
      "One performer privately reads a character and situation. The team guesses who they are and what is happening.",
      "Invent dialogue and mannerisms without stating the answer. Accept a close description by group agreement.",
    ],
  ],
  [
    44,
    "emotion-switch",
    "Emotion Switch",
    "Say an ordinary line with an extraordinary feeling.",
    "clue round",
    2,
    [3, 10],
    [
      "One actor privately reads a sentence and its assigned emotion. Everyone else guesses the feeling.",
      "Read only the printed sentence. Vary your expression, delivery, and body language. The group can accept a synonym.",
    ],
  ],
  [
    45,
    "gibberish-interpreter",
    "Gibberish Interpreter",
    "Deliver a speech in made-up sounds as your interpreter translates on the fly.",
    "improv",
    3,
    [3, 10],
    [
      "Enter the group in seated order. The first two players are speaker and interpreter; the others are the audience.",
      "On the announced subject, the speaker improvises short bursts of nonsense. After each burst, the interpreter invents a translation.",
      "Swap to the next pair at the bell. Continue until everyone has tried both roles. Optional audience points use a shared win for ties.",
    ],
  ],
  [
    46,
    "telephone-charades",
    "Telephone Charades",
    "Pass an action down the line, one silent reenactment at a time.",
    "relay",
    3,
    [4, 12],
    [
      "Stand in order. Only the first actor sees the prompt. Everyone except the next observer turns away.",
      "Hide the card and mime the action once. The observer repeats what they saw for the next person. Mark each handoff.",
      "The last player describes the action aloud before revealing the original. Rotate the starter for another round or finish together.",
    ],
  ],
  [
    76,
    "telephone",
    "Telephone",
    "Find out what survives a chain of whispers.",
    "relay",
    3,
    [4, 12],
    [
      "Sit in order. The first player privately reads the sentence and conceals it.",
      "Whisper once to the next player, who passes along exactly what they heard. Mark each completed handoff.",
      "The last player says the sentence aloud. Reveal the original and compare. Rotate the starter for another round or finish together.",
    ],
  ],
  [
    77,
    "draw-and-guess",
    "Draw and Guess",
    "Sketch a secret scene on paper while your team races to identify it.",
    "clue round",
    2,
    [4, 12],
    [
      "Prepare paper and pens. Only the artist reads the card. Use a fresh part of the page for each prompt.",
      "Sketch without letters, numbers, or speaking. The team guesses aloud. Count a close match if everyone agrees.",
    ],
  ],
  [
    78,
    "back-to-back-drawing",
    "Back-to-Back Drawing",
    "Describe a geometric design while your partner sketches it unseen.",
    "diagram",
    2,
    [2, 8],
    [
      "Get paper and pens. Sit back to back. Only the describer sees the original design; the partner draws on paper.",
      "Describe sizes, shapes, and positions until time runs out. No peeking at either drawing.",
      "Compare the sketch with the original. Discuss one detail that came through, then swap roles for another design. No winner is needed.",
    ],
  ],
];

export const games: Game[] = definitions.map(
  ([number, slug, name, description, engine, min, players, rules]) => ({
    number,
    slug,
    name,
    description,
    engine,
    min,
    players,
    category: number < 76 ? "Acting" : "Group games",
    equipment: number === 77 || number === 78 ? "Paper and pens" : "None",
    pass: engine !== "improv",
    rules:
      engine === "clue round"
        ? [
            ...rules,
            "Tap Correct for an agreed guess or Pass for no penalty. Keep going until the timer ends, then rotate roles. Teams alternate turns if scoring is on. After equal turns, the higher total wins; a tie is shared.",
          ]
        : rules,
    settings:
      engine === "clue round"
        ? ["Turn length", "Team scoring"]
        : engine === "diagram"
          ? ["Turn length"]
          : engine === "improv"
            ? ["Players", "Turn length", "Manual scores"]
            : ["Players"],
  }),
);

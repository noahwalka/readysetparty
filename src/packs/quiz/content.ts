import { applyUnratedEditions } from "@/content/editions/unrated";
import type { Entry } from "@/lib/types";
import { trivia, trueFalse } from "./facts";
import { comparison, numeric } from "./numbers";
const emojiRows = [
  ["🧊🔨", "Phrase", "Break the ice", "Breaking the ice"],
  ["🥔🛋️", "Phrase", "Couch potato", "A couch potato"],
  ["🌧️🐈🐕", "Phrase", "Raining cats and dogs", "It's raining cats and dogs"],
  ["📚🪱", "Word", "Bookworm", "A book lover"],
  ["🕰️🪰", "Phrase", "Time flies", "Time is flying"],
  ["🦋🦋🤢", "Phrase", "Butterflies in your stomach", "Nervous butterflies"],
  ["☁️9️⃣", "Phrase", "Cloud nine", "On cloud nine"],
  ["🐘🏠", "Phrase", "Elephant in the room", "The elephant in the room"],
  [
    "🪡🌾🔎",
    "Phrase",
    "A needle in a haystack",
    "Looking for a needle in a haystack",
  ],
  ["🥛🍪🥄", "Food", "Cookies and milk", "Dunking cookies"],
  ["🍞🧀🔥", "Food", "Grilled cheese", "A toasted cheese sandwich"],
  ["🌽🔥🍿", "Activity", "Making popcorn", "Popping corn"],
  ["🇫🇷🧅🥣", "Food", "French onion soup", "Onion soup"],
  ["🏕️🔥🍡", "Activity", "Roasting marshmallows", "Making s'mores"],
  ["🧗🪨", "Activity", "Rock climbing", "Bouldering"],
  ["🌊🏄", "Activity", "Surfing", "Riding a wave"],
  ["🔭🌌", "Activity", "Stargazing", "Observing the night sky"],
  ["📷🐦🌳", "Activity", "Bird photography", "Birdwatching with a camera"],
  ["🎙️🎶📺", "Activity", "Karaoke", "Singing karaoke"],
  ["🍋💧🧊", "Drink", "Lemonade", "Iced lemon water"],
];
const emoji = emojiRows.map(([text, category, answer, alternative], i) => ({
  id: `emoji-${i + 1}`,
  text,
  category,
  answer,
  explanation: `Also accept: ${alternative}.`,
}));
const riddleRows = [
  [
    "I'm a pocket-sized winter that travels in a picnic bag. Give me one warm afternoon and I lose my solid opinion.",
    "An ice pack",
    "An ice pack travels with chilled food and thaws as it warms.",
  ],
  [
    "I sit at a table all evening and get shorter every time the room grows darker. Who keeps blowing at my hat?",
    "A candle",
    "The wick burns, the wax shrinks, and a puff puts it out.",
  ],
  [
    "I hold two shores together by letting everyone walk all over me. What am I?",
    "A bridge",
    "A bridge connects two sides while people cross its deck.",
  ],
  [
    "I start my shift full of mistakes and finish it in little pink crumbs. What sits on the end of the pencil?",
    "An eraser",
    "An eraser rubs out marks and wears away into crumbs.",
  ],
  [
    "I'm an audience member with exactly one job: copying every move on the other side of the bathroom sink.",
    "A mirror",
    "The image mirrors your movement.",
  ],
  [
    "I wear a belt of numbers. Pull my belt across a doorway, and I can tell you whether the sofa will fit.",
    "A retractable tape measure",
    "It contains a marked strip that winds back up.",
  ],
  [
    "I have a drawer for crumbs and a spring for breakfast. Feed me two pale slices.",
    "A toaster",
    "A pop-up toaster browns bread and collects crumbs underneath.",
  ],
  [
    "I move through every chapter with you, but I never get past the spot where you fell asleep.",
    "A bookmark",
    "It marks the page where you stopped reading.",
  ],
  [
    "I stay in the corner of a letter even when the letter goes clear across the country.",
    "A postage stamp",
    "A stamp rides in the envelope’s corner.",
  ],
  [
    "Press my back and I bite through a stack; my little metal teeth stay behind.",
    "A stapler",
    "Pressing the stapler sends a metal staple through paper.",
  ],
  [
    "My space is long, my escape is tiny, and my shift fits under one finger. What lets you type all three?",
    "A keyboard",
    "Pressing letter keys types a name.",
  ],
  [
    "My four feet wear no shoes. I lend my back to someone as soon as they take a seat.",
    "A chair",
    "An ordinary chair has four legs and a backrest.",
  ],
  [
    "The more wet footprints arrive at my door, the drier the floor behind me stays.",
    "A doormat",
    "It catches moisture from shoes before anyone steps inside.",
  ],
  [
    "I take a spaghetti bath, keep all the noodles and let the bath slip straight through.",
    "A colander",
    "Its holes let out the cooking water.",
  ],
  [
    "Everywhere I roll, a stripe follows. The newly painted wall remembers my trip.",
    "A paint roller",
    "A roller leaves a band of paint as it turns.",
  ],
  [
    "I keep a spare copy of your shout, but only long enough to send it back from the cliff.",
    "An echo",
    "Sound reflects back to its source.",
  ],
  [
    "I can hold an entire chorus under one little triangle. Press me and the room starts singing.",
    "A music player's play button",
    "The triangle starts the recording.",
  ],
  [
    "I sit beside the wrapping paper with one roll in my belly. Pull the sticky end across my little teeth to dress your gift.",
    "A tape dispenser",
    "Its toothed edge cuts a strip of tape for the parcel.",
  ],
  [
    "I spend my life doing laps around a pizza but never order a slice.",
    "A pizza wheel",
    "The circular blade turns to cut the pizza.",
  ],
  [
    "I scatter tiny indoor stars across a page by punching them straight out of it.",
    "A hole punch",
    "A punch removes little pieces and leaves holes in the paper.",
  ],
];
const riddles = riddleRows.map(([text, answer, explanation], i) => ({
  id: `riddle-${i + 1}`,
  text,
  answer,
  explanation,
}));
const words =
  "Lantern Marble Apron Compass Velvet Pear Helmet Biscuit Window Feather Mug Anchor Camera Basket Quill Button Locket Teapot Mittens Ribbon Kettle Ladder Clover Violin Magnet Turtle Beacon Pillow Lemon Saddle Acorn Viaduct Parasol Candle Backpack Cabin Pebble Canoe Thimble Ginger Seashell Muffin Spool Satchel Pinecone Chalk Scarf Tunnel Spoon Raft Fern Walnut Toaster Bracelet Giraffe Cherry Pocketwatch Easel Drum Quilt".split(
    " ",
  );
const targets = [
  "Ferris wheel",
  "A refrigerator",
  "A penguin",
  "The Moon",
  "A bicycle bell",
  "A library",
  "A violin",
  "A raincoat",
  "A compass",
  "A cactus",
  "A subway station",
  "A birthday candle",
  "A lighthouse",
  "A hummingbird",
  "A sock puppet",
  "A loaf of bread",
  "A snow globe",
  "A sandcastle",
  "A guitar pick",
  "A hammock",
  "A volcano",
  "A traffic cone",
  "A garden gnome",
  "An elevator",
];
const seeds = (slug: string, items: string[]) =>
  items.map((text, i) => ({ id: `${slug}-${i + 1}`, text }));
const originalBanks: Record<string, Entry[]> = {
  "party-trivia": trivia,
  "true-or-false": trueFalse,
  "closest-guess-wins": numeric,
  "higher-or-lower": comparison,
  "emoji-puzzles": emoji,
  "riddle-race": riddles,
  "memory-flash": seeds("flash", words),
  "whats-missing": seeds("missing", words),
  "20-questions": seeds("target", targets),
};

export const banks = applyUnratedEditions(originalBanks);

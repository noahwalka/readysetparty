import { applyUnratedEditions } from "@/content/editions/unrated";
import type { Entry } from "@/lib/types";
import { trivia, trueFalse } from "./facts";
import { comparison, numeric } from "./numbers";
const emojiRows = [
  [
    "🐦✋⚖️🐦🐦🌿",
    "Saying about choosing",
    "A bird in the hand is worth two in the bush",
    "One bird is beside a hand. The scales compare it to two birds by the leaves. Accept the usual wording or the idea that a sure bird is worth more than two possible ones."
  ],
  [
    "🛍️➡️🐈",
    "Saying about a secret",
    "Let the cat out of the bag",
    "The shopping bag stands in for a bag and the arrow sends the cat out of it. Accept the cat is out of the bag or letting the secret slip."
  ],
  [
    "🐺🐑🧥",
    "Saying about a disguise",
    "A wolf in sheep's clothing",
    "The wolf is the character underneath. The sheep and coat supply the disguise. Accept a wolf dressed as a sheep."
  ],
  [
    "🥚🥚➡️🧺🚫",
    "Saying about spreading risk",
    "Don't put all your eggs in one basket",
    "The two eggs go toward a single basket and the stop mark says not to do that. Accept the usual wording or the idea of not risking everything on one option."
  ],
  [
    "🐟🚫💧",
    "Saying about feeling out of place",
    "A fish out of water",
    "It is a fish with no water. Accept being like a fish out of water or the literal image of a fish somewhere dry."
  ],
  [
    "🌙🚶🎵",
    "Dance move",
    "Moonwalk",
    "The moon and walking figure give the name. The music note shows this is a dance step, whichever way the walker icon faces. Accept moonwalking or the backward glide."
  ],
  [
    "🧠⛈️💡",
    "Wordplay about making ideas",
    "Brainstorm",
    "The brain and storm build the word. The bulb marks an idea as the result. Accept brainstorming or an idea storm."
  ],
  [
    "🏖️🏰",
    "Wordplay about something you build",
    "Sandcastle",
    "The beach supplies sand and the castle supplies the shape. Accept a sand castle or a sand sculpture in the shape of a castle."
  ],
  [
    "☀️🌼",
    "Wordplay about a plant",
    "Sunflower",
    "The sun gives the first half and the blossom gives the second. This is a word puzzle rather than a botanical picture. Accept a sun flower."
  ],
  [
    "🥚🌱",
    "Wordplay about produce",
    "Eggplant",
    "The egg and seedling give egg plus plant. The icons spell the name without identifying a variety. Accept aubergine or brinjal."
  ],
  [
    "🥛🥚➡️🍞🍳",
    "Breakfast made by soaking then cooking",
    "French toast",
    "The milk and egg are for soaking the bread before it goes into the pan. Accept eggy bread, pain perdu, or a description of frying egg-soaked bread. Bread with an egg on top does not account for the soak cue."
  ],
  [
    "🍫🥛♨️",
    "Warm drink",
    "Hot chocolate",
    "Chocolate and milk identify what goes in the cup. The rising steam shows that it is served warm. Accept hot cocoa or drinking chocolate."
  ],
  [
    "🍓🍌🥛🌀",
    "Blended drink",
    "Fruit smoothie",
    "The berries, banana and milk go together. The swirl is the blender motion. Accept a strawberry-banana shake or a blended fruit-and-milk drink."
  ],
  [
    "🐟🍟",
    "Takeaway meal",
    "Fish and chips",
    "The fish and fries supply both parts of the dish. Accept fish and fries or fried fish with chips."
  ],
  [
    "🧊🕳️🎣",
    "Winter activity",
    "Ice fishing",
    "The ice is the surface, the hole is the opening and the fishing pole supplies the activity. Accept fishing through a hole in ice."
  ],
  [
    "👟🧵🪢",
    "Getting ready",
    "Tying shoelaces",
    "The sneaker is what you are dressing, the thread stands for a lace and the knot gives the action. Accept lacing up a shoe or making a bow in the laces."
  ],
  [
    "🔦✋🐇",
    "Making a figure with light",
    "Making a rabbit hand shadow",
    "Light shines past the hand to create the rabbit figure. Accept doing a bunny shadow puppet or making rabbit ears in a shadow show."
  ],
  [
    "📄🌿🖍️",
    "Texture print",
    "Making a leaf rubbing",
    "Lay paper over a leaf and move the crayon across the paper to pick up the leaf's texture. Accept a crayon print of a leaf or making a leaf rubbing. A freehand leaf drawing does not explain the texture category."
  ],
  [
    "🎈📌💥",
    "Party moment",
    "Popping a balloon",
    "The pin reaches the balloon and the burst is the result. Accept a balloon bursting after it was pricked."
  ],
  [
    "🛶🌊⛺",
    "Outdoor trip",
    "Canoe camping",
    "The canoe and water give the transport. The tent shows the kind of trip. Accept paddling to a campsite or camping by canoe."
  ]
];
const emoji = emojiRows.map(([text, category, answer, explanation], i) => ({
  id: `emoji-${i + 1}`,
  text,
  category,
  answer,
  explanation,
}));
const riddleRows = [
  [
    "Three drawers are marked red, blue and yellow. Red is not in the middle. Yellow sits immediately above red. Which drawer is on top?",
    "The blue drawer",
    "Red must be at the bottom because yellow needs to be directly above it. Yellow takes the middle, so blue is on top."
  ],
  [
    "My base stays under your shoe while my handle goes up and down. The air in my hose ends up inside a bicycle tire. What am I?",
    "A floor pump for a bicycle",
    "The rider holds the base of a floor pump steady with a foot and works its handle. The air travels through the attached hose into the tire."
  ],
  [
    "A calendar gives me two possible lengths, depending on the year. Even my longer version is shorter than every other month. Who am I?",
    "February",
    "February has 28 days in most years and 29 in leap years. All the other months stay at 30 or 31."
  ],
  [
    "Two rows of teeth follow me up your coat and pair off behind me. Send me the other way and all the pairs come apart. What am I?",
    "A zipper slider",
    "The slider brings the two rows of zipper teeth together as it closes and guides them apart as it opens."
  ],
  [
    "Turn to my garden and three paper trees spring upright. Close my covers and all three flatten at once. They stand back up when you return to that page. What am I?",
    "A pop-up book",
    "The folds in a pop-up book lift paper shapes when a page opens and fold them flat when the book shuts."
  ],
  [
    "Twist my head one way and my body the other. Little black beads rattle inside me, but the specks I drop on your dinner don't roll at all. What am I?",
    "A pepper mill",
    "A pepper mill grinds peppercorns. The whole peppercorns can rattle in the body, and the turning grinder drops much smaller pieces onto the food."
  ],
  [
    "Three coins lie heads-up. Flip an individual coin exactly three times, choosing any one coin each time and reusing a coin if you like. Can all three end heads-up again?",
    "No",
    "A coin must be flipped an even number of times to end where it started. Three individual flips cannot be split into three even counts."
  ],
  [
    "Hold my stick out in a breeze. My folded paper blades turn around a pin and look like a little fan, but the wind does all the work. What am I?",
    "A pinwheel",
    "The angled paper blades of a pinwheel catch moving air and turn freely on their center pin."
  ],
  [
    "I wait outside with my top open. After a storm you read how high the water climbed inside me to find out how much rain fell. What am I?",
    "A rain gauge",
    "A rain gauge collects a sample of falling rain and lets you read its depth against marked levels."
  ],
  [
    "I live near the back of a book. Find a topic in my alphabet, and I might send you to three different pages without telling you to start at the earliest one. What am I?",
    "An index",
    "An index lists topics or names in alphabetical order and points readers to all the places where the book discusses each one."
  ],
  [
    "I deliver on weekdays except Thursday. I delivered yesterday and I am delivering today. Tomorrow is another delivery day. Which weekday is today?",
    "Tuesday",
    "Monday, Tuesday and Wednesday are the only three delivery days in a row. Tuesday is the middle one."
  ],
  [
    "I stand alone in front. Nine teammates make three growing rows behind me. Something rolls toward us and we all try very hard to stay upright. What am I?",
    "The front bowling pin",
    "A standard ten-pin setup has one front pin, then rows of two, three and four. A bowler rolls a ball toward them."
  ],
  [
    "Before a storm you borrow something from me by its handle. Afterward it goes back into me point first, dripping all the way. I never leave the door. What am I?",
    "An umbrella stand",
    "An umbrella stand stays near a doorway and holds umbrellas tip down, collecting any rain that drips from them."
  ],
  [
    "I go in a cup as a little dry bundle. A paper tag stays out on the rim. Pull its thread after a few minutes and I come out wet. What am I?",
    "A tea bag",
    "Hot water steeps the tea leaves in a porous bag. The string and paper tag let you lift it out once the tea is ready."
  ],
  [
    "I stand at the curb, too small for a car to press. A single thumb can use me to ask the lights to give walking feet a turn. What am I?",
    "A pedestrian crossing button",
    "A person waiting to cross can press the button to request a walk phase from the pedestrian signal."
  ],
  [
    "Words can run across or down my grid, but none can run through me. Fill me with a letter and two separate answers start looking like a single long word. What am I?",
    "A black square in a crossword",
    "Black squares divide the entry spaces in a crossword. A word occupies consecutive empty squares until it reaches a block or the edge."
  ],
  [
    "The crowd is looking at a painting, but the seller watches for my number. Lift my handle without a word and you've offered to pay more. What am I?",
    "An auction paddle",
    "At an auction a bidder can raise a numbered paddle to bid. The number identifies which bidder raised the offer."
  ],
  [
    "I start as a strip wrapped around the handle of a suitcase. If the bag lands in another city, the airport can scan the stripes on me to identify it. What am I?",
    "An airline baggage tag",
    "Airlines attach a numbered baggage tag, often with a barcode, to identify the checked bag and associate it with its journey."
  ],
  [
    "One three-letter word can be the name of a long sandwich or a vessel built to travel under the sea. What word is it?",
    "Sub",
    "Sub can mean a submarine sandwich, and it is also short for submarine."
  ],
  [
    "Two words sound the same. One means seven days. Use the other to describe a rope you wouldn't trust with anything heavy. What are the two spellings?",
    "Weak and week",
    "A week is seven days. A weak rope may not hold much weight. Both words are pronounced the same."
  ]
];
const riddles = riddleRows.map(([text, answer, explanation], i) => ({
  id: `riddle-${i + 1}`,
  text,
  answer,
  explanation,
}));
const flashWords =
  "Stapler Hippo Stump Olive Towel Cello Faucet Moth Daisy Bagel Napkin Kazoo Lockbox Puppy Storm Taco Carpet Banjo Funnel Pelican Island Radish Sofa Chime Goggles Horse Sunset Custard Drawer Skates Wrench Snail Boulder Celery Slipper Piano Ladle Raccoon Lily Pickle Coaster Ferry Duster Llama Meadow Jam Tassel Pedal Hinge Fox Oasis Butter Doormat Unicycle Grater Yak Dune Cracker Blanket Taxi".split(
    " ",
  );
const missingWords =
  "Rain Otter Fig Fork Gate Book Mud Lion Soup Needle Fence Card Frost Rabbit Peach Rope Step Clay Pond Dove Onion Dish Alley Ink Cliff Crab Toast Brush Ramp Pen Hill Bear Flour Buckle Pier Tile Wheat Owl Oats Rake Track Kite Ocean Duck Melon Bell Arch Ring Root Mule Rice Latch Shed Tape Twig Skunk Beet Lever Path Crayon".split(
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
  "memory-flash": seeds("flash", flashWords),
  "whats-missing": seeds("missing", missingWords),
  "20-questions": seeds("target", targets),
};

export const banks = applyUnratedEditions(originalBanks);

/** One row is one complete playable card. Paired fields stay together when shuffled. */
export interface Clue {
  prompt: string;
  forbidden?: string[];
  emotion?: string;
  design?: Design;
}
type Glyph =
  | "circle"
  | "ring"
  | "square"
  | "box"
  | "triangle"
  | "diamond"
  | "line"
  | "bar"
  | "dot";
export type Design = [Glyph, number, number, number][];
const prompts = (lines: string): Clue[] =>
  lines
    .trim()
    .split("\n")
    .map((prompt) => ({ prompt }));
const words = (line: string): Clue[] =>
  line.split("|").map((prompt) => ({ prompt }));

export const banks: Record<string, Clue[]> = {
  charades: prompts(`
Opening an umbrella that refuses to stay open
Walking a tiny dog that suddenly spots a squirrel
Carrying a cake on a rocking boat
Trying on shoes that squeak with every step
Fishing a dropped key from behind a sofa
Wrapping a present without finding the tape
Teaching a robot how to dance
Searching for glasses already on your face
Building a sandcastle before the tide reaches it
Silently eating a crunchy snack at the movies
Untangling a string of holiday lights
Pulling on a sweater that is inside out
Conducting an orchestra of sleepy musicians
Sneaking past a sleeping dragon
Directing an airplane into a parking space
Peeling a very long orange peel in one piece
Packing an overstuffed suitcase
Getting a kite down from a tree
Painting a ceiling above your head
Skating for the first time
Juggling imaginary eggs
Posing for a photograph in a strong wind
Trying to fold a fitted sheet
Blowing out candles that keep relighting
Wading through invisible jelly
Examining a fossil with a tiny brush
Serving spaghetti with very long noodles
Testing the water before a cold swim
Finding a seat in a dark theater
Running a race in giant flippers
Sculpting an enormous snowman
Fixing a leaky fountain
Training for a slow-motion hurdle race
Landing on the moon with heavy luggage
Pulling up a stubborn carrot
Attempting a selfie with a restless cat
Following a treasure map upside down
Untying a knot with imaginary mittens
Hearing popcorn begin to pop
Steering a shopping cart with one stuck wheel`),
  "reverse-charades": prompts(`
A pit crew changing four tires
A flock of geese landing on a lake
A string quartet missing its conductor
A rowing team rounding a bend
A group riding a roller coaster
A marching band getting out of step
A litter of puppies learning tricks
A crew raising a tent in the wind
A school of fish spotting a shark
A dance troupe rehearsing a bow
A family squeezing into a photo booth
A jury examining a mysterious footprint
An assembly line making sandwiches
A relay team dropping the baton
A parade of penguins crossing ice
A space crew experiencing zero gravity
Gardeners rolling an enormous pumpkin
A group catching a runaway balloon
Pirates hauling up an anchor
Hikers helping each other across stepping stones`),
  "guess-the-word": words(
    "Compass|Lighthouse|Accordion|Scarecrow|Backpack|Velcro|Puzzle|Telescope|Snowflake|Mailbox|Trampoline|Doorknob|Marshmallow|Wallet|Trophy|Cactus|Elevator|Picnic|Bookmark|Hammock",
  ),
  "forbidden-clues": [
    ["Birthday", "cake", "candles", "party"],
    ["Library", "book", "read", "quiet"],
    ["Volcano", "lava", "erupt", "mountain"],
    ["Calendar", "date", "month", "year"],
    ["Iceberg", "ice", "ocean", "Titanic"],
    ["Robot", "machine", "metal", "computer"],
    ["Popcorn", "movie", "corn", "butter"],
    ["Suitcase", "travel", "pack", "luggage"],
    ["Rainbow", "color", "rain", "sky"],
    ["Tennis", "racket", "ball", "court"],
    ["Magnet", "metal", "attract", "fridge"],
    ["Pillow", "sleep", "bed", "head"],
    ["Piano", "keys", "music", "play"],
    ["Honey", "bee", "sweet", "hive"],
    ["Shadow", "light", "dark", "sun"],
    ["Tent", "camp", "sleep", "pole"],
    ["Lemon", "sour", "yellow", "fruit"],
    ["Bridge", "cross", "water", "road"],
    ["Mermaid", "tail", "sea", "swim"],
    ["Elevator", "floor", "lift", "button"],
  ].map(([prompt, ...forbidden]) => ({ prompt, forbidden })),
  "forehead-guess": words(
    "Flamingo|Astronaut|Suitcase|Toaster|Raincoat|Bicycle|Pineapple|Mermaid|Helicopter|Snail|Giraffe|Teapot|Saxophone|Skateboard|Lifeguard|Suit of armor|Tornado|Hedgehog|Baker|Picnic basket",
  ),
  "one-word-clues": words(
    "Midnight|Snowball|Jungle|Festival|Puddle|Crown|Honeycomb|Whistle|Ladder|Statue|Castle|Passport|Fossil|Velvet|Snowboarding|Ribbon|Kettle|Pocket|Tunnel|Mirror",
  ),
  "sound-effects-only": prompts(`
A zipper getting stuck
An old door swinging open
Toast popping out of a toaster
A helicopter coming closer
Raindrops on a tin roof
A kettle coming to a boil
A bowling ball striking pins
A camera shutter on burst mode
A vacuum picking up a coin
Boots squelching in mud
A train leaving the station
A paper bag crumpling
A basketball bouncing away
A mosquito circling your ear
A clock striking twelve
A summer thunderstorm
A frying pan full of sizzling onions
A plastic bottle filling with water
A squeaky swing in a playground
A stream flowing over pebbles`),
  "hum-the-tune": words(
    "Twinkle, Twinkle, Little Star|Jingle Bells|Happy Birthday to You|Row, Row, Row Your Boat|Frère Jacques|Greensleeves|Ode to Joy|Mary Had a Little Lamb|Old MacDonald Had a Farm|Auld Lang Syne|The Entertainer|The Blue Danube|Amazing Grace|Yankee Doodle|Silent Night|London Bridge Is Falling Down|Bingo|Deck the Halls|Three Blind Mice|The Muffin Man",
  ),
  "impression-guess": prompts(`
A tour guide fascinated by a parking lot
A referee who has lost the whistle
A wizard whose spells keep autocorrecting
A sports announcer covering a snail race
A detective inspecting a missing sandwich
A pirate learning to use a map app
A dance instructor teaching penguins
A librarian at a noisy rock concert
A dramatic chef judging breakfast cereal
A superhero trying to find parking
A sleepy radio host on the morning show
A game show host revealing the final prize
A robot attempting small talk
A museum guard watching a statue move
A royal messenger announcing lunch
A weather forecaster predicting spaghetti
A magician who cannot find the rabbit
A strict orchestra conductor at karaoke
A mountain climber describing a staircase
A lifeguard supervising a puddle`),
  "emotion-switch": [
    ["The bus is right on time.", "Amazement"],
    ["I brought the blue folder.", "Pride"],
    ["Your chair is by the window.", "Suspicion"],
    ["I can see the number on the door.", "Relief"],
    ["The spoon is in the drawer.", "Disappointment"],
    ["We have more napkins.", "Delight"],
    ["The shop is open until six.", "Panic"],
    ["I found a clean plate.", "Triumph"],
    ["The package came this morning.", "Worry"],
    ["We can take the stairs.", "Determination"],
    ["The meeting is in room two.", "Confusion"],
    ["That bell means lunch.", "Gratitude"],
    ["You left the lamp on.", "Awe"],
    ["My socks are dry.", "Bliss"],
    ["There are four seats left.", "Impatience"],
    ["The printer has paper.", "Disbelief"],
    ["I made a list.", "Secret excitement"],
    ["Here is your receipt.", "Nostalgia"],
    ["I put the keys on the shelf.", "Guilt"],
    ["The towel is folded.", "Indignation"],
  ].map(([prompt, emotion]) => ({ prompt, emotion })),
  "gibberish-interpreter": prompts(`
Unveiling a vacuum cleaner for clouds
Accepting an award for quietest tap dancer
Explaining a new holiday dedicated to pockets
Apologizing for a parade of escaped balloons
Giving a tour of a museum of imaginary pets
Describing a traffic jam of flying carpets
Reporting live from a sandwich sculpture contest
Introducing the first underwater post office
Coaching a team before the pancake relay
Demonstrating a chair that chooses your seatmate
Giving directions to a castle that keeps moving
Selling a raincoat with weather opinions
Proposing new uniforms for professional gardeners
Reviewing a restaurant run by alarm clocks
Auditioning for the role of a thundercloud
Announcing the results of a secret hat survey
Launching a dating service for lost gloves
Defending a town's decision to ban soggy toast
Briefing astronauts on how to host a moon picnic
Describing a newly discovered species of umbrella`),
  "telephone-charades": prompts(`
Catching a fish and taking its picture
Climbing an imaginary ladder to change a light bulb
Waking up inside a sleeping bag
Baking a pie and dropping it
Chasing a fly around a kitchen
Brushing a giant dog's tangled fur
Bouncing a ball that floats away
Folding a paper airplane and launching it
Planting a seed that suddenly grows tall
Tasting soup and adding too much pepper
Flying a kite that pulls you off balance
Writing a letter and sealing it with a stamp
Opening a treasure chest full of butterflies
Loading a washing machine that dances
Pulling a wagon with a wobbly wheel
Painting a portrait of a moving model
Riding an invisible horse through puddles
Setting a table for tiny guests
Trying to count a flock of sheep
Winding up a toy and watching it march`),
  telephone: prompts(`
Seven tiny trumpets arrived with the morning mail.
Someone left a velvet suitcase beside the soup stand.
At noon, the librarian challenged the mayor to a hopping contest.
The bakery sells triangle bagels on rainy Tuesdays.
A polite raven signed my permission slip in purple ink.
Your left slipper is currently the captain of our boat.
We borrowed two ladders and returned three umbrellas.
A green train delivered thirty jars of crisp pickles.
I traded my spare button for a ticket to the puppet opera.
The comet looked exactly like a smudged banana.
Four drummers met at the fountain for a silent rehearsal.
A postcard from the moon fell into my pizza box.
The lost sock hotline closes before breakfast.
Please carry the tall cactus through the short doorway.
A choir of frogs interrupted our picnic at dusk.
This suitcase contains neither soup nor souvenirs.
The bicycle bell rings twice for a slice of melon.
Our map has a tiny coffee stain over the lighthouse.
The sandwich competition ends at a quarter past mustard.
One orange canoe drifted under the sleepy drawbridge.`),
  "draw-and-guess": words(
    "A penguin on a skateboard|A teacup with a ladder inside|A lighthouse shining on a rowboat|A birthday party for a cactus|A snail wearing a crown|Two boots planted with flowers|A cat tangled in yarn|A rocket leaving a tiny planet|A cloud watering a sunflower|An octopus washing dishes|A sandcastle with a moat|A piano on wheels|A bicycle with square tires|A slice of pizza on a swing|A mailbox full of balloons|A snowman on a surfboard|A library in a treehouse|A submarine at a fish market|A tiny tent under a mushroom|A sleeping dragon and its alarm clock",
  ),
};

// Coordinates and sizes are relative to a 100 × 100 drawing surface.
const diagrams: [string, Design][] = [
  [
    "A dot inside a ring, with a triangle above it",
    [
      ["ring", 50, 60, 24],
      ["dot", 50, 60, 4],
      ["triangle", 50, 20, 10],
    ],
  ],
  [
    "Two squares under a long bar",
    [
      ["square", 30, 60, 11],
      ["box", 70, 60, 11],
      ["bar", 50, 32, 32],
    ],
  ],
  [
    "A diamond between two upright lines",
    [
      ["diamond", 50, 50, 18],
      ["line", 24, 50, 29],
      ["line", 76, 50, 29],
    ],
  ],
  [
    "A triangle balancing on a square",
    [
      ["triangle", 50, 34, 16],
      ["box", 50, 64, 14],
    ],
  ],
  [
    "Three rings in a rising diagonal",
    [
      ["ring", 24, 70, 9],
      ["ring", 50, 50, 11],
      ["ring", 76, 26, 13],
    ],
  ],
  [
    "A stack of three shrinking bars above a dot",
    [
      ["bar", 50, 34, 12],
      ["bar", 50, 50, 22],
      ["bar", 50, 66, 32],
      ["dot", 50, 80, 4],
    ],
  ],
  [
    "A small square inside the left of two rings",
    [
      ["ring", 28, 50, 17],
      ["square", 28, 50, 6],
      ["ring", 73, 50, 17],
    ],
  ],
  [
    "Four dots marking the corners around a diamond",
    [
      ["dot", 25, 25, 4],
      ["dot", 75, 25, 4],
      ["dot", 25, 75, 4],
      ["dot", 75, 75, 4],
      ["diamond", 50, 50, 14],
    ],
  ],
  [
    "A line with a circle on each end",
    [
      ["line", 50, 50, 22],
      ["circle", 50, 24, 6],
      ["ring", 50, 78, 8],
    ],
  ],
  [
    "A little triangle inside a large square",
    [
      ["box", 50, 50, 28],
      ["triangle", 50, 54, 11],
    ],
  ],
  [
    "A bridge of one bar on two triangles",
    [
      ["triangle", 30, 62, 12],
      ["triangle", 70, 62, 12],
      ["bar", 50, 50, 30],
    ],
  ],
  [
    "Two diamonds touching point to point",
    [
      ["diamond", 35, 50, 15],
      ["diamond", 65, 50, 15],
    ],
  ],
  [
    "A tall line to the left of three stacked dots",
    [
      ["line", 35, 50, 26],
      ["dot", 63, 27, 5],
      ["dot", 63, 50, 5],
      ["dot", 63, 73, 5],
    ],
  ],
  [
    "A small box above a ring inside a bigger box",
    [
      ["box", 50, 57, 27],
      ["ring", 50, 64, 12],
      ["box", 50, 40, 5],
    ],
  ],
  [
    "A triangle with a circle on each side",
    [
      ["triangle", 50, 51, 15],
      ["circle", 23, 51, 7],
      ["circle", 77, 51, 7],
    ],
  ],
  [
    "A T made of two lines with a ring underneath",
    [
      ["bar", 50, 25, 27],
      ["line", 50, 43, 18],
      ["ring", 50, 76, 9],
    ],
  ],
  [
    "Three boxes in an L with a dot in the corner box",
    [
      ["box", 34, 34, 12],
      ["box", 34, 65, 12],
      ["box", 65, 65, 12],
      ["dot", 34, 65, 4],
    ],
  ],
  [
    "Two short parallel bars inside a large ring",
    [
      ["ring", 50, 50, 30],
      ["bar", 50, 42, 14],
      ["bar", 50, 58, 14],
    ],
  ],
  [
    "A square and a diamond hanging below a bar",
    [
      ["bar", 50, 27, 30],
      ["line", 32, 40, 13],
      ["line", 67, 40, 13],
      ["box", 32, 62, 9],
      ["diamond", 67, 62, 9],
    ],
  ],
  [
    "A triangle above a dot above an open box",
    [
      ["triangle", 50, 23, 10],
      ["dot", 50, 46, 4],
      ["box", 50, 72, 13],
    ],
  ],
];
banks["back-to-back-drawing"] = diagrams.map(([prompt, design]) => ({
  prompt,
  design,
}));

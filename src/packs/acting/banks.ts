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
A can of soda cracking open and fizzing
A roller coaster clicking to the summit and rushing down the other side
Popcorn starting to pop in a microwave, then popping all at once
A bicycle bell ringing twice and then fading down the street
A piece of chalk squeaking down a board and snapping
Someone slurping the last sip through a straw
A balloon flying around the room as the air escapes
A tape measure rattling back into its case and clicking shut
A dog lapping water and shaking itself dry
Scissors snipping short cuts through stiff wrapping paper
Two sheep bleating back and forth across a field
A horse trotting up the road and snorting to a stop
A frog plopping into a pond and starting to croak
Two pool balls clicking together before one drops into a pocket
A toy cash register ringing as the drawer springs open
A rubber squeaky toy being squeezed twice and slowly filling with air again
A faucet spitting out air before the water runs smoothly
A shower curtain sliding on its rings just before the shower starts
A duck giving three quick quacks and one last long quack
An elephant making two trumpets, the second a little longer`),
  "hum-the-tune": words(
    "Beethoven’s Fifth Symphony (first movement)|Lavender’s Blue|Take Me Out to the Ball Game|In the Hall of the Mountain King|Oh My Darling, Clementine|Brahms’s Lullaby|Daisy Bell (A Bicycle Built for Two)|Pop Goes the Weasel|Eine kleine Nachtmusik (first movement)|Rondo alla turca (Mozart’s Turkish March)|Wedding March (Mendelssohn)|Joy to the World (Christmas carol)|Ave Maria (Schubert)|La Marseillaise (French national anthem)|The First Noel|Toccata in D Minor (Bach, opening)|Aloha ʻOe|Für Elise|Home on the Range|The Stars and Stripes Forever (Sousa)",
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
    "An outlined square has a smaller filled square centered on its right edge and a dot near the inside lower-left corner.",
    [
      ["box", 50, 52, 26],
      ["square", 76, 52, 8],
      ["dot", 37, 66, 4],
    ],
  ],
  [
    "An upright triangle rests on a horizontal line. Two dots sit below the line, one under each bottom corner, and a third dot floats above the tip.",
    [
      ["triangle", 50, 48, 20],
      ["bar", 50, 68, 32],
      ["dot", 30, 81, 4],
      ["dot", 70, 81, 4],
      ["dot", 50, 17, 4],
    ],
  ],
  [
    "Four evenly spaced upright lines start at the same height and hang down. The middle two are longer. A dot sits below the gap between the long lines.",
    [
      ["line", 23, 40, 10],
      ["line", 41, 55, 25],
      ["line", 59, 55, 25],
      ["line", 77, 40, 10],
      ["dot", 50, 89, 3],
    ],
  ],
  [
    "Three equal outlined squares step down diagonally from upper left to lower right. A dot sits to the right of the middle square, level with its center.",
    [
      ["box", 27, 27, 9],
      ["box", 50, 50, 9],
      ["box", 73, 73, 9],
      ["dot", 76, 50, 4],
    ],
  ],
  [
    "A large outlined diamond holds a row of three filled circles. The middle circle is larger, and the two small ones are equally far from it.",
    [
      ["diamond", 50, 50, 32],
      ["circle", 32, 50, 4],
      ["circle", 50, 50, 8],
      ["circle", 68, 50, 4],
    ],
  ],
  [
    "Three filled squares grow larger from left to right while their centers stay level. A long horizontal line runs below the whole row.",
    [
      ["square", 23, 47, 5],
      ["square", 47, 47, 9],
      ["square", 75, 47, 14],
      ["bar", 50, 73, 40],
    ],
  ],
  [
    "An upright line touches the rightmost point of a ring and extends above and below it. A short horizontal line sits to the left, separated from the ring.",
    [
      ["ring", 46, 50, 19],
      ["line", 65, 50, 30],
      ["bar", 15, 50, 7],
    ],
  ],
  [
    "Three filled circles go down the page in a left-right-left zigzag. An outlined square sits between the left circles, level with the right circle.",
    [
      ["circle", 34, 21, 8],
      ["circle", 66, 50, 8],
      ["circle", 34, 79, 8],
      ["box", 34, 50, 8],
    ],
  ],
  [
    "Two equal upright triangles sit side by side. A tall upright line stands between them, and a dot floats directly above each tip.",
    [
      ["triangle", 25, 56, 13],
      ["triangle", 75, 56, 13],
      ["line", 50, 50, 30],
      ["dot", 25, 29, 4],
      ["dot", 75, 29, 4],
    ],
  ],
  [
    "One long upright line crosses two horizontal lines. The upper crossbar is longer, and the shorter lower one has a dot on its right tip.",
    [
      ["line", 50, 53, 34],
      ["bar", 50, 34, 30],
      ["bar", 50, 67, 18],
      ["dot", 68, 67, 4],
    ],
  ],
  [
    "A small outlined square sits inside a large one and shares part of its top edge. A dot is centered in the small square.",
    [
      ["box", 50, 54, 27],
      ["box", 50, 39, 12],
      ["dot", 50, 39, 4],
    ],
  ],
  [
    "A filled circle is on the left. To its right, two outlined diamonds stack with a short horizontal line centered in the gap between them.",
    [
      ["circle", 28, 50, 13],
      ["diamond", 70, 28, 10],
      ["diamond", 70, 72, 10],
      ["bar", 70, 50, 10],
    ],
  ],
  [
    "Three equal outlined diamonds form a vertical column. A long dash on the left and a shorter dash on the right line up with the middle diamond.",
    [
      ["diamond", 50, 22, 8],
      ["diamond", 50, 50, 8],
      ["diamond", 50, 78, 8],
      ["bar", 20, 50, 12],
      ["bar", 78, 50, 8],
    ],
  ],
  [
    "Two upright lines end at the same bottom level. A horizontal line links the middle of the tall left line to the top of the short right line. A ring floats above the short line.",
    [
      ["line", 26, 52, 32],
      ["line", 74, 68, 16],
      ["bar", 50, 52, 24],
      ["ring", 74, 25, 11],
    ],
  ],
  [
    "A filled circle on the left connects by a short horizontal line to the middle of an outlined square's left edge. A short upright line stands inside that square, near the same edge.",
    [
      ["circle", 28, 51, 14],
      ["bar", 50, 51, 8],
      ["box", 75, 51, 17],
      ["line", 66, 51, 10],
    ],
  ],
  [
    "One large ring surrounds two matching outlined triangles, one above the other, both pointing up.",
    [
      ["ring", 50, 50, 33],
      ["triangle", 50, 39, 8],
      ["triangle", 50, 62, 8],
    ],
  ],
  [
    "A horizontal line supports two filled squares. The right square is larger. A small outlined diamond floats above the space between them, slightly left of center.",
    [
      ["bar", 50, 70, 38],
      ["square", 27, 63, 7],
      ["square", 72, 58, 12],
      ["diamond", 46, 36, 10],
    ],
  ],
  [
    "Three equal rings form a triangle with one above two. A short dash is inside the lower-left ring, and a short upright line is inside the lower-right ring. The top ring is empty.",
    [
      ["ring", 50, 23, 12],
      ["ring", 25, 66, 12],
      ["ring", 75, 66, 12],
      ["bar", 25, 66, 6],
      ["line", 75, 66, 6],
    ],
  ],
  [
    "A short horizontal line crosses an upright triangle halfway down, touching both sloping sides. A dot sits below the triangle on its centerline.",
    [
      ["triangle", 50, 42, 25],
      ["bar", 50, 42, 12.5],
      ["dot", 50, 78, 5],
    ],
  ],
  [
    "Three equal outlined squares line up horizontally. An upright line rises from the center of the middle square's top edge. The left square has a dot in its upper-right area, and the right square has a dot in its lower-left area.",
    [
      ["box", 22, 56, 11],
      ["box", 50, 56, 11],
      ["box", 78, 56, 11],
      ["line", 50, 34, 11],
      ["dot", 26, 51, 3],
      ["dot", 74, 61, 3],
    ],
  ],
];
banks["back-to-back-drawing"] = diagrams.map(([prompt, design]) => ({
  prompt,
  design,
}));

import { applyUnratedEditions } from "@/content/editions/unrated";
// Each row is one complete round. Options on structured cards travel with their prompt.
import type { Entry } from "@/lib/types";

export interface PeopleCard extends Entry {
  options?: string[];
}

const cards = (slug: string, rows: string): PeopleCard[] =>
  rows
    .trim()
    .split("\n")
    .map((row, index) => {
      const [text, ...options] = row.split("|");
      const id = slug + "-" + (index + 1);
      return options.length ? { id, text, options } : { id, text };
    });

const originalBanks: Record<string, PeopleCard[]> = {
  "most-likely-to": cards(
    "most-likely-to",
    `
Who would accidentally become the face of a local bakery?
Who would turn a three-minute walk into a guided tour?
Who would rescue a picnic with one oddly specific item in their bag?
Who would befriend a raven and give it an impressive title?
Who would make the best speech at a robot wedding?
Who would start a neighborhood tradition that lasts a hundred years?
Who would find a shortcut through a hedge maze?
Who would give a museum audio guide a secret second career in comedy?
Who would enter a costume contest dressed as the building?
Who would have the patience to teach a goldfish a trick?
Who would name every houseplant after a detective?
Who would spot the hidden door in an old library?
Who would get a whole train carriage to sing a chorus together?
Who would make friends with their rival at a puzzle tournament?
Who would invent a surprisingly good sandwich from leftovers?
Who would remember a stranger's dog's birthday?
Who would turn waiting in line into a miniature game show?
Who would notice a tiny mistake in a giant mural?
Who would be invited back to host an alien cooking contest?
Who would write a thank-you note to the author of an instruction manual?
Who would discover that a washing machine makes a great drumbeat?
Who would build a cardboard spaceship with working cup holders?
Who would pick a road-trip playlist that pleases three generations?
Who would talk a dragon into lending out its books?
Who would make a board game out of things on this table?
Who would introduce two shy ghosts at a haunted-house party?
Who would give helpful directions using only landmarks shaped like food?
Who would write the funniest postcard from a completely ordinary street?
Who would turn a rainy afternoon into a living-room expedition?
Who would win a contest for best improvised sound effect?
Who would organize a tiny festival for a single blooming flower?
Who would choose a souvenir with an amazing backstory?
Who would notice that the background extra solved the mystery?
Who would design a brilliant team flag in five minutes?
Who would convince a crowded room to applaud the stage crew?
Who would teach a visiting time traveler how to order lunch?
Who would keep the penguins on schedule for their class photo?
Who would come up with a name for a color nobody has seen?
Who would pack a perfect midnight snack for a moon mission?
Who would end up judging pies at a fair they only meant to visit?
`,
  ),
  "who-knows-me-best": cards(
    "who-knows-me-best",
    `
If I opened a tiny shop, what would I sell?
Which meal would I most enjoy learning to cook?
What animal would I pick as the mascot for my imaginary band?
When I explore a new city, where do I tend to stop first?
What is my ideal way to spend a rainy morning?
Which sound would I use for my own entrance music?
What skill would I borrow for one afternoon?
If my house had one secret room, what would I put there?
What would I call a boat that belonged to me?
Which everyday object would I put in a museum of my life?
What would I choose as a signature pizza topping?
Which subject could I give a two-minute talk on right now?
What job would I want backstage at a concert?
What kind of landscape would I choose for a very long walk?
Which fictional gadget would I most like to try?
What would I put on a custom postage stamp?
Which dessert would I choose for a celebration?
What would I collect if storage space were unlimited?
Which season would I choose for an extra month each year?
What would I name a constellation shaped like a spoon?
`,
  ),
  "majority-wins": cards(
    "majority-wins",
    `
Pick a place to spend a free afternoon.|A bustling night market|A lakeside cabin
Choose our team's secret handshake finale.|Jazz hands|A solemn bow
Pick a reward for finishing a long puzzle.|A mystery envelope|A warm pastry
Which room should a tree house have first?|Reading nook|Snack kitchen
Choose a weather forecast for a day off.|Fog with a sea breeze|Blue sky with crisp air
Plan a small birthday surprise.|A handmade treasure hunt|A surprise favorite meal
Pick a club mascot.|An owl wearing glasses|A raccoon with a toolbox
Choose the first exhibit for a tiny museum.|Strange keys|Lost shopping lists
How should a mystery movie end?|A clue you could have spotted|A wild surprise
Give everyone an extra pocket.|A jacket pocket|A pajama pocket
Pick our imaginary band's first gig.|A rooftop at sunset|A greenhouse at midnight
Which game-night seat do you want?|Beside the snack bowl|Beside the score sheet
Pack one travel comfort.|Fluffy slippers|Your favorite pillow
Choose a robot assistant's specialty.|Folding laundry|Finding lost things
Pick a tiny outdoor project.|Paint a birdhouse|Plant a herb garden
Choose a special library service.|Borrow board games|Borrow musical instruments
Plan a celebration breakfast.|Waffle tower|Breakfast tacos
Pick the last feature of a clubhouse.|A slide out|A pulley basket up
What makes a better puzzle clue?|A strange photograph|A mysterious rhyme
Choose a finale for a street festival.|A lantern parade|A giant group dance
`,
  ),
  "minority-wins": cards(
    "minority-wins",
    `
Sneak an unlikely act into a talent show.|Shadow puppets|Spoon percussion
Pick a place to hide a tiny time capsule.|Under a chessboard|Behind a clock
Choose an unexplored aisle in a fantasy shop.|Polite curses|Pocket weather
Pick a theme for mismatched socks.|Breakfast foods|Ocean creatures
Choose a silly parade vehicle.|Rolling teapot|Giant roller skate
Pick an unusual ice-cream topping.|Toasted cornflakes|Crushed pretzels
Adopt a job on a miniature railway.|Paint the signs|Announce arrivals
Choose an illustrated map symbol.|Sleeping fox|Crooked umbrella
Pack one item for a puppet road trip.|Tiny top hat|Tiny megaphone
Pick a ridiculous doorbell noise.|A single duck quack|A regal trumpet
Choose a feature for an enchanted coat.|Self-warming cuffs|A pocket that sorts coins
Select an obscure contest to watch.|Paper plane accuracy|Competitive gift wrapping
Give a toy dragon a hobby.|Model trains|Pottery
Pick a seaside postcard design.|Stormy lighthouse|Crab picnic
Which urban treasure hunt clue would you follow?|Look for a blue lion|Count the golden windows
Name a cafe's signature snack.|Moon toast|Pocket pie
Choose a fancy seat for a toy frog.|Velvet matchbox|Silk-lined mug
Choose the paint for a traveling circus wagon.|Deep plum|Sea glass green
Pick a landmark for a fictional village.|A backwards clock|A perfectly square pond
Choose an unexpected sport for robots.|Curling|Synchronized swimming
`,
  ),
  "think-alike": cards(
    "think-alike",
    `
Name something you might rent for one afternoon.
Name a sound you would expect to hear at the seaside.
Name a shape that appears on a road sign.
Name a food that comes in layers.
Name something that would be awkward to gift-wrap.
Name a tiny thing you might find in a sofa.
Name an animal that would make a poor librarian.
Name a job that needs excellent balance.
Name something a magician might carry.
Name a snack that makes a loud crunch.
Name something you'd put on a pirate flag.
Name an object that becomes slippery when wet.
Name something with more than four wheels.
Name something you might see through a telescope.
Name a plant that people grow in a kitchen.
Name something that makes a squeaking noise.
Name a souvenir small enough for a pocket.
Name a tool you might use to measure something.
Name something that drifts on the wind.
Name something with a lid that clicks.
`,
  ),
  "predict-my-ranking": cards(
    "predict-my-ranking",
    `
Rank these ways to spend a free hour.|Make something|Take a walk|Play a game
Rank these breakfast textures.|Crunchy|Fluffy|Crispy
Rank these surprise invitations.|An aquarium after hours|A rooftop concert|A studio tour
Rank these superpowers for a rainy day.|Dry instantly|Summon hot soup|Hop between doorways
Rank these paths through a garden.|A fern tunnel|A stepping-stone stream|A rose arch
Rank these board-game roles.|The strategist|The negotiator|The explorer
Rank these sounds outside a window.|Gentle rain|Rustling leaves|Distant waves
Rank these evening treats.|Fresh popcorn|Warm cookies|Cold watermelon
Rank these fictional sidekicks.|A clever crow|A tiny dragon|A loyal robot
Rank these summer activities.|Sand sculpture|Picnic games|Stargazing
Rank these tiny inventions.|A self-stirring mug|A bookmark that remembers quotes|A folding lunch tray
Rank these costume materials.|Cardboard|Fabric scraps|Colored paper
Rank these things to learn in a workshop.|Pottery|Wood carving|Bread baking
Rank these viewpoints.|A hilltop bench|A ferris wheel|A lighthouse balcony
Rank these ways to tell a story.|Comic strip|Campfire tale|Short film
Rank these dream library upgrades.|A fireplace|A rooftop terrace|An all-night snack cart
Rank these ways to travel a mile.|Ride a bike|Paddle a canoe|Roller-skate
Rank these carnival games.|Ring toss|Duck pond|Beanbag targets
Rank these souvenirs of a great day.|A photograph|A handwritten note|A small keepsake
Rank these roles at a pretend detective agency.|Interview witnesses|Map the clues|Decode letters
`,
  ),
  "group-awards": cards(
    "group-awards",
    `
Best at making a newcomer feel part of the group
Most likely to find wonder in a very ordinary object
Best curator of snack combinations
Most imaginative nickname inventor
Best at explaining a game to first-time players
The calm-in-a-chaotic-kitchen award
Best at remembering a tiny detail from someone's story
Most inventive use of a cardboard box
Most likely to notice the quietest person's good idea
Best imaginary expedition leader
Most likely to bring a spare pencil for everyone
Best at turning a mistake into a funny story
Most enthusiastic audience member
Best detective of missing household objects
Most thoughtful playlist maker
Most original suggestion for a team name
Best at finding shapes in clouds
Most likely to put the finishing touch on a group project
Best teller of a small, happy piece of news
Most likely to turn a five-minute break into a creative game
`,
  ),
  "draft-your-crew": cards(
    "draft-your-crew",
    `
Stage a concert on a drifting iceberg.|Stage designer|Penguin usher|Floating drum technician
Open a cafe for time travelers.|Century translator|Menu historian|Paradox checker
Bring a tiny circus to a giant's house.|Ringmaster|Teacup acrobat|Safety spotter
Run a midnight library for nocturnal animals.|Owl librarian|Bat guide|Silent snack chef
Sail a paper ship across a puddle ocean.|Fold engineer|Weather watcher|Bottle-cap navigator
Organize the first lunar picnic.|Crumb catcher|Blanket anchor|Moon menu planner
Help a dragon move apartments.|Treasure packer|Flameproof mover|Cave scout
Broadcast a radio show from a tree.|Branch engineer|Bird interviewer|Weather reporter
Plan an awards show for imaginary inventions.|Host|Trophy maker|Demonstration expert
Build a snow village before sunrise.|Ice architect|Lantern keeper|Snow sculptor
Deliver a birthday cake through a hedge maze.|Route planner|Cake guardian|Lookout
Host an underwater chess tournament.|Board anchor|Octopus referee|Bubble commentator
Turn a clock tower into a hotel.|Bell scheduler|Room designer|Guest guide
Explore a city where every street floats.|Bridge builder|Map artist|Wind reader
Run a lost-and-found for fairy-tale objects.|Glass slipper fitter|Magic tester|Return courier
Put on a silent play for shy ghosts.|Ghost director|Prop wrangler|Lighting designer
Organize a parade through a miniature town.|Float builder|Marching band leader|Crowd guide
Design an obstacle course for toy cars.|Ramp builder|Track painter|Test driver
Keep a lighthouse lit during a festival of moths.|Lens cleaner|Moth guide|Signal keeper
Film a cooking show inside a dollhouse.|Miniature chef|Camera operator|Forklift operator
`,
  ),
  "find-common-ground": cards(
    "find-common-ground",
    `
Find three oddly specific sounds everyone enjoys.
Find three little things everyone has fixed or learned to fix.
Find three smells that remind everyone of somewhere specific.
Find three games everyone could teach without looking up rules.
Find three small comforts everyone would pack for an overnight trip.
Find three skills everyone would try in a friendly workshop.
Find three tools everyone has used for an unintended purpose.
Find three rainy-day activities everyone would happily join.
Find three foods everyone likes in an unusual combination.
Find three types of places where everyone has gotten wonderfully distracted.
Find three objects everyone has kept for a story behind them.
Find three small everyday inconveniences everyone would invent a solution for.
Find three fictional places everyone would spend an afternoon exploring.
Find three kinds of collections everyone would enjoy browsing.
Find three jobs everyone would try for just one hour.
Find three picnic upgrades everyone would appreciate.
Find three ways everyone has celebrated someone else's success.
Find three things everyone likes to see through a window.
Find three things everyone would put in a neighborhood time capsule.
Find three rules everyone would propose for a shared clubhouse.
`,
  ),
  "guess-the-group-split": cards(
    "guess-the-group-split",
    `
Would you ride a slow train for the scenery alone?
Would you sign up for a pottery class this weekend?
Would you name a pet after a food?
Would you choose a surprise dessert over your usual favorite?
Would you rather keep the movie ending a complete surprise?
Would you visit a museum dedicated only to clouds?
Would you grow herbs on a windowsill?
Would you wear socks with a different pattern on each foot?
Would you trade a souvenir shop stop for a local bakery stop?
Would you volunteer to read the first line of a group story?
Would you join a beginners' dance class with this group?
Would you put pineapple in a grilled sandwich?
Would you take a silent walk for half an hour?
Would you rather build a team flag by hand than buy one?
Would you wake up early for a meteor shower?
Would you try a puzzle with no picture on the box?
Would you write a postcard to your future self?
Would you enter a paper airplane contest?
Would you listen to an entire album on a long bus ride?
Would you save a strange-looking stone as a keepsake?
`,
  ),
};

export const banks = applyUnratedEditions(originalBanks);

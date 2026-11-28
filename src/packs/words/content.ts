import { applyUnratedEditions } from "@/content/editions/unrated";
import type { Entry } from "@/lib/types";

// A line is one complete playable card. A vertical bar separates paired fields.
const lists: Record<string, string> = {
  "name-five": `Things a suitcase could get stuck on
Foods that crack when you bite them
Things a magician might keep in a pocket
Objects you can fold with two hands
Sounds you might hear at a train station
Things drawn on a treasure map
Jobs that use a ladder
Places where someone might whisper
Things that come in pairs
Things that leave a trail
Items a tiny dragon could sleep in
Things that spin without wheels
Things you could stack on a desk
Signs that a storm is coming
Things that could make a picnic messy
Objects that have a handle
Ways to get across a river
Foods you can eat with chopsticks
Things with an on switch
Reasons to carry an umbrella indoors
Things that can have a frame
Things you would find under a couch
Items that might jingle in a bag
Things a detective might photograph
Reasons someone might wave
Animals that would make odd bus passengers
Things that look smaller from a plane
Things that could float in a bathtub
Ways to leave someone a message
Things you might hang on a hook
Things that would be hard to gift-wrap
Reasons a robot might need a day off
Games played with a ball
Things you can draw without lifting your pen
Objects that make good bookends
Places with a long line
Things a theater crew might carry
Things you could label with a sticker
Things you might chase across a lawn
Objects you could balance on a spoon`,
  categories: `Things sold at a bakery
Animals with tails
Things in a backpack
Musical instruments
Things with buttons
Things at a campsite
Kinds of footwear
Things in the sky
Fruits and vegetables
Types of hats
Things you can rent
Foods served in bowls
Things used in a kitchen
Forms of transport
Things in an art studio
Things in a hotel lobby
Things found in a garden
Places people work at night
Things made of glass
Sports equipment
Things you can climb
Kinds of furniture
Things that come on a roll
Things that use batteries
Animals that lay eggs
Things at a parade
Things on a breakfast table
Kinds of fabric
Items in a first-aid kit
Things in a library
Things that can bounce
Things you fasten or tie
Things you can see at a concert
Things used to tell time
Souvenirs you could bring home
Ice cream flavors
Things that can melt
Things that can carry water
Things you might find in a garage
Things you might see near a harbor`,
  "letter-categories": `B|Things that can be folded
C|Watercraft
S|Athletes' moves
P|Things you can pour
T|Shapes a cookie cutter could make
M|Things found on a menu
A|Things you might see at an aquarium
R|Things a stage crew might roll onto the stage
L|Things a waiter might bring you
F|Parts of an animal
D|Words you might shout during a game
G|Things you can use to clean something
H|Household chores
W|Things you can wrap as a present
J|Foods that come in a jar
O|Things with a shell or peel
N|Things often made of metal
E|Things with pages
V|Things commonly kept in a glass container
K|Things you might see at a playground`,
  "alphabet-race": `Objects you could identify by touch
Jobs where a tool matters more than a desk
Things you could see reflected in a downtown shop window
Savory pancake toppings
Sounds that could give away a hiding spot
Things that could leave tracks on freshly fallen snow
Things you might find in a tide pool or washed up on a beach
Things that hang overhead indoors or outdoors
Things you'd want to label before sharing a storage cupboard
Things you can open and close without damaging them
Things that could pass the time in a waiting room without a phone
Things useful beside a busy bicycle rack
Materials you could use to make a model building
Things you could mend with a needle and thread
Public places where you could meet someone for the first time
Actions a stage magician could use in a show
Things you could learn to make at a neighborhood skill swap
Clues that time has passed even though nobody checked a clock
Equipment or supplies for putting a paper message somewhere people will read it
Things a market stall could sell by the bunch, bundle or stack`,
  "last-letter-chain": `Hail|Words and phrases for weather
Stir|Things you do when preparing food
Stamp|Things you need or use to send a letter
Dream|Words and phrases about sleeping and waking
Weekend|Words and phrases you might read on a calendar
Sing|Things a performer does onstage
Ping|Sounds a machine can make
Zipper|Fasteners and things used to fasten
Ladder|Things you see at a construction site
Float|Things you might see in a parade
Receipt|Things used or said at a shop checkout
Shelf|Things you can find at a library
Banana|Things you can put in a smoothie
Map|Things you might find in a board-game box
Sprinkles|Things at an ice cream shop
Bandage|Things you might find in a first-aid kit
Paintbrush|Supplies in a craft cupboard
Feather|Things light enough to blow across a table
Dresser|Things that can go in a moving van
Streetlamp|Things that glow outdoors at night`,
  "rhyme-round": `Bead
Brush
Cap
Twig
Bean
Toast
Zest
Drift
Coil
Fluff
Cob
Mint
Glide
Flame
Stripe
Blot
Dent
Clip
Twins
Hatch`,
  "word-association": `Seesaw
Shoebox
Hoot
Flicker
Static
Porch
Rink
Cymbal
Lavender
Latch
Sawdust
Stencil
Beaver
Yawn
Jar
Whisk
Bill
Dock
Juggle
Flake`,
  "opposite-attack": `Asleep|Awake
Buy|Sell
Tangled|Untangled, free of knots
Optional|Required, mandatory
Inhale|Exhale, breathe out
Rotten|Fresh, unspoiled
Polite|Rude, impolite
Clockwise|Counterclockwise, anticlockwise
Soaked|Dry
Remember|Forget
Thaw|Freeze
Empty|Full, filled
Upright|Upside down, inverted
Overestimate|Underestimate
Publicly|Privately, in private
Win|Lose
Intentionally|Accidentally, unintentionally
Shortage|Surplus, excess
Unanimous|Divided, split
Optimistic|Pessimistic`,
  "dont-say-yes-or-no": `Would you trust a pigeon to deliver your lunch?
Is breakfast better at night?
Have you ever worn two different socks on purpose?
Could you find your front door with your eyes closed?
Is a dragon a practical house pet?
Would you take the last seat on a spaceship?
Do you think your shoes make a good sound?
Was yesterday a good day for soup?
Could a robot tell a funny joke?
Are there more spoons than forks in your kitchen?
Would you rename the moon if you could?
Is it possible to pack too many snacks?
Do you prefer the corner piece of a brownie?
Could you live above a bowling alley?
Would you swap voices with a cartoon duck?
Can a sandwich be too tall?
Do you keep ticket stubs?
Is a tiny spoon better for dessert?
Would your ideal holiday include a train?
Could you give directions using only landmarks?`,
  "forbidden-letter": `Describe a perfect breakfast|S
Explain how to wrap a present|B
Invent a name for a bakery and its signature dish|M
Describe a windy afternoon|L
Review a fictional superhero's outfit|P
Give directions to an imaginary lake|T
Explain a rule for a new sport|D
Describe the view from a lighthouse|F
Pitch a museum for lost objects|C
Tell us what a penguin packs for vacation|R
Explain what you would put in a treehouse|G
Describe a mystery visitor at the door|W
Plan a parade for your neighborhood|H
Give a pep talk to a tired bicycle|N
Describe a room entirely in one color|U
Create a job for a polite ghost|K
Explain how to choose a comfortable chair|V
Tell us why a castle needs a snack bar|Y
Describe a machine for sorting laundry|J
Announce a sale at an imaginary shop|Z`,
  "no-um-allowed": `The snack that deserves its own holiday
The secret life of a library book
A city where all doors slide sideways
A sport for people who dislike running
How to choose a name for a lighthouse
Why your fictional restaurant has no plates
What a cloud might write in its diary
Three uses for a really long scarf
How to welcome a visitor from the future
A guide to surviving an overly quiet elevator
Why every park needs a tiny stage
Your ideal job at a theme park
A museum exhibit about today
A product designed for very tall cats
The worst time for a surprise parade
Rules for sharing a house with a wizard
How a clock might spend a day off
A class everyone should get to teach
The best hiding place for a birthday gift
A new tradition for rainy Wednesdays`,
  "word-bomb": `Things at a beach
Pizza toppings
Animals smaller than a chair
Things with a lid
Things made of wood
Jobs with a uniform
Things with wheels
Things you can switch on
Things with pockets
Things you can slice
Things at an airport
Things you can squeeze
Things you can post in the mail
Things water can ruin
Things made of paper
Things you plug in
Things at a fair
Things in a park
Things you might spill
Things a dog could fetch`,
  "memory-chain": `Name things you could test with a single drop of water.
Name objects you could trace around to make a surprisingly good letter.
Stock a museum display with objects that have springs.
Name things a duck could stand under to get out of the rain.
Name games you could slow down by using a balloon instead of a ball.
Name objects a robot could pick up with a magnet for a hand.
Put objects that rattle when you shake them into an imaginary band.
Name small things that could roll through a cat flap.
Fill a costume trunk with things you wouldn't wear through an ordinary doorway.
Choose everyday objects to pin on the moon like medals.
Name things a person could deliver to your door without ringing the bell.
Name things a museum could label 'This Used to Be Much Bigger.'
Name sounds a train passenger might mistake for the train starting up.
Invent things a scarecrow could wear to work besides a hat.
Name things you'd put on a shelf labeled 'Do Not Turn Upside Down.'
Name lights a city would switch on before sunrise.
Name things you could use as a bookmark for exactly one minute.
Name places where you might find a printed arrow pointing down.
Name things that a giant could use as a toothpick.
Name useful things you could make from one sock that's lost its partner.`,
};

export interface WordCard extends Entry {
  id: string;
  text: string;
  extra?: string;
}

const originalBanks: Record<string, WordCard[]> = Object.fromEntries(
  Object.entries(lists).map(([slug, list]) => [
    slug,
    list.split("\n").map((line, index) => {
      const [prompt, extra] = line.split("|");
      return {
        id: slug + "-" + (index + 1),
        text: prompt,
        ...(extra ? { extra } : {}),
      };
    }),
  ]),
);

export const banks = applyUnratedEditions(originalBanks);

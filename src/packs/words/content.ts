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
  "letter-categories": `B|Things sold in a bakery
C|Animals
S|Items of clothing
P|Things in a kitchen
T|Objects in a classroom
M|Musical instruments
A|Things that fly
R|Things in a garden
L|Foods
F|Words for movement
D|Jobs
G|Things that grow
H|Things in a bathroom
W|Things near a beach
J|Things to wear
O|Things that are round
N|Things on a desk
E|Things that use electricity
V|Things on a road
K|Things found in a home`,
  "alphabet-race": `Things you could pack for a trip
Things you can see from a car
Foods and ingredients
Things in a giant department store
Living things
Objects in an imaginary mansion
Character names for an adventure story
Things you can draw
Things that belong in a museum
Names for a pet
Things an explorer might discover
Things a wizard could turn into
Words to describe a meal
Things to bring to a festival
Things that appear in a movie
Things someone might collect
Ideas for a costume
Things a robot could be trained to do
Words to describe weather
Things that could fill a toy chest`,
  "last-letter-chain": `Umbrella|Things you can carry
Notebook|Things in a classroom
Dolphin|Animals
Peach|Food and drink
Flute|Music
Bridge|Things out on the street
Spider|Living things
Boot|Things people wear
Hammer|Things you might find in a garage
Pencil|Things you can hold
Canyon|Things in nature
Falcon|Things that move
Rice|Things in a kitchen
Tent|Things at a campsite
Mask|Things in a theater
Castle|Places
Shell|Things near the sea
Glove|Sports and equipment
Orchid|Things in a garden
Drum|Things that make sounds`,
  "rhyme-round": `Lake
Night
Spoon
Tree
Chair
Breeze
Bell
Stone
Plate
Sand
Ring
Boat
Glue
Mouse
Cloud
Corn
Sheep
Start
Clock
Cream`,
  "word-association": `Orbit
Velvet
Thunder
Lemon
Lantern
Puzzle
Echo
Museum
Mirror
Pebble
Paint
Tunnel
Steam
Ticket
Glacier
Curtain
Siren
Cinnamon
Velcro
Compass`,
  "opposite-attack": `Arrive|Leave, depart
Heavy|Light
Early|Late
Silent|Loud, noisy
Expand|Contract, shrink
Above|Below, beneath
Borrow|Lend
Ancient|Modern, new
Include|Exclude, omit
Rough|Smooth
Rise|Fall, sink
Narrow|Wide, broad
Accept|Reject, refuse
Temporary|Permanent
Opaque|Transparent, clear
Connect|Disconnect, separate
Maximum|Minimum
Shallow|Deep
Exterior|Interior
Fragile|Sturdy, robust`,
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
  "memory-chain": `Pack a picnic basket
Stock a pretend space station
Fill a wizard's coat pockets
Open a shop that sells only blue things
Collect souvenirs on a train trip
Gather props for a play
Build a monster's breakfast
Load a delivery bicycle
Decorate a tiny parade float
Fill the lost-and-found box
Put clues in a detective's notebook
Load supplies onto a pirate ship
Design exhibits for a toy museum
Bring supplies to a treehouse
Plan an extremely long sandwich
Assemble a superhero's utility belt
Pack a bag for a rainy holiday
Invent events for a neighborhood festival
Name guests at an animal tea party
Fill a suitcase for a time traveler`,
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

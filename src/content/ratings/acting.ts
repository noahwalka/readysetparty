import type { Entry } from "@/lib/types";
import type { PublicRating } from "@/lib/ratings";
import { banks } from "@/packs/acting/content";

function nextCards(slug: string, rating: PublicRating, text: string): Entry[] {
  return text
    .trim()
    .split("\n")
    .map((value, i) => ({
      id: slug + "-" + rating.toLowerCase() + "-edition-" + (i + 1),
      text: value.trim(),
    }));
}

export const publicDecks: Record<string, Record<PublicRating, Entry[]>> = {
  charades: {
    G: [
      ...banks["charades"].filter(
        (card) =>
          ![
            "charades-8",
            "charades-10",
            "charades-23",
            "charades-34",
            "charades-36",
          ].includes(card.id),
      ),
      ...nextCards(
        "charades",
        "G",
        `
Coiling a garden hose
Blowing bubbles through a giant wand
Flying a paper plane between two chairs
Hatching from an egg
Leading a parade with a baton
Catching fireflies in a jar
Opening a folding deck chair
Signing a giant birthday card
Lining up dominoes
Taking a tortoise for a walk
Picking berries from a tall bush
Cleaning a telescope lens
Raking leaves into a pile
Feeding an enormous baby bird
Making a daisy chain
Zipping up a tent
Stacking a tower of toy blocks
Rolling dough with a rolling pin
Cutting paper snowflakes
Clapping along to a silent beat
Setting up a puppet theater
Paddling a canoe around a bend
Tuning a violin
Looking through a submarine periscope
Ringing a tower bell
Weaving ribbons around a maypole
Brushing sand from a picnic blanket
Planting tulip bulbs
Hanging sheets on a clothesline
Observing a frog through binoculars
Carving a pumpkin grin
Stamping a passport
Holding an ice cream cone in sunshine
Packing sandwiches into a lunchbox
Hanging ornaments on a tall branch
Teaching a duckling to swim
Marching like a toy soldier
Pressing flowers between book pages
Carrying a tower of fairy cakes
Sitting very still for a portrait
Clipping a sheep's wool
Kneading bread dough
Guiding a model train
Tossing a pancake into a pan
Rolling a sleeping bag
Squeezing oranges into a jug
Stringing beads for a necklace
Peeling a sticker off glass
Watching a shooting star
Pulling a sled up a hill
Mending a hole in a sock
Sprinkling seeds for a bird
Hoisting a flag
Shining shoes for a parade
Bending to smell a flower
Shaking sand out of a shoe
Measuring a doorway with a tape
Reading a map by torchlight
Spinning a toy top
Picking up a sea star
Winding a cuckoo clock
Arranging fallen leaves by size
Weighing fruit on a market scale
Blotting a watercolor painting
Pumping air into a bike tire
`,
      ),
    ],
    PG: [
      ...banks["charades"].filter((card) =>
        [
          "charades-8",
          "charades-10",
          "charades-23",
          "charades-34",
          "charades-36",
        ].includes(card.id),
      ),
      ...nextCards(
        "charades",
        "PG",
        `
Unsticking a shoe from bubble gum
Discovering a price tag still on your hat
Fighting with an automatic hand dryer
Greeting a mannequin like an old friend
Playing air guitar with a broom
Trying not to sneeze inside a mascot head
Brushing your teeth with imaginary boxing gloves
Marching with a sock sliding off your heel
Getting a jacket hung on a door handle
Using the front camera as a mirror and posing
Jogging after a rolling orange
Realizing a chair is a rocking chair
Doing a victory dance too early
Dragging an enormous stuffed bear home
Trying to whistle with a mouth full of crackers
Flicking imaginary spaghetti off a sleeve
Looking for the end of a roll of tape
Orbiting a spider with a dustpan
Reaching for a snack without leaving the couch
Fixing a hairdo flattened by a helmet
Taking a group selfie on a very short timer
Getting the hiccups while conducting
Performing ballet in imaginary rain boots
Searching every pocket for a receipt
Riding a shopping trolley like a parade float
Testing every squeaky floorboard
Pretending you meant to walk into the wrong room
Learning to snap your fingers
Catching popcorn with an invisible bucket
Forgetting which hand hides the coin
Pulling your sleeve down over a wrist stamp
Getting a shoelace caught in a suitcase wheel
Opening an overfilled cupboard
Defending a sandwich from nosy pigeons
Trying a tiny sample spoon with enormous ceremony
Navigating a revolving door with a pool noodle
Making a serious face in a funhouse mirror
Unpacking a suitcase full of inflatable toys
Sneaking a large present past a curious child
Demonstrating an exercise machine backwards
Chasing a hat along a train platform
Realizing your "pet" is a robot vacuum
Cheering for a bowler before the ball arrives
Putting on a shirt over a party hat
Mistaking an ice pack for a sandwich
Drawing a perfect circle with your elbow
Fitting a pool float in a tiny bag
Trying to walk quietly in flippers
Conducting a dramatic taste test of tap water
Hiding a giggle behind a menu
Attempting to untangle two sets of shoelaces
Taking your first sip of a very sour lemonade
Holding a broken umbrella like a sophisticated parasol
Helping a reluctant inflatable flamingo through a door
Silently auctioning the last cookie
Trying to put a duvet inside its cover
Learning a dance from a reflection in a spoon
Unrolling a huge yoga mat in a tiny room
Searching ice cubes for a lost grape
Brushing crumbs off a jacket before a photo
Mixing paint and getting the least expected color
Checking whether two mismatched socks look intentional
Selling a banana like an auction masterpiece
Showing off an invisible pet hamster
Trying to wear a giant foam finger as a shoe
Admiring a hairdo sculpted by static electricity
Miming a drum solo during a long elevator ride
Walking in a straight line after spinning
Wearing a backpack backwards to find the zip
Tearing a napkin while folding a swan
Clearing frost from glasses in a steamy kitchen
Squeezing through an imaginary turnstile with a giant teddy
Pulling a never-ending noodle out of soup
Pretending a lost button is a rare fossil
Trying to stop a shopping receipt blowing away
Painting a wall that is already the same color
Conducting interviews with an imaginary hairbrush
Showing your biceps to a statue
Trying to get the last chip out quietly
Balancing pretend books while bowing
Saluting a flag that keeps wrapping around its pole
Trying the exact dance move your shadow does
Inspecting a buffet plate like a detective
Struggling with a roll of cling film
Bowing to an audience of houseplants
Searching for your name on a giant trophy
Putting stickers on a balloon without popping it
Walking a pretend runway holding grocery bags
Making a grand entrance with squeaky knees
Flipping an imaginary pen and missing the catch
Counting sheep that won't jump the fence
Performing a slow-motion race replay
Licking imaginary icing off a whisk
Assembling a shelf and finding one extra piece
Sticking a fridge magnet to everything except the fridge
`,
      ),
    ],
    "PG-13": [
      ...nextCards(
        "charades",
        "PG-13",
        `
Practicing a greeting for your crush in a mirror
Realizing you've been waving at your date's reflection
Reading a love note upside down
Reaching for the same movie popcorn
Ditching a grand romantic entrance when the door sticks
Trying to look unbothered by a text notification
Sliding a note across a table without eye contact
Spotting a crush across a noisy station
Practicing a slow dance alone with a cushion
Blushing after a stranger holds the door
Hiding butterflies behind a giant menu
Choosing a photo for a dating profile
Tearing up a dramatic breakup speech
Pretending the flowers you're carrying are for yourself
Using a car window to fix your hair as the window rolls down
Making space for a shy dance partner
Trying on three jackets for one coffee date
Delivering a wink that turns into an eye twitch
Trading seats in a cinema to sit closer
Taking a deep breath before knocking on a first date's door
Trying to look cool when the bowling ball crawls
Finding your crush in the crowd after scoring a goal
Accepting a handmade valentine with both hands
Seeing a message get read without a reply
Handing out a phone number and forgetting a digit
Covering a spilled drink with more and more napkins
Recognizing an ex at the next café table
Writing a date into your calendar then drawing hearts around it
Slipping a concert ticket into a birthday card
Checking if a photo captured an almost-kiss
Showing your friends the size of a giant bouquet
Losing your train of thought mid-compliment
Trying to keep a surprise date plan hidden
Peeking at your phone under a dinner table
Guarding a signed cast covered in secret messages
Practicing a casual lean against an open gate
Negotiating the awkward hug-or-handshake moment
Smoothing a letter you crumpled in a panic
Passing a secret admirer note to the wrong desk
Realizing your white shirt has a sauce stain
Walking past the same shop window to catch someone's eye
Preparing an imaginary speech for a romantic film award
Strumming a serenade without remembering the chords
Producing an accordion-folded list of places for a second date
Choosing a heart-shaped cookie and breaking it in the bag
Realizing your date is behind you during a pep talk
Trying to read a menu in romantic candlelight
Stepping on a dance partner's imaginary toe
Launching a paper heart and watching it land short
Comparing your heights back-to-back in platform shoes
Looking for a quiet corner after a crowded dance
Wiping fog off glasses for a first impression
Taking off a costume mask to reveal a crush
Panicking when two friends walk toward your hiding place
Greeting the wrong person in a matching coat
Carrying a giant teddy bear on a crowded date night bus
Forgetting which seat you reserved on movie night
Sticking a heart sticker on the back of your phone
Recording a confession and listening back in horror
Finding confetti in your hair after a school dance
Trying to wave while holding two takeaway drinks
Arranging rose petals that blow into a drain
Hiding a bad drawing of a crush in a sketchbook
Searching a party for the friend who promised backup
Dancing through the silence between two party songs
Collecting imaginary fan mail before a date
Reaching for a date's umbrella just as the rain stops
Trying to find your flattering side in a photo booth
Reading an elaborate acrostic note and counting the initials
Finding the wrong initials carved into your handmade gift
Pretending not to notice a cute dog judging your date
Finding room for two on a very narrow bench
Leaning in so you can actually hear a compliment
Discovering the heart-shaped locket is empty
Practicing a casual hair flip in a stiff hat
Trying to look calm in a glass elevator with a crush
Buying one flower and receiving the entire display
Looking among the balloons for a hidden dance invitation
Catching a bouquet nobody threw toward you
Turning down the wrong street while walking beside a crush
Untangling friendship bracelets you both put on backwards
Returning a hoodie and finding a snack in its pocket
Playing it cool when an autograph smears
Realizing you both ordered the same enormous sundae
Trying to pin a flower to a jacket without poking yourself
Reading the clue on a romantic scavenger hunt
Holding hands through imaginary mittens for the first time
Practicing a graceful skating date introduction on carpet
Packing a picnic then noticing the rain forecast
Trying to recognize a dance partner at a masquerade
Removing heart doodles from your notebook before lending it
Realizing your headphones played the love song out loud
Scrubbing lipstick off your teeth in a compact mirror
Turning a disastrous hand kiss into a high five
Waking your phone screen to see if a typing bubble returned
Showing a friend how wide your eyes got during the compliment
Running for a train as a scarf unravels behind you
Trying to read a tiny heart-shaped candy message
Sneaking a tired yawn into a glamorous party pose
Taking the long way home to finish a good conversation
`,
      ),
    ],
  },
  "guess-the-word": {
    G: [
      ...banks["guess-the-word"],
      ...nextCards(
        "guess-the-word",
        "G",
        `
Hourglass
Jigsaw
Windmill
Lantern
Wheelbarrow
Kaleidoscope
Paintbrush
Waterfall
Teaspoon
Feather
Suitcase
Raindrop
Notepad
Paperclip
Mailbox flag
Butterfly
Pebble
Treehouse
Moat
Drawbridge
Cinnamon
Snow globe
Helicopter
Basket
Cloud
Pinecone
Violin
Marble
Bandstand
Cardboard
Planetarium
Oven mitt
Pancake
Hiking boot
Plum
Peppermint
Rainbow
Springboard
Canvas
Bell tower
Cricket
Blueberry
Ribbon
Thimble
Napkin
Toucan
Lemonade
Bridge
Prism
Train tunnel
Bamboo
Cello
Stethoscope
Mosaic
Carousel
Sparrow
Wheelbarrow race
Quilt
Paperweight
Microscope
Waterwheel
Wind chime
Tortoise
Easel
Gazebo
Origami
Raft
Igloo
Canyon
Seashell
Measuring tape
Wagon
Ice rink
Fountain
Oar
Apron
Horizon
Porthole
Yarn
Brass bell
`,
      ),
    ],
    PG: [
      ...nextCards(
        "guess-the-word",
        "PG",
        `
Bedhead
Whoopee cushion
Fake mustache
Laundry avalanche
Squeaky sneaker
Googly eyes
Static hair
Pocket lint
Dance-off
Sock puppet
Gummy worm
Banana peel
Clown car
Brain freeze
Belly flop
Soggy biscuit
Bloopers
Noodle arms
Oversized sunglasses
Slippery soap
Snort-laugh
Rubber chicken
Stink bomb
Spilled cereal
Grouch
Sticky fingers
Costume mishap
Napkin bib
Bouncy castle
Hiccup
Shower singing
Mascot suit
Bad haircut
Zipper snag
Pajama day
Lost sock
Finger painting
Messy bun
Chicken dance
Mud pie
Food fight
Snaggletooth pumpkin
Sneezing fit
Cardboard crown
Secret handshake
Funny bone
Handprint
Tongue twister
Unicycle
Rubber duck
Mismatch
Doodle
Fuzzy slippers
Foam finger
Yodel
Slow clap
Cartwheel
Cookie crumbs
Popcorn beard
Tangled headphones
Silly walk
Double take
Wobbly stool
Bubble wrap
Dress rehearsal
Trick candle
Hula hoop
Pudding cup
Overpacked backpack
Victory wiggle
Waddle
Unflattering hat
Cannonball splash
Grumpy cat
Dust bunny
Laugh track
Fake freckles
Velcro wallet
Disguise
Photobomb
Splat
Lopsided cake
Juggling act
Whipped cream
Sinkhole sundae
Costume change
Silly string
Mop wig
Crayon portrait
Air guitar
Sneaky snack
Feather boa
Slime
Sticky note prank
Burp cloth
Marching penguin
Bow tie pasta
Chewing gum bubble
Goose chase
Crooked bangs
`,
      ),
    ],
    "PG-13": [
      ...nextCards(
        "guess-the-word",
        "PG-13",
        `
Crush
Mixed signals
Friend zone
First date
Awkward silence
Double date
Love letter
Butterflies
Secret admirer
Meet-cute
Left on read
Promposal
Cheesy pickup line
Dance partner
Blushing
Breakup song
Third wheel
Flirting
Slow dance
Love triangle
Awkward hug
Poetry slam
Secondhand embarrassment
Group chat
Soft launch
Heart emoji
Side-eye
Cringe
Mutual friend
Unread message
Shaky voice
Rivalry
Crush playlist
Wingmate
Nervous laugh
Fashion disaster
Secret nickname
Oversharing
Romantic comedy
Unrequited love
Overthinking
Dramatic entrance
Anonymous valentine
Texting typo
Borrowed hoodie
Screen name
Jealousy
One-sided conversation
Rehearsed introduction
Double texting
Tense elevator ride
Karaoke confession
Speechless
Forehead kiss
Almost kiss
Awkward goodbye
Big gesture
Stage fright
Social battery
Last-minute cancellation
Vague posting
Mirror selfie
Seen receipt
Embarrassing ringtone
Accidental like
Lipstick smudge
Matching outfits
Friendship bracelet
Trust fall
Crush reveal
First impression
Pinky promise
Heartbreak
Public apology
Rebound crush
Flattering filter
Misheard compliment
Long-distance friendship
Tearjerker
Date night
Talking stage
All-caps reply
Ghosted
Voice crack
Swoon
Makeup streak
Rain check
Afterparty
Favorite ex
Ship name
Sweaty palms
Mutual nervousness
Online status
Missed connection
Collab playlist
Handwritten confession
Dancing queen
Brutal honesty
Bad timing
Movie kiss
`,
      ),
    ],
  },
  "draw-and-guess": {
    G: [
      ...banks["draw-and-guess"],
      ...nextCards(
        "draw-and-guess",
        "G",
        `
A turtle carrying a lantern
A snowflake in a mitten
A tree with a tiny door
A wheelbarrow full of stars
A fox crossing a log
A flag on a sand dune
A mailbox beside a pond
A lighthouse below a crescent moon
A hedgehog next to a pear
An owl inside a clock
A striped kite in a tree
A canoe under a bridge
A snow globe holding a tent
A dragonfly over a lily pad
A scarecrow with a sunflower
A penguin beside a mailbox
A sailboat in a bottle
A telescope on a balcony
A swan and two ducklings
A butterfly on a bookmark
A moon-shaped night light
A submarine passing a jellyfish
A cave beneath a waterfall
A birdhouse with two balconies
A rainbow reflected in a puddle
A teapot on a camp stove
A tower of alphabet blocks
A wagon carrying a watermelon
A spiral staircase in a lighthouse
A daisy woven into a crown
A castle gate with a drawbridge
A finch on a weather vane
A mitten on a fence post
A picnic blanket under an apple tree
A book with a feather tucked inside
A hummingbird beside a trumpet-shaped flower
A drum beside a campfire
A sleeping cat under a piano
A pony at a wishing well
A windmill beside a field of tulips
A basketball in a laundry basket
A paper boat in a rain gutter
A flute resting across a music stand
A pair of skates on a hook
A firefly in a glass jar
A spoon on top of a honey pot
A seashell beside a sand dollar
A key on a ribbon
A giraffe reaching a tree branch
A grandfather clock at midnight
A helicopter lifting a basket
A wheel of cheese with a wedge missing
A flock flying in a V
A shoe print beside a paw print
A mushroom next to a pine cone
A rocking chair under a quilt
A wind chime on a porch
A tent with a compass outside
A waterfall framed by two pines
A starfish under an arch of coral
A vegetable garden with a watering can
A crayon beside a half-colored rainbow
A train going through a tunnel
A row of boots with one tiny boot
A planet with three moons
A lily in a tall vase
A telescope aimed at Saturn
A map with a lighthouse marker
A rabbit beside a garden gate
A jug full of paintbrushes
A Ferris wheel at sunset
A seahorse wrapped around seaweed
A chair beside a chessboard
A crane folding its wings
A tortoise under a fern
An apron hanging by an oven
An easel with a mountain painting
A dog asleep in a canoe
A picnic under a willow
A star cut out of paper
`,
      ),
    ],
    PG: [
      ...nextCards(
        "draw-and-guess",
        "PG",
        `
A banana in a raincoat
A snowman wearing a snorkel
A pizza delivering itself
A skateboard with fuzzy slippers
A giraffe in a photo booth
A potato winning a beauty contest
A bird's nest full of socks
A pencil wearing a tutu
A cat directing traffic
A kangaroo carrying a suitcase
A teacup wearing sunglasses
A penguin on a trampoline
A robot sneezing bolts
A pig doing ballet
A sandwich with a parachute
A blob of jelly escaping a spoon
A hat too tall for a doorway
A marshmallow on a ski lift
An elephant knitting tiny socks
A duck on a unicycle
A cat stuck inside a lampshade
A unicorn with a crooked party hat
A frog on a pizza box throne
A suitcase that won't zip
A pool noodle through a mail slot
A clown shoe with a missing lace
A spoon hiding from a dishwasher
A sunburned snowman on vacation
A monster under a doll bed
A boot growing spaghetti
A chicken racing a wind-up toy
A loaf wearing a bow tie
A mop entering a hair salon
A round cactus in a tutu
A goat autographing a menu
A balloon afraid of a porcupine
A hedgehog hugging a pincushion
A snail pulling a skateboard
A glove walking a sock on a leash
A burger with a fake mustache
A duckling on a waterslide
A beetle lifting a dumbbell
A penguin tangled in tinsel
A dolphin with a watering can
A roller skate serving lunch
A broom sweeping confetti into a heart
A tiny umbrella for a cake
A fish fishing for crackers
A sock conducting an orchestra
A crab wearing six wristwatches
A carrot riding a shopping cart
A scoop of ice cream in earmuffs
A turtle on a squash court
A cheese wheel bowling
A bicycle with one square wheel
A pigeon in a powdered wig
A sheep with an uneven haircut
A walrus playing the triangle
A postcard stuck to a giant magnet
A tiny dog behind giant sunglasses
A bubble bath in a teapot
A potato peeling its jacket
A worm on a diving board
A carrot wearing rabbit slippers
A popcorn kernel with stage fright
A school bus for beetles
A rabbit pulling a magician from a hat
A marching band of toothbrushes
A basketball wearing a toupee
A moth choosing a sweater
A paper airplane stuck in jelly
A pancake flipping the chef
An exploding tube of toothpaste
A rubber duck in a soapbox race
A gorilla painting its toenails
A grape hiding in a fruit hat
A haunted vacuum cleaner
A clumsy spider untangling string
A balloon with a belt
A desk lamp on the witness stand
A blanket fort with a doorbell
A jar of runaway pickles
A carton of eggs on a seesaw
A toy soldier wielding a feather duster
A crooked stack of waffles
A snowball wearing a crash helmet
A donut balancing on a straw
A goose stealing a golf flag
A hat walking its owner
An octopus at a glove shop
A broomstick stuck in traffic
A limbo contest under a noodle
A birthday cake in a helmet
A frog wearing a shower cap
A gnome on a treadmill
An oven mitt giving a high five
A robot washing its hair
A spoon leaning on crutches
A raccoon doing laundry
A jellybean with a jetpack
`,
      ),
    ],
    "PG-13": [
      ...nextCards(
        "draw-and-guess",
        "PG-13",
        `
A love note caught in a paper shredder
Two hands reaching into one popcorn bucket
A heart balloon tangled in a streetlamp
A date hidden behind an enormous menu
A lipstick mark on a coffee lid
A hoodie packed in a gift box
A heart racing past a stopwatch
A slow dance under a disco ball
A bouquet delivered to the wrong locker
A phone with three anxious typing dots
A blush spreading across a selfie
A flaming heart-shaped pizza
A rain cloud over a picnic for two
A third wheel on a tandem bicycle
Two seats divided by a giant bag of snacks
A nervous hand holding a valentine
A love letter sealed with too many stickers
A wilted rose beside a parking ticket
One umbrella and four awkward feet
A candlelit table for one
A date invitation folded into a paper plane
A ring in a gumball machine
A broken heart held together with tape
A tangled string between two tin-can phones
A heart-shaped cookie in two pieces
A paper crown labeled only with hearts
Someone peeking over sunglasses at a crush
A text bubble hitting a brick wall
A box of tissues beside a romance novel
A cartoon heart doing a double take
A school dance corsage on a robot arm
A bouquet of tiny microphones
A shy smile reflected in a compact mirror
A dating profile photo bombed by a dog
A first-date outfit on three hangers
A lucky charm pinned to a dance ticket
A note being passed down a row of desks
A pair of shoes stepping on each other
A secret admirer behind an enormous newspaper
Two phone screens displaying matching hearts
A violinist serenading an empty balcony
An angry heart stomping out of a group chat
A rose hiding under a notebook
A name scratched into a heart-shaped eraser
Lipstick on a front tooth
A badge shaped like a red flag
A nervous heart sweating into a handkerchief
A lost shoe at a fancy dance
Two movie tickets in a cup holder
A cupid arrow stuck in a clock
A blushing moon and winking star
A heart caught in a butterfly net
A person rehearsing a wink in a mirror
Two smoothie straws twisted into a knot
A date night plan erased by a storm
A pizza delivered with a single rose
A comic speech bubble tangled in knots
A coffee date interrupted by a dog
A love letter flown by a drone
A pair of roses dueling for a vase
A phone drowning in heart notifications
A heart-shaped locket with a food photo
A candlelit table rocking on one short leg
Two jackets hanging from a heart-shaped hook
A suitcase full of crumpled apology notes
A pencil nervously chewing its own eraser
A heart squeezed inside a tiny envelope
A group selfie with a blushing bystander
A missed high five on a first date
Two hearts checking a bus timetable
A cloud raining on a handmade valentine
A heart with a patch on its sleeve
A group chat drawn as a crowded elevator
A knight offering a dandelion
A crush reflected in heart-shaped glasses
A bouquet made from twisted headphones
A calendar circled with an oversized heart
A date wearing a price tag on a sleeve
A starry-eyed portrait in a sketchbook
A microphone sweating before a love song
A heart sending smoke signals
A heart-shaped pancake in a burning pan
A flirty wave through a fogged window
A couple stranded in a stalled Ferris wheel
Two nervous hands holding the same train strap
A lipstick tube drawing a question mark
A note launching from a locker like a rocket
A heart locked inside a diary
A selfie stick stuck between two dancers
A flower wilting beside an unanswered phone
A blushing volcano erupting hearts
A table for two under a leaky ceiling
A cupid taking archery lessons
A bookmark peeking from a romance comic
A nervous heart getting its photo taken
A missed call displayed on a paper phone
A pastry shaped like an apology bouquet
A single rose in a sneaker
A heart asking directions at a fork in the road
A kite trailing a long love letter
`,
      ),
    ],
  },
};

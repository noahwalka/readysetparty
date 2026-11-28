import type { Entry } from "@/lib/types";
import { banks } from "@/packs/words/content";
import type { PublicRating } from "@/lib/ratings";

function cards(slug: string, tier: string, text: string): Entry[] {
  return text.trim().split("\n").map((line, i) => ({
    id: slug + "-" + tier + "-" + (i + 1),
    text: line,
  }));
}

export const publicDecks: Record<string, Record<PublicRating, Entry[]>> = {
  "name-five": {
    "G": [...banks["name-five"], ...cards("name-five", "g", `
Things a snowman could wear
Animals with spots
Things that cast interesting shadows
Ways to cross a puddle
Shapes you can make with string
Foods that come in pods
Objects that look like a crescent
Sounds from a busy kitchen
Things that come with a lid
Places to watch the sunrise
Things a bird could use for a nest
Ways to carry a sandwich
Patterns on clothing
Things that need winding up
Tools for making a sign
Things you could find by a stream
Animals that build shelters
What a baker does before opening
Things a map can mark
Games for a chalk pavement
Things in an orchestra pit
Things you could balance on a fence post
Things that make a campsite cozy
Places to spot your reflection
Objects that have strings
What a squirrel might climb
Ways to decorate a kite
Things a tiny boat might sail past
Jobs that need a measuring tape
Signs a seed is growing
Ways to shade a window
Fruit you could dry into snacks
Things on a walking trail
Things that wear away slowly
Things an astronaut might photograph
What a potter needs to work
Animals with beautiful camouflage
Games you can play using paper
Things that come in a tin
Ways to cool a room
Objects with a spiral
What makes a good reading corner
Things carried on a ferry
Things you might borrow at a library
Things a beekeeper uses
Reasons to turn on a flashlight
Things you can weave
Objects made from recycled material
Things on a single bicycle
Food that changes color when cooked
What to put on a welcome sign
Subjects for a garden painting
Things that sound different underwater
Things that can hold sand
Reasons to use binoculars
Things that can light up a path
Objects inside a toolbox
Things you might hear through a window
Surfaces you can draw on with chalk
Things that fit inside a mitten
`)],
    "PG": cards("name-five", "pg", `
Excuses for a duck arriving late
Foods you wouldn't wear as a hat
Ways a secret handshake can go wrong
Things a barber hopes you won't ask for
Odd places for a shoe to squeak
Things a raccoon would steal from a buffet
Jobs better done without oven mitts
Titles for a soap opera about cats
Excuses for a terrible doodle
Things that don't belong on toast
Inconvenient places to get hiccups
Unconvincing spy disguises
Things that wobble when you run
What a dog might complain about in a review
Bad times for a surprise drum solo
Things a cake could be shaped like
Party snacks with embarrassing crumbs
Moves in a dance named after a sandwich
Things that would look odd with eyebrows
Ways an elephant might try to tiptoe
Terrible names for a roller coaster
What to put in a trophy for last place
Things worth racing a snail for
Ways to entertain a bored statue
Unexpected things to find in a cereal box
Foods that escape from your sandwich
Things you could juggle badly
Excuses for cheering at the wrong moment
Noises that could ruin a magic trick
Shops that should never sell live goats
Questions for a squirrel running for mayor
Things you might accidentally wear backwards
Uses for a giant foam finger
Gifts for a grumpy garden gnome
Things that would make a silly handshake
Songs you could hum while brushing your teeth
Objects that look suspicious under a blanket
Things a detective could learn from crumbs
Bad pet names for a cactus
Places where a rubber chicken could be useful
Things a penguin could do at a beach resort
What might fall out of a clown car
Things an invisible guest could knock over
Reasons to applaud a toaster
Foods shaped like tiny boats
Topics for a pillow's podcast
Objects that might squeak at the worst time
What to bring to a picnic on a trampoline
Ridiculous uses for a feather boa
Words you could shout at a fake wrestling match
Rules for a museum of lost socks
Reasons a robot would demand recess
Things easier to say than mime
Bad excuses for a missing cupcake
Ways a team mascot might celebrate
Odd shapes for ice cubes
Distractions in a staring contest
Imaginary menu items for a hamster café
Instruments a pirate band might play
Things that deserve a slow-motion replay
Signs a wizard forgot laundry day
Things that don't need instructions but could have them
Things to ask a talking vending machine
Ways a sneaky sandwich could escape
Things a frog would put in a suitcase
Things that would be difficult in a cape
Reasons one sneaker might envy the other
Good places to hide a giant cookie
Ways to make waiting in line funny
Silly lines for a cat's campaign speech
Reasons to knight a loaf of bread
Things you shouldn't balance on a skateboard
Places for a dramatic pretend faint
Unlikely stars of a cooking show
Things that might confuse a time traveler at recess
Treats for a hungry snow monster
Things that look fancy with a bow tie
Jobs where a kazoo might cause confusion
Things that are hard to do with fins
What a haunted fridge might whisper
Bad slogans for a slow delivery company
Things to pack for a three-minute trip
Ways to greet a visiting dinosaur
Overly formal titles for a pet
Things to name a tiny imaginary airport
Ridiculous ingredients for magic bubble bath
Reasons a balloon would turn down a job
Things to ask a retired superhero's shoes
Terrible places to drop a bouncy ball
Things a bored referee might whistle at
Ways to tell two identical rubber ducks apart
Things a sandwich reviewer might exaggerate
Games you could play with enormous feet
Words that sound like a cartoon tumble
Things a genie could shrink by accident
Prizes for the politest sneeze
Things a snail could deliver on time
Silly souvenirs from a pillow fort
Reasons a blanket might run for office
What a very fussy parrot would order
`),
    "PG-13": cards("name-five", "pg-13", `
Ways to survive a group-chat typo
Things people do to look busy near a crush
Reasons to regret sending a voice note
Things better left off a dating profile
Terrible times to run into a former crush
Ways to dodge a nosy question politely
Signs you rehearsed your introduction
What makes a school dance awkward
Things people pretend to know all about
Ways to rescue a conversation that died
Things to do when nobody gets your joke
Excuses for an accidental like
Bad opening lines for a rom-com
Things a fictional crush could collect
Signs a DM was meant for someone else
Things you might crop out of a photo
Petty reasons to mute a chat
Topics to avoid on the first bus ride together
Things friends debate before a first date
Things that can wreck a dramatic exit
Places an awkward silence feels extra long
Nicknames that sound better in your head
Things that would ruin a mystery date
What you check before sharing your screen
Clues a surprise invite isn't so secret
Things that go wrong in a photo booth
Reasons someone might leave a party early
Things people overshare in a group project
Signs an apology needs another draft
Overreactions to a one-word reply
Things that make a bio sound suspicious
Excuses for forgetting a new friend's name
What a fake couple might disagree on
Ways a crush could become obvious
Reasons a friend might steal the aux cable
Things an overly dramatic class president promises
Reasons to change your username overnight
Things to do after waving at the wrong person
First-date questions worse than the weather
Things that never look cool in slow motion
Things to avoid saying on speakerphone
Worst places for a yearbook quote to appear
Ways to turn a bad haircut into a look
Reasons a playlist name could give you away
Things difficult to say with a straight face
Reasons a friend would stage a wardrobe intervention
Things you want out of frame on a video call
Things you notice during a painfully slow dance
Bad places to confess a small lie
Clues a group photo needs a retake
Things the third wheel can do on a date
Romantic gestures that need better timing
Confusing meanings of a single emoji
Ways a dance invitation could get misheard
What makes a fictional rival weirdly likable
Reasons to retire an inside joke
Surprises inside an old message thread
Topics that will divide a fandom
Things an overconfident wingman would say
Reasons a study date turns into actual studying
Stuff you could blame on autocorrect
Signs a dramatic post was a subtweet
Ways to fix an outfit mix-up
Bad moments for your phone to read texts aloud
Things you would never ask a friend to rate
Ways to describe a crush without naming them
Reasons a friend deserves playlist veto power
Things that make an apology meme worse
Things someone might reveal with the wrong reaction
Ways to unwind after a social marathon
Things that turn a hangout into a rumor
Reasons to politely decline a prank
Ways to compliment someone without sounding rehearsed
Bad cover stories for an embarrassing screenshot
Places to hide from an awkward introduction
Polite alternatives to ghosting
Things that can ruin the perfect caption
Choices a fictional dating-show contestant regrets
Things that make eye contact unexpectedly weird
Friendship rituals an outsider wouldn't understand
Signs a supposed secret has already spread
Things a stage whisper fails to hide
Excuses for bailing on a matching costume
Reasons to take a social media break
Things a friend could save as your contact name
Signs that your outfit has become the conversation
Things to do when the entire table stops talking
Bad times for a surprise karaoke dedication
Petty debates that get way too intense
Situations where the phrase “just kidding” arrives too late
Reasons to erase your search suggestions
Signs of a crush in a silent film
Reasons to regret a matching profile picture
Things you can overthink for absolutely no reason
Clues a group costume plan has fallen apart
Ways to disagree without starting a comment war
Things you might shout to the wrong team
Memory triggers for an awkward introduction
What makes a friendly dare feel instantly outdated
Fictional rumors about the world's quietest rock band
`),
  },
  "categories": {
    "G": [...banks["categories"], ...cards("categories", "g", `
Birds you might hear before you see them
Parts of a tree
Foods that grow under the ground
Things in a bandstand
Ways to make a pattern
Names of dances
Places animals sleep
Things at a railway station
Objects that make shadows
Places to see a painting
Kinds of boats
Books a librarian might file together
Things made with yarn
Percussion instruments
Fruit with a pit
Outdoor games
Things that have numbers printed on them
Things an architect draws
Building materials
Hobbies you can do sitting down
Things in a tiny village
Animals that swim
Garden tools
Words for colors
Things with stripes
Landforms
Things at a farmers' market
Kinds of clouds or weather
Items that protect something fragile
Things on a chef's apron
Types of bridges
Things carried in a lunchbox
Ways people travel to school
Things a woodworker makes
Birds with long legs
Uses for a ribbon
Things with a hollow center
Patterns found in nature
Things that use a pulley
Sandwich fillings
Places to watch wildlife
Things shaped like a star
Things that hang in a kitchen
Objects that make a gentle sound
Things on a beach towel
Tools for measuring
Things with hinges
Fabrics used for winter clothing
Things that can have a handlebar
Things you can see through
Things stored in envelopes
Crafts using paper
Things raised on a flagpole
Kinds of soup
Things in a nature notebook
Objects on a sailboat
Sounds in a forest
Animals with whiskers
Ways to share a song
Things that twirl
`)],
    "PG": cards("categories", "pg", `
Cartoon chase obstacles
Imaginary school mascots
Food nicknames for pets
Noisy snack wrappers
Types of party hats
Minor breakfast disasters
Things that look like a beard
Unnecessary superhero accessories
Jobs for talking dogs
Fake cereal mascots
Ways a magician can stall
Trampoline games
Things with squeaky voices
Foods you could carve a face into
Souvenirs from an imaginary zoo
Costumes made from cardboard
Silly sports commentary phrases
Mysterious noises from upstairs
Ways to travel in a cartoon
Places a chicken could cross
Trick-shop merchandise
Objects that would make poor microphones
Sandwich names for a pirate café
Things a cartoon chef might catch in midair
Embarrassing ringtone sounds
Flavors of imaginary toothpaste
Excuses for a muddy pawprint
Things better with googly eyes
Objects you could wear as a crown
Words for an awkward wobble
Made-up names for dance steps
Misleading names for a tiny pet
Things a spooky house could sneeze out
Goofy podium poses
Things you might do backwards
Odd uses for an ice-cream scoop
Things a joke shop could put in its window
Games a school of fish would play
Titles for a mop wielding hero
Fake team merchandise
Things that might startle a scarecrow
Shapes a balloon artist could make
Embarrassing sports celebrations
Excuses offered by a talking parrot
Objects for a pretend rock band
Rainy-day fort accessories
Theatrical ways to bow
Bad ingredients for a beauty mask
Things you could race across a floor
Places to put a novelty sticker
Small things mistaken for treasure
Invented awards at a sleepover
Animals with expressive faces
Things a mischievous breeze could carry
Foods that need a bib
Ways to make a puppet talk
Things a wrestler might name a signature move after
Prizes at a backyard carnival
Objects a puppy could mistake for toys
Things people chant at games
Silly cake decorations
Objects that deserve applause for working
Outfits for a pet rock
Unlikely prizes in a school raffle
Things to find in a comedian's pocket
Roles in a rubber-duck spy squad
Things that look like cartoon eyebrows
Imaginary classes for clowns
Things a kid detective might dust for prints
Ways to celebrate scoring one point
Unusual places for a pillow
Rejected flavors of bubblegum
Things to put on a novelty license plate
Reasons a robot teacher might glitch
Silly ways to announce a snack break
Things a dinosaur might trip over
Pretend departments at a candy factory
Names for an unruly flock of geese
Costume bits that keep falling off
Things that look brave on a tiny dog
Objects that squeak when squeezed
Things that would fit in a ridiculous lunchbox
Shows a bored dragon might watch
Street names for a town run by cats
Things you might use to fan a burnt pancake
Made-up medals for being polite
Tiny problems for giant people
Expressions a potato might wear
Words that sound like birds sneezing
Things to store in a secret pillow pocket
Meals a messy goblin would serve
Tiny instruments for a mouse orchestra
Bad ideas for a team's walk-on music
Things you can pretend are binoculars
Corny names for a weather crew
Unexpected arrivals at a teddy-bear party
Ways to fold a very strange napkin
Excuses for a slow-motion victory dance
Things a pop star could sign besides paper
Names for a puddle-jumping championship
`),
    "PG-13": cards("categories", "pg-13", `
Terrible date destinations
Questions in a school Q&A people dodge
Things that ruin a group-chat surprise
Excuses for a double text
Rom-com side characters
Private playlist titles
Unhelpful flirting advice
Teen-movie rivalries
Kinds of awkward introductions
Things a secret admirer might draw
Conspicuous attempts to be subtle
School dance photo poses
Overthought emoji meanings
Reasons to change your bio
Things people borrow to impress a crush
Texts that need more context
Things a dramatic friend calls an emergency
Names for a breakup playlist
Fandom arguments
Second-date dealbreakers
Places people pretend they meant to trip
Things to leave out of a first DM
Words people use sarcastically
Awkward compliments in fictional love letters
Character flaws in a rom-com lead
Excuses for leaving a dance floor
What a meddling wingman carries
Petty reasons to switch seats
Trends people pretend to understand
Things that change after a bad group photo
Bad excuses for a late assignment
Subtle ways to ask who is going
Screen names you would outgrow
Reasons to put the chat on mute
Hilariously formal sign-offs in a text
Things people save for a private story
Proof a “casual” outfit was planned
Types of friendship bracelets
Reasons to leave someone on read in a comedy
Fictional student council scandals
Awkward places to meet your crush's family
Red carpet questions for a high school dance
Dramatic tropes in a hallway scene
Things friends forget they borrowed
Bad ways to spell out a prom invitation
Pointless debates between best friends
Stages of overthinking a DM
Who sits where on the school bus
Dramatic excuses for missing practice
Things someone might spoil in a comment
Silences that feel like a whole minute
Unspoken rules of sharing earbuds
Unflattering break-up metaphors
Things that sound worse on speakerphone
Wrong names to shout at a game
Gossip from an imaginary moon colony
Awkward on-camera interruptions
Confusing dress codes
Things to put in a fake apology video
Warnings before a joint playlist
Things people delete before a presentation
Misunderstandings in a texting montage
Funniest things a flirt could mispronounce
Fictional dance-floor emergencies
Clues that two characters secretly like each other
Questionable “trust me” statements
Petty obstacles in a teen drama
Risky topics for a first lunch together
Kinds of accidentally revealing notifications
Things people say when they forget a name
Flimsy cover stories for blushing
Clichés in song dedications
Breakup movie locations
Things you regret posting as a kid
Friendship advice from terrible movie characters
Bad opening questions on a double date
Excuses for an unexpected selfie
Things you might pretend are an aesthetic choice
Titles of imaginary dating advice podcasts
Characters with main-character energy
Things that make someone a bad lab partner
Things a friend could accidentally reveal in a toast
Social risks at a karaoke night
Types of apology snacks
Swerves in a “we need to talk” text
Overconfident claims in a yearbook
Things to review before tagging a friend
Ways to confess a fictional crush with no words
Mildly cursed surprise party themes
Things that accidentally match on a date
Excuses for knowing someone's playlist by heart
Ways to thank an unhelpful matchmaker
Things you don't want in a permanent quote
Unconvincing fake relationships in fiction
Things people practice saying in a mirror
Teammates in a fictional group chat detective agency
Things that turn an invitation ambiguous
Unusual reasons to hit send by accident
Songs a fictional villain dedicates to a crush
Signs a friendly competition has become personal
`),
  },
};

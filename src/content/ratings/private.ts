import type { Entry } from "@/lib/types";
import { banks } from "@/packs/private/content";
import type { PublicRating } from "@/lib/ratings";

function cards(slug: string, tier: string, text: string): Entry[] {
  return text.trim().split("\n").map((line, i) => ({
    id: slug + "-" + tier + "-" + (i + 1),
    text: line,
  }));
}

export const publicDecks: Record<string, Record<PublicRating, Entry[]>> = {
  "two-truths-and-a-lie": {
    "G": cards("two-truths-and-a-lie", "g", `
Things I have made from scratch
Places I have taken a nap
Weather I have been caught in
Animals I have met in person
Food I can recognize by smell
Games I learned from a relative
Things I used to collect
Something I grew from a seed
Books I remember reading aloud
Languages or alphabets I have tried to learn
The first thing I cooked alone
Train rides I remember
An instrument I have played
Something I found on a walk
Things I could teach in five minutes
Times I helped build something
A song I learned without trying
Skills I have practiced with my eyes closed
Things I can name by their sound
Objects I have kept since childhood
A museum visit that stayed with me
Times I cheered for someone else
Something I made out of a box
Words I learned from another language
Sports I have tried just once
Foods I didn't expect to enjoy
My favorite corners of a library
Things I have repaired
A place I would visit twice
A texture I really like
Friendly competitions I have entered
What I can draw from memory
Places I have watched the sunrise
Something I rescued from the recycling
A class project I still remember
Songs I associate with a season
Ways I like my sandwiches
Animals I can identify from a track
People who taught me a hobby
Things I can juggle or balance
Surprises in an old photograph
A small kindness I have received
Stories about my first bicycle
Things I have built using string
My attempts at gardening
What I bring on a hike
Places I like to read
Things I have mended with tape
A recipe I know without a book
Different ways I have traveled to school
A souvenir I brought back
Something I have named
Celebrations that involved homemade decorations
Birds I have spotted
What I used to think clouds were
Things I have learned by watching
Places I have listened to rain
A tree I remember climbing
Art supplies I have used
Foods I have grown fond of
A skill I was proud to master
Things I have photographed up close
Objects I would save in a time capsule
My earliest drawing subjects
A day spent near water
A nickname for a beloved object
Things I have counted for fun
My favorite parts of a parade
What I used to pack for lunch
My encounters with musical instruments
Things I have given as a handmade gift
Something a grandparent showed me
A book cover I remember
An outdoor sound I like
Trips I took by bus
Things I did while waiting for a train
Collections I have seen in person
My first memories of a playground
Tools I know how to use
A holiday tradition involving food
What I keep by the front door
Something I have folded out of paper
A time I gave directions
Memories involving an unusual hat
Favorite sights on the way home
Games I played without equipment
Things I have watched hatch or grow
My favorite subjects for photos
Little jobs I have done at a party
Words that remind me of home
Ways I have decorated a notebook
Moments I felt like an explorer
Foods I like to eat cold
Songs I can tap the rhythm to
My first attempts at sewing
Things I have learned to whistle
A place I have seen from above
An animal I helped care for
My easiest memory trick
A tiny everyday accomplishment
`),
    "PG": cards("two-truths-and-a-lie", "pg", `
Times my outfit chose chaos
An absurd reason I got the giggles
Food combinations I will defend
Things I practiced in a mirror
A nickname I gave a household appliance
My weirdest packing choices
Sound effects I can make
A minor disaster involving glue
What I once mistook for an insect
An overly competitive board game
Wrong song lyrics I believed
Questions I asked as a kid
An imaginary club I would have joined
My least impressive party tricks
What I hoped was in a mystery package
My weird little breakfast habits
An autograph I once wanted
A costume idea I almost wore
What I did when the lights went out
My most questionable doodles
Things I accidentally wore inside out
A snack I tried to invent
Announcements I have imitated
Silly fears about ordinary objects
Words I used to pronounce wrong
Games I attempted to invent
What I imagined lived under a bridge
My approach to a staring contest
Things I have raced across a table
Characters I did voices for
My luck at carnival games
Unnecessary things I took camping
My most dramatic sneeze moments
Strange stories I believed about pets
Foods I ate in a very specific order
Songs I can't resist drumming along to
A dramatic “injury” to a toy
Odd things I knew before I could read
My best terrible magic trick
Fake facts I once believed about space
Things I have given an overly fancy title
An odd souvenir I wanted to buy
What I thought adults did at work
A story about mismatched socks
My worst attempt to stay quiet
My childhood business ideas
Accidents involving washable paint
Things I have pretended were microphones
A game I took too seriously
Puzzling things in my junk drawer
What I wanted my superhero name to be
My most extravagant ice cream order
A strange rule in a game I invented
Pretend jobs I assigned my pet
Sports equipment I used incorrectly
My first cooking shortcuts
A time I laughed before reaching the punchline
Sides I take in silly food debates
My lost-and-found history
Goofy photos I agreed to pose for
Things that scared me in a cartoon
My attempts at fancy handwriting
A snack I have eaten with the wrong utensil
My complicated relationship with balloons
Best and worst hair accessory choices
Names I have given fictional bands
Things that have ruined my sandcastle
A time an animal ignored my instructions
My most enthusiastic bad drawing
Silly things I thought were expensive
An elaborate excuse for doing something simple
My idea of a perfect pillow fort
Sounds I've mistaken for a doorbell
My favorite made-up rules at home
Games I have lost spectacularly
What I have drawn on foggy windows
Things I have carried in a lunchbox
My fondest failed science project
Objects that remind me of cartoon faces
Things I would do for a really good cookie
A funny time I misread a label
My old opinions about vegetables
The oddest thing I have saved “just in case”
A household object I turned into a costume
A conversation I pretended to have with my pet
My weirdest drawing tools
What I would name a miniature golf hole
A noise I recognized from another room
My snack-related superstitions
Funny reactions to surprise flavors
A playground game I tried to avoid
My best pretend job interview as a kid
My victory celebration habits
Things I have built from cushions
A product I misunderstood as a child
Funny things I have overheard on a bus
Times I hoped nobody saw me trip
My bravest fashion experiments
A time I mistook a mannequin for a person
Board-game house rules I have bent
`),
    "PG-13": cards("two-truths-and-a-lie", "pg-13", `
My attempts to look cool in a photo
Unsent messages I nearly sent
A harmless rumor I accidentally started
Pop culture takes I kept to myself
My history with awkward compliments
Things I rehearsed before a first date
My most overthought emoji decisions
The social risk I took at lunch
My earliest online screen names
A fictional crush I will defend
Awkward things I have searched after a date
Songs I once dedicated to someone
My most questionable haircut era
Reasons I have left a group chat
What I wore to an important introduction
A crush that made me pick up a hobby
Things I pretended to have heard of
A time I tried to act unbothered
Something I found out through a text mix-up
My most dramatic hallway memory
My history with matching outfits
Things that gave away a surprise
My rules for sharing a playlist
A word I used wrong to impress someone
An invite I misunderstood
A social media trend I tried too late
What I thought made a date impressive
A nickname I hoped would catch on
My awkward school dance moments
Reasons I have asked a friend to proofread a text
What I notice first in a dating bio
My group project's unofficial roles
A time I accidentally ignored someone
Scenes I skipped out of secondhand embarrassment
My pettiest harmless rivalry
A celebrity poster I once wanted
My dumbest reason for checking my phone
A send-button mistake I can laugh about
The biggest lie my old profile photo told
What gives me away when I like somebody
My instincts about first impressions
Times a friendship began awkwardly
What I have done to avoid a spoiler
My attempts at a witty sign-off
A compliment I misunderstood
An outfit a friend talked me out of
My least successful flirty jokes
Fictional couples I disagreed with
Something I misheard in a silent room
The most pointless thing I have debated online
Things I overprepared for a casual hangout
A time a microphone was still on
Music I pretended not to like
My most unlikely friendship tradition
What makes me suspicious of a surprise party
Things I have edited out of a caption
My most accidental first impression
What I wore to blend in and didn't
A movie I claimed I understood
My history with sending reaction images
How I stall when I forget someone's name
An embarrassing thing I put in a bio
My attempts to write advice for a friend
Times autocorrect changed the mood
What a close friend could identify me by
A fan theory I took personally
Something I did only because everyone else did
My luck when someone asks me to take their picture
The worst time I had a song stuck in my head
My favorite excuse to escape an awkward pause
A time I dressed for the wrong event
My first attempt to host a hangout
Things I was irrationally secretive about
Times I waved to someone waving past me
My history with plan cancellation texts
An attempt to sound mysterious
What makes me change seats at a movie
Things I regret promising in a group project
A lesson from an imaginary relationship
My reaction to surprise karaoke
What I think is an underrated green flag
A surprisingly intense friendship argument
Things I saved as someone's contact name
My attempts to act casual after winning
What I used to call my signature look
Times I accidentally used speakerphone
A group photo I would like retaken
Something I wish I had said smoothly
A public announcement I misinterpreted
Petty things I remember from an old fandom
My theory about how a friend met their crush
Ways I hide social exhaustion
A crush-induced vocabulary change
Things I did to buy thinking time in class
An accessory I believed made me mysterious
A time I missed the joke in a text
What I thought counted as sophisticated music
A surprise invitation I thought was a prank
A compliment I still quote privately
The overcomplicated route I took to avoid saying hello
`),
  },
  "word-imposter": {
    "G": [...banks["word-imposter"], ...cards("word-imposter", "g", `
Birdbath
Globe
Snowplow
Velcro
See-saw
Snowshoe
Pinecone
Quilt
Firefly
Thermos
Jukebox
Otter
Birdseed
Sundial
Trowel
Sunflower
Doormat
Rowboat
Windmill
Chessboard
Pogo stick
Tuba
Water wheel
Jellyfish
Stopwatch
Pancake
Turnstile
Bubble wrap
Ladle
Feather duster
Stethoscope
Lunchbox
Puppet theater
Alpaca
Domino
Fern
Pottery wheel
Bunk bed
Treble clef
Boardwalk
Fire engine
Banjo
Snowflake
Wishing well
Acorn
Tree ring
Sled
Pinwheel
Thimble
Keyhole
Xylophone
Cuckoo clock
Soap bubble
Sprinkler
Butterfly net
Wildflower
Sugar cube
Loom
Magnet
Tadpole
Lacrosse stick
Ice skate
Bumblebee
Honeycomb
Pomegranate
Gargoyle
Spinning top
Porcupine
Potholder
Sailboat
Flagpole
Ruler
Tortoise
Watering can
Oven mitt
Gazebo
Stained glass
Apricot
Toy chest
Balloon animal
`)],
    "PG": cards("word-imposter", "pg", `
Whoopee cushion
Karaoke booth
Rubber chicken
Slipstream
Prank call
Food fight
Sneaker squeak
Photobomb
Bedhead
Sour candy
Mismatched socks
Escape room
Claw machine
Mascot suit
Pie chart
Crowd wave
Rubber duck race
Googly eyes
Jelly bean
Tug-of-war
Bathtub regatta
Honking horn
Air guitar
Disguise kit
Inflatable crown
Confetti cannon
Pop quiz
Mystery prize
Dance battle
Squeaky toy
Foam finger
Dust bunny
Mime act
Tongue twister
Stunt double
Cartoon villain
Trick candle
Victory lap
Banana peel
Lemonade stand
Noodle duel
Voice crack
Laser tag
Spelling bee
Secret handshake
Ball pit
Tilt-a-whirl
Booby prize
Bouncy castle
Ketchup packet
Awkward silence
Slow clap
Sock puppet
Fake mustache
Oversized glasses
Costume contest
Hair gel
Whistleblower
Team chant
Foam sword
Gummy worm
Detention
Fountain splash
Outtake reel
Movie marathon
Hippo yawn
Drumroll
Second breakfast
Buzzer beater
Penguin waddle
Lost sock
Mock trial
Giant pretzel
Wobbly wheel
Screeching brakes
Sneezing fit
Staring contest
Boom microphone
Obstacle course
Finger trap
Tinfoil hat
Crowded elevator
Finger painting
Pirate flag
Knock-knock joke
Trick shot
Wind tunnel
Ate-my-homework note
Magic trick
Alien ambassador
Double scoop
Backwards cap
Whipped cream
Mud puddle
Fortune cookie
Imaginary friend
Inflatable flamingo
Parade float
Sneaky raccoon
Mini golf
`),
    "PG-13": cards("word-imposter", "pg-13", `
Crush
Unread message
First date
Soft launch
Left on read
Breakup playlist
Third wheel
Yearbook quote
Awkward reunion
Fake number
Bad haircut
Cringey caption
Screen time
Deleted post
Group-chat leak
Mutual friend
Promposal
Mic drop
Fan account
Blind date
Text bubble
Relationship status
Friend zone
Secret admirer
Unfollow
Prom photo
Dance-floor exit
Vague post
Inside joke
Slow fade
Late reply
Oversharing
Petty nickname
Group project
Flirting lesson
Ex-best friend
Confession booth
Love triangle
Backseat DJ
Secondhand embarrassment
Rumor mill
Couple costume
Cafeteria betrayal
Secret screenshot
Friendiversary
Apology text
Date cancellation
Unwanted spoiler
Accidental like
Rain check
Meet-cute
Shared playlist
Photo dump
Questionable tattoo
Thrift-store outfit
Viral challenge
Public serenade
Social battery
Main character
Cliffhanger ending
Shoe squeak in class
Read receipt
Seating chart
Unsent letter
Forgotten name
Plus-one
First impression
Close friends list
Mixed signals
Misheard compliment
Unflattering angle
Petty revenge
Secret nickname
Practice breakup
Backhanded compliment
Emoji avalanche
Group chat exile
Fandom feud
Locker note
Awkward hug
Rom-com marathon
Bad wingman
Beef with a mascot
High school rivalry
Secret identity
Wrong chat
Dramatic entrance
Dating advice
Matching bracelets
Stage fright
Dance rejection
Walk of shame after karaoke
Flirtatious wink
Canceled plans
Cryptic bio
Unrequited crush
Love language
Terrible excuse
Petty unfollow
Public apology
`),
  },
  "secret-missions": {
    "G": [...banks["secret-missions"], ...cards("secret-missions", "g", `
Ask what a compass does near a magnet.
Describe the room using three colors.
Get someone to finish the name of a nursery rhyme.
Thank a piece of furniture for its service.
Slip a tree species into a compliment.
Suggest an instrument for the party theme song.
Invite someone to draw a circle in the air.
Refer to the ceiling as the sky indoors.
Ask for a favorite way to eat an apple.
Name a shape you can see without pointing.
Give the next round an imaginary book title.
Persuade the table to choose a word of the day.
Start a sentence with “My field notes suggest”.
Get somebody to describe a sound without making it.
Work a constellation name into conversation.
Wish a player good luck like a train conductor.
Describe a snack using only its texture.
Call a quiet pause an intermission.
Ask how a chair factory might test chairs.
Make an ordinary answer sound like a discovery.
Offer an imaginary ribbon for teamwork.
Choose a flower that matches the mood and explain.
Get a volunteer to name something smaller than a seed.
Compare a turn to a boat ride.
Ask what season would make the best team captain.
Work an echo into an answer by repeating one word.
Find a reason to use a compass direction.
Mention two instruments while praising one idea.
Ask for the best picnic spot on an imaginary island.
Narrate one gentle movement as a nature documentary.
Ask which cloud looks most like a pet.
In one sentence, use a word with three syllables twice.
Call a surprising answer a plot twist.
Suggest a library shelf for this game.
Give a pretend news bulletin about a good turn.
Invite someone to pick a color for an invisible door.
Describe a team as a garden growing together.
Find a reason to say “on the bright side”.
Ask which plant could be the group's mascot.
Summarize the round using exactly three words.
Give the table a friendly nautical greeting.
Compare someone's idea to a musical note.
Ask what the group would paint on a kite.
Use “meanwhile” to change the subject smoothly.
Request a name for an imaginary telescope.
Describe the next speaker as a guest on a radio show.
Work the word “seashell” into a prediction.
Ask what a robin might think of today's weather.
Suggest a tiny museum for an everyday object.
Find something in the room that reminds you of a book.
Offer a fictional park name for where the group is sitting.
Give a compliment about an idea using a food metaphor.
Mention a trail without discussing travel.
Ask for one fact about a favorite animal.
Use the phrase “a stroke of luck” naturally.
Say something that makes a good title for a watercolor.
Get someone to name a color between blue and green.
Make a pretend announcement for a garden club.
Ask for a sign that spring has arrived.
Refer to the next round as chapter two.
Casually count two different circles in the room.
Work a sea creature into an encouraging sentence.
Ask which object here should get its own postage stamp.
Offer a peaceful ending for a tiny story.
Use a size comparison involving a pea.
Ask somebody to teach a one-word greeting.
Speak one sentence that starts and ends with “today”.
Name a sound that would pair nicely with a memory.
Propose a friendly motto for a neighborhood team.
Ask which thing outside deserves a closer look.
Describe a new color using a familiar food.
Offer to be the imaginary tour guide for five seconds.
Mention an unlikely place to plant flowers.
Find a reason to announce the next stop.
Invite a handmade trophy idea.
Make a guess using the phrase “if I had to draw it”.
`)],
    "PG": cards("secret-missions", "pg", `
Call a snack by an unnecessarily fancy name.
Suggest a flag for an independent couch kingdom.
Ask how a sock would introduce itself.
Deliver one opinion like an overexcited sports announcer.
Use “emergency banana” in an ordinary sentence.
Offer a trophy category for spectacular timing.
Get someone to suggest a theme song for a spoon.
Propose a fictional ban on squeaky chairs.
Ask what a hamster would bring to show-and-tell.
Congratulate someone on a completely imaginary promotion.
Discuss a rubber duck as though it were an athlete.
Pose a serious question about sandwich engineering.
Give an object a three-word campaign slogan.
Casually mention that “the penguin had a point”.
Ask for a name for your invisible assistant.
Explain one advantage of having an extra elbow.
Make a mock apology to gravity.
Describe a turn like the trailer for a low-budget movie.
Suggest that a sofa deserves voting rights.
Invite a name for a talent show for kitchen utensils.
Mention that your imaginary agent prefers mornings.
End a prediction with “unless the geese intervene”.
Slip a terrible vegetable pun into the conversation.
Pretend to check an invisible clipboard once.
Find a moment to review the floor as a dance partner.
Ask whether cake counts as architecture.
Declare a tiny victory for the snack department.
Nominate a household appliance for student council.
Describe socks as foot pajamas.
Ask which fruit is the best at keeping a secret.
Suggest a dress code for a meeting of frogs.
Talk about your elbow like it has a busy schedule.
Choose a job title for a very small dragon.
Make a mock commercial for silence.
Get someone to name a mascot with terrible balance.
Call a common action an advanced technique.
Explain what your invisible cape is made of.
Offer an apology on behalf of all spoons.
Describe a chair as your “support team”.
Mention a lunch item like it's a legendary artifact.
Suggest a “golden noodle” award for creativity.
Introduce an imaginary rival named Captain Crumbs.
Name an impractical feature for a pair of sneakers.
Review the last sound you heard like a film critic.
Ask what a mushroom would wear to a formal picnic.
Find a reason to say “technically, that's wizardry”.
Complain on behalf of an unappreciated pencil.
Describe the party as a rehearsal for a penguin parade.
Suggest a new unit for measuring awkward pauses.
Pitch a playground rule for invisible tag.
Give a one-line status report from inside a toaster.
Ask if a jelly bean is big enough for a throne.
Work the phrase “professional potato” into a story.
Thank an imaginary sound-effects team.
Ask which household object deserves a bodyguard.
Give your next answer an imaginary warranty.
Speak briefly as the captain of a very small bathtub.
Propose a national holiday for good shoelaces.
Ask how a raccoon might sign a thank-you card.
Use “according to the noodle committee” once.
Suggest a silly backup career for a magician's rabbit.
Turn one agreement into a mock royal decree.
Compare your concentration to a wobbly tower.
Ask a question about the natural habitat of lost socks.
End a sentence with a whispered “for science”.
Give the group a fictional score for enthusiasm.
Apply a cooking term to a completely unrelated idea.
Suggest a band name involving a piece of furniture.
Call a normal pause a dramatic cliffhanger.
Praise someone as the champion of an invisible league.
Propose a snack as a mascot's official rival.
Get a volunteer to name a mildly inconvenient superpower.
Ask what a pirate would call a boring spreadsheet.
Introduce one idea as a “world premiere”.
Give an imaginary acceptance speech lasting one breath.
Refer to your thought process as an old elevator.
Describe a silly outfit for an imaginary principal.
Ask what a rubber chicken would put on its résumé.
Award yourself a pretend penalty for excessive pondering.
Mention how difficult a game would be wearing flippers.
Compare an answer to a pancake landing perfectly.
Ask a question in the style of a very polite alien.
Use an ordinary word like the name of a secret operation.
Propose a mascot for the underside of the table.
Give a clock a compliment for punctuality.
Think of a funny name for a new shade of beige.
Worry out loud about an imaginary shortage of confetti.
Describe a sentence as “handcrafted”.
Ask someone to choose the shape of a trophy for sitting still.
Find a reason to state that soup has boundaries.
Describe taking a seat as a successful landing.
Slip “the committee of ducks” into a prediction.
Petition for better working conditions for cushions.
Pitch a one-sentence plot about a haunted lunchbox.
Offer a very formal toast to good punctuation.
Ask which ingredient would win a pillow fight.
Describe a turn as mildly historic.
Discuss an invisible mustache as if it were expensive.
Find a natural moment for “my imaginary lawyer agrees”.
Declare a pretend museum open for visitors.
`),
    "PG-13": cards("secret-missions", "pg-13", `
Ask for a fictional rom-com red flag.
Work “left on read” into a complaint about a household object.
Invent a breakup line between two emojis.
Mention a fictional crush without saying their name.
Ask for a playlist title for a date that never happened.
Call an ordinary coincidence “mixed signals”.
Give a fake relationship status to an inanimate object.
Pitch a school dance theme that would be immediately vetoed.
Discuss your snack choice like a soft launch.
Describe a fictional friendship breakup in four words.
Ask what a bad dating bio for the moon would say.
Work “third wheel” into a completely non-romantic sentence.
Request a terrible opening line for an imaginary wizard.
Debate whether a fictional villain would double-text.
Say “we should keep this off the group chat” about something dull.
Write an imaginary yearbook quote aloud.
Turn a compliment into a deliberately awful pun.
Refer to a tiny mistake as your villain origin story.
Describe a playlist as “emotionally complicated”.
Ask what a talking mirror would leave on read.
Bring up the politics of borrowing someone's hoodie.
Suggest a fake crush for a fictional detective.
Apologize dramatically for a harmless opinion.
Pitch a rom-com set on a moving walkway.
Ask how to break up politely with a notification sound.
Work “the vibe was alphabetical” into a sentence.
Make up gossip about two weather patterns.
Give a fictional date your rating as a restaurant reviewer.
Mention a friendship rule for sharing the aux cable.
Ask for the least romantic phrase in a textbook.
Briefly narrate your own awkward entrance.
Ask whether an emoji can be dressed too formally.
Suggest that a houseplant is playing hard to get.
Call a mutual agreement a “soft launch”.
Offer one dating tip for a shy robot.
Read a household object like a cryptic text.
Announce a fictional celebrity couple made of two desserts.
Ask what qualifies as flirting at a chess tournament.
Describe an awkward pause as a very short podcast.
Credit an opinion to your imaginary ex-bandmate.
Mention a red flag for a date with a time traveler.
Propose a code name for a spectacularly boring secret.
Ask which punctuation mark makes a text sound flirty.
Give advice to a fictional character who liked a three-year-old photo.
Present a snack recommendation as a confession.
Start a sentence with “this stays between us and the furniture”.
Suggest a fake reason to leave a cartoon prom early.
Review a fictional crush's terrible disguise.
Ask how to unsubscribe from an imaginary rumor.
Declare a five-second truce in a fictional fandom feud.
Describe a slow reply using a geological timescale.
Pitch a first date involving a lost and found.
Work the phrase “that was my mysterious era” into conversation.
Offer a formal apology to a playlist you abandoned.
Name the group chat for two awkward detectives.
Ask an honest question about the etiquette of replying “k”.
Give a pep talk to a fictional bad wingman.
Suggest that a jacket has better social skills than you.
Describe an overthought text using a sports metaphor.
Mention a friendship treaty about spoiling shows.
Ask what kind of date a traffic cone would plan.
Pitch a fictional advice column for secret admirers.
Give an imaginary school rumor a boring official correction.
Call a normal statement “bold for a first message”.
Describe a wink as a one-eyed business meeting.
Invite a terrible promposal idea involving only stationery.
Refer to old shoes as your exes.
Make a one-line trailer for an awkward double date.
Ask how to distinguish a compliment from a weather report.
Suggest a romantic pairing between two fonts.
Casually declare yourself “emotionally unavailable to spoilers”.
Give a friendly imaginary breakup speech to homework.
Ask what a crush might misunderstand about a thumbs-up emoji.
Call a completely ordinary chair arrangement a love triangle.
Offer one ground rule for a fictional surprise date.
Propose a breakup song about a vending machine.
Compare a social battery to an unreliable appliance.
Explain how a detective could identify a bad first DM.
Refer to an unpopular opinion as “my soft launch into controversy”.
Ask for a harmless way to leave a dramatic group chat.
Describe a phone on silent as “keeping things casual”.
Give a fictional haunted house a dating app opener.
Find a reason to say “that's what the group chat predicted”.
Declare a dramatic reconciliation with an everyday object.
Ask what an embarrassing crush on a fictional villain looks like.
Pretend a small decision needs a relationship timeline.
Pitch a sitcom about friends who never hit send.
Compare a late reply to a missing expedition.
Offer a nickname for an imaginary social media detective.
Refer to a harmless disagreement as a season finale.
Ask someone to invent the opposite of ghosting.
Discuss an imaginary mascot's breakup like celebrity news.
Turn your next opinion into a deliberately vague status update.
Mention a fictional betrayal involving borrowed headphones.
Give a romantic movie title to a minor coincidence.
Ask what a very shy DJ would put on their bio.
Name a warning label for a spoiler-prone friend.
Describe a poor Wi-Fi connection as struggling with commitment.
Offer a terrible slogan for a made-up flirting class.
Say “I'm working on myself” about a completely trivial skill.
`),
  },
  "who-wrote-it": {
    "G": [...banks["who-wrote-it"], ...cards("who-wrote-it", "g", `
Give a name to a café run by wrens.
Choose a tiny invention for a very large library.
What would you send as a postcard from under the sea?
Describe a snow day in three words.
Give an award to an overlooked garden tool.
Choose the first exhibit in a museum of kindness.
What would you call a bedtime story about a compass?
Invent a flavor of soup for a rainy afternoon.
What question would you ask a lighthouse keeper?
Choose a motto for a neighborhood garden.
What should be printed inside every new lunchbox?
Give a nickname to a planet made of pebbles.
Write a message to a tree planted today.
Which animal should run an information desk?
Name the last stop on a train through the clouds.
Give a star its own welcome sign.
What would you paint on a giant kite?
Choose a scent for a candle named Saturday.
Write a line that belongs on a tiny bridge.
What should a bird put in a thank-you note?
Name a bakery that opens at sunrise.
Write a job advertisement for a patient dragon.
What would you call a blue flower nobody has seen?
Suggest a sport for people in woolly mittens.
Name a simple thing you'd like to see magnified.
What would you write on a postcard to the moon?
Give a road its own theme song title.
Invent a tool that helps gardeners listen.
What could a creek call its autobiography?
Write a tiny clue for finding a treehouse.
What would a turtle name its holiday cabin?
Pick an object for a school time capsule.
Give a banner to an underappreciated season.
What should be on a stamp celebrating breakfast?
Choose a job for a lighthouse on its night off.
Invent a trail name inspired by your best memory.
What promise would a friendly robot make?
Give a class title for learning an everyday kindness.
Choose a new name for the sound of rain.
What would a welcome mat say on a postcard?
Name the orchestra section for kitchen tools.
Write a one-line description of a perfect park bench.
Invent a celebration for the first ripe strawberry.
What might the first page of a pebble's journal say?
Give a balloon artist a business name.
Name a friendly creature living behind the bookcase.
What do clouds talk about before sunrise?
Choose a new color for school buses and say why.
What does a map dream of finding?
Write a job title for someone who names hiking trails.
Give a quiet superhero a useful ability.
Invent a train ticket destination that sounds peaceful.
What should a sign at a bee hotel say?
Choose a small gift for someone from the year 3000.
Describe a library through one sound.
Give a nickname to an extremely reliable umbrella.
What should a river write on its birthday cake?
Name a new event for the backyard Olympics.
What does a kitten think a keyboard is for?
Write a slogan for a club of patient hikers.
Describe a seat on the world's gentlest roller coaster.
What would you hide in a miniature museum?
Give a friendly instruction to a newborn robot.
Invent a label for a jar of sea breeze.
What ought to count as a tiny everyday victory?
Give a wooden spoon a grand title.
Which wild animal would make a good train conductor?
Write a note from one mitten to the other.
Name a hand-drawn map of your ideal day.
What would an Olympic snail put on its flag?
Write a thank-you message for a volunteer cloud.
Name a drink a hummingbird would recommend.
Choose a good first word for a friendly alien.
What question would you put on a trail sign?
Give a name to the space beneath a porch swing.
Invent a souvenir from a trip inside a painting.
What would you teach a penguin about summer?
Write the sign on a library shelf for lost daydreams.
Choose one sound that belongs in a time capsule.
Name a team made up of gardeners and bakers.
`)],
    "PG": cards("who-wrote-it", "pg", `
Give a hamster's secret rap album its title.
Write the apology note from a spilled smoothie.
Invent the last line of a soap opera about bread.
Write a job reference for a squeaky chair.
What's a terrible new flavor for a school lunch staple?
Give a troublesome shopping cart a wrestling name.
Write an excuse from a duck who forgot the gig.
Propose a tiny law for people wearing enormous hats.
Name a mustache wax invented by magicians.
Write a complaint from a bored pinata.
What would a pigeon put in a gift bag?
Name a deodorant designed for nervous robots.
Give a popcorn kernel a dramatic final line.
Write a motivational quote a pancake might believe.
Name the backup team for the world's worst mascot.
What belongs on a sign in a museum of lint?
Write a review of a roller coaster that only goes sideways.
Invent a spooky story involving a single noodle.
Give an overqualified rubber chicken a job title.
Describe a terrible hiding place like a property listing.
What is the most suspicious thing for a puppet to say?
Write the tiny print on a magic biscuit box.
Invent a new unit for how awkward a pause feels.
Name a restaurant serving only crunchy sounds.
What slogan should a blanket fort put on its flag?
Write an announcement from a train for stray socks.
Invent the theme tune title for a snail delivery service.
What should a sign on a giant trampoline forbid?
Name a fake class that sounds oddly useful.
Write an excuse for cheering during the wrong speech.
Give a detective who only solves lunch mysteries a catchphrase.
What did a raccoon leave in a hotel review?
Pitch the first episode of a show about sneezing pirates.
Name a late-night talk show for pigeons.
Write a slogan for a trophy nobody actually wants.
What should a pair of wobbly stilts be called?
Give a town run by toddlers a parking regulation.
What does an extremely polite doorbell say?
Invent an award for an outstanding bad pun.
What would be the worst feature on a fancy spoon?
Give a stale crouton a superhero origin.
Write the training motto of the national pillow team.
Invent a low-budget sequel to a movie about cheese.
What would a squirrel put in the “skills” section of a résumé?
Name a punk band of retired crossing guards.
Write a tiny threat from a bossy sock puppet.
What would be the strangest subject on a clown's report card?
Invent a gift-shop item for a museum of puddles.
Write a brag for a very slow shopping trolley.
Name a competition you could win without standing up.
What apology should come with a squeaking shoe?
Give a complaining umbrella a customer service number in words.
Write a one-star review from the pea in a princess's bed.
What would a tumbleweed request backstage?
Name a breakfast cereal marketed to tiny pirates.
Invent the worst thing for an elevator DJ to announce.
Give a cupcake an emergency escape plan.
Describe a playground slide in the voice of a dramatic poet.
What nickname would a goose pick for itself?
Name an impossible trick for a toy poodle.
Write a victory chant for people who found the remote.
Give a piece of broccoli a stage name.
What rumor would a dramatic teapot start?
Name a highly exclusive club for mismatched mittens.
Invent a warning for a bag of aggressively crunchy chips.
Describe an incredible talent a rubber band could have.
What would a clumsy ghost write in a complaint letter?
Give a lunch tray a confident pickup line for a spatula.
What's the first rule of secret sandwich club?
Write a promise for a mayor who is a golden retriever.
What does a wobbly cake say to steady its nerves?
Name the playlist for a movie chase on tricycles.
Write a rejection letter from a very fancy hamster hotel.
What's a silly way to prove you aren't three ducks in a coat?
Give a fake doctor a diagnosis for a grumpy toaster.
Write a note from a detective's unhelpful assistant.
Name a dance move involving imaginary spaghetti.
Describe a bad weather forecast for a paper hat.
What would a robot assume the word “homework” means?
Invent a luxury feature for a tiny dog bed.
Write a resignation note from a birthday candle.
Name a failed invention for silently eating crackers.
What apology would a trampoline offer an astronaut?
Give the boogeyman an unexpectedly boring hobby.
What should a marching band's snack captain shout?
Name a nail polish color inspired by cafeteria food.
Write a life lesson from a potato with stage fright.
Pitch a toy nobody would knowingly step on.
What would an alien think an oven mitt is for?
Invent a prize for surviving a very short queue.
Name a fake newspaper for news about pigeons.
Write a dramatic line for losing a game of mini golf.
What product would a monster advertise between naps?
Give a goldfish a terrible magic trick to perform.
Write a bumper sticker for a very sleepy skateboard.
What should the title of a goose's apology video be?
Describe the breakfast of a cartoon supervillain.
Give a jar of pickles an oddly tender love song title.
Invent an unnecessary app for checking whether it's Tuesday.
What would the narrator call a three-second food fight?
`),
    "PG-13": cards("who-wrote-it", "pg-13", `
Write the most overthought “hey” a fictional crush never sent.
Give an awkward double date a movie rating in words.
What could make a friendship bracelet feel like a legal document?
Name an album made entirely from unsent DMs.
Write an excuse for liking a two-year-old photo.
Invent gossip about two rival vending machines.
What's the least smooth way to ask for the aux cord?
Write a rom-com's least promising opening line.
Give a ghosted group chat a tiny epitaph.
Invent the name of a perfume called “trying too hard” without those words.
Write a fictional yearbook quote that ages badly.
Name a group chat that should never be accidentally projected.
What would an introvert's official party exit line be?
Invent a red flag for somebody who dates wizards.
Write an apology for spoiling a completely made-up show.
What would a secret admirer text to the wrong mailbox?
Give an awkward school dance an episode title.
Describe a first crush using a weather forecast.
Write a terrible tagline for a friend-finding app.
Invent a formal title for the friend who decodes vague texts.
Name a tiny but fatal flaw in a fictional perfect date.
Write the rival mascot's cryptic social post.
What's a compliment that sounds suspiciously like homework?
Give the world's worst wingman a business motto.
Write a “relationship hard launch” for two pencils.
Invent a bad idea for a public prom invitation.
What would your imaginary social battery say at 2 percent?
Write a dramatic toast to a hoodie that was never returned.
Name a movie about an accidental read receipt.
Describe being left on read in the style of a wildlife report.
What's a discreet code phrase for “please end this double date”?
Write the one-line bio of a villain trying to seem approachable.
Invent a caption for a photo taken one second too late.
What would a meme historian call this generation's dating rituals?
Write a politely chaotic rule for a group project.
Give a school of shy vampires a dance theme.
What line belongs on a warning label for spoilers?
Name the group chat for people who hit reply all by mistake.
Write a two-word review of a fictional awkward serenade.
Pitch an imaginary TV show where nobody dares send the message.
Describe a bad first impression using only food imagery.
Write a panicked message from a phone set to speaker.
Name a drink that represents mixed signals.
Invent a voicemail greeting for a mysterious secret admirer.
What would a crush's hoodie write in its travel diary?
Give a singer an awful song dedication opener.
Write a red carpet question for the last person at the dance.
Invent a dumb lie a rom-com hero tells to seem cooler.
What's the last thing someone should say during a slow dance?
Name a playlist for people who've rehearsed their order twice.
Write a fake “we need to talk” text from an inanimate object.
Describe a teen drama twist involving a lunchbox.
Invent a new emoji for “I regret saying that”.
What's a ridiculous dress code for a first hangout?
Give an awkward karaoke duet its official headline.
Write the opening of an apology for a fictional fandom betrayal.
Invent a campus rumor about a surprisingly popular lamp.
What would the world's pettiest book club argue about?
Name a support group for people who waved at strangers by mistake.
Write an overconfident introduction for someone with zero flirting skills.
Give a social media account run by a sulky cloud a bio.
Write a fictional villain's first-date conversation topic.
What's a hilariously bad excuse for skipping prom?
Invent an emergency plan for an accidental like.
Name the documentary about a friend's 47 draft captions.
What would the official sign at the “friend zone” say?
Give a celebrity breakup between two fonts a headline.
Write a compliment a nervous robot would calculate.
Pitch a teen movie about a screenshot sent one chat too far.
What would your fictional autobiography about overthinking be called?
Write a low-stakes confession fit for a soap opera.
What's a petty rule in a fake friendship contract?
Give a fake dating show host a dramatic catchphrase.
Write an awkward acceptance speech for Best Third Wheel.
Invent a terrible romantic gesture involving stationery.
Name a school dance after someone's unread notifications.
What would a crush's very opinionated cat put in a reference letter?
Write the opening line of a terrible “sorry I ghosted” poem.
Pitch a group project where the crush is the least of the problems.
What code name would you give an aggressively ordinary secret?
Write a sign for a bench reserved for socially awkward people.
Name a scent inspired by meeting someone's entire friend group.
Describe a disastrous first DM as a sporting event.
What's one thing a fictional date shouldn't put on a feedback form?
Give a secret friendship handshake a cringey title.
Write a fictional celebrity's apology for an incredibly minor offense.
Invent an emoji sequence that screams “I panicked”, in words.
What should the world's worst advice column be called?
Write a fake influencer apology to the moon.
Name a disaster movie about the school group chat.
Invent a password hint that reveals a fictional crush.
What text could turn a study group into a teen drama?
Name a song a shy villain would dedicate at karaoke.
Write a pickup line so corny it belongs in a greenhouse.
Give a failed attempt at a wink a medical-sounding diagnosis.
Write a totally fictional rumor about a time traveler at prom.
What's a tiny green flag nobody remembers to put in their bio?
Name an imaginary trapdoor for getting out of awkward conversations.
Write the dress code for a dance hosted by a nervous emoji.
Invent an extremely serious award for landing a good comeback two days late.
`),
  },
};

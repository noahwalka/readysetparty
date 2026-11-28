import { banks } from "@/packs/quiz/content";
import { targetCards } from "./target-cards";
export const publicDecks = {
  "20-questions": {
    G: [
      ...banks["20-questions"],
      ...targetCards(
        "G",
        `
A magnifying glass|A honeycomb|A telescope|A wishing well|An acorn
A spiral staircase|A metronome|A duck pond|A bamboo steamer|A paper airplane
A windmill|A seesaw|A pulley|A seashell|A piano pedal
A chess knight|A seed packet|A constellation|A coat button|A waterfall
A tape measure|A jigsaw puzzle|A sea otter|A kettle|A spoon rest
An hourglass|An atlas|A kingfisher|A marshmallow|A subway map
A castle moat|A crab claw|A percussion triangle|A fountain pen|A trail marker
A drawbridge|A kite tail|A horseshoe magnet|A dandelion clock|A museum ticket
A ladybug|A pottery wheel|A rainbow|A bird feeder|A knitting needle
A water lily|A turntable|A geode|A flower press|A picnic basket
A pineapple|An ink stamp|A festival lantern|A canoe paddle|A planetarium
A starfish|A bus shelter|An accordion|A chocolate fountain|A glass marble
A beaver dam|A compass rose|A humming top|A train whistle|A tortoise shell
An oven mitt|A bookend|A sunflower seed|An eclipse|A beach umbrella
A finger puppet|A snail trail|A kitchen colander|A cuckoo clock|A velvet curtain
A kaleidoscope`,
      ),
    ],
    PG: targetCards(
      "PG",
      `
A squeaky shoe|A photobomb|A mismatched pair of socks|An inflatable crown|A backwards baseball cap
A pocket full of crumbs|A half-remembered punchline|A wobbly café table|An inside-out sweater|A karaoke microphone
A rubber chicken|A fridge magnet collection|A stubborn pickle jar|A self-checkout machine|A sneeze that never comes
A mystery stain|A sock lost in the dryer|A school picture retake|A pancake shaped like a face|A kazoo solo
A party blower|A pet in a bow tie|A too-small umbrella|An awkward wave|A novelty mug
A costume contest|A whoopee cushion|A lopsided birthday cake|A runaway shopping cart|A bad haircut
A photo booth strip|A puppet show|A game of musical chairs|A surprise quiz|A forgotten locker combination
A gigantic stuffed animal|A gift receipt|A cereal box prize|A missed high five|A tongue twister
A wrinkled party hat|A wrong-number phone call|A duck-face selfie|A hiccup|A tangled yo-yo
A guessing jar of jelly beans|A forgotten password hint|A squeaky dog toy|A half-baked cookie|A surprise confetti cannon
A spelling bee|A toy dinosaur in a cereal bowl|A pie-eating contest|A floppy sun hat|A chore chart
A message sent to the wrong group|An autocorrect mistake|A practical joke kit|A foam finger|A group costume
A hall pass|An improvised award speech|A novelty doorbell|A pair of giant slippers|A pop-up birthday card
A treasure hunt|A nervous laugh|A playground nickname|A fake mustache|A blanket fort
A prank gift box|A missed bus|An emergency safety pin|A food fight in a cartoon|An escape room timer
A name tag stuck on sideways|A talent show buzzer|A synchronized swim routine|A penguin costume|A group photo countdown
A fashion show for pets|A yo-yo trick|A broken pencil sharpener|An accidental rhyme|A roller rink DJ booth
A suitcase that will not close|A wish list|A melted ice cream cone|A crumpled permission slip|A receipt longer than a scarf
A chewing gum bubble|A finger trap toy|A pawprint on homework|A surprise party hiding place|A waffle stuck in a toaster
A thumb war|An off-key birthday song|A lost-and-found bin|A magic trick gone wrong|A soggy sandwich
`,
    ),
    "PG-13": targetCards(
      "PG-13",
      `
A first-date playlist|A crush’s unread message|A promposal|A soft launch|A third wheel
A double date|A first kiss|A blind date|A screenshot sent back to its subject|A homecoming corsage
An anonymous love note|A breakup playlist|A stranger who thinks you are together|A crush on a fictional villain|A flirty typo
A group-chat nickname|A prom photo backdrop|A romantic balcony speech|A love triangle|An anniversary reminder
A cafeteria crush|An awkward slow dance|A borrowed hoodie|A crush's celebrity lookalike|A forgotten first-date name
A mixtape|A love letter|A secret admirer|A rom-com meet-cute|A heart emoji
A second date|A friendship bracelet given the wrong meaning|A couples costume|A shy compliment|A badly rhymed serenade
A breakup haircut|A jealous best friend in a movie|A yearbook confession|A dramatic prom entrance|A camp crush
A matching phone wallpaper|A double text|A crush's yearbook quote|An accidental video call|A wrong-name greeting
A read receipt|A crush's perfume|An embarrassing childhood username|An online status dot|A private story
A love song dedication|A cafeteria rumor|An overfiltered profile picture|A nervous first-date question|A dramatic unfollow
A fictional archrival|A sweaty handshake|A last-minute study date|A heart drawn on a sneaker|A first-date rain check
A friend-zone joke|A poorly timed voice crack|An awkward mirror selfie|An old couple nickname|A playlist with a hidden message
A fake relationship in a sitcom|A crush's favorite band|A makeover montage|A curfew|A love poem written for class
A first impression|A camera accidentally left on|A dance-floor rejection|A running joke with your crush|A matching jacket
A last-minute prom ticket|A rumor mill|A public display of affection|A school play kiss scene|A very intense staring contest
A cancelled date|A surprise plus-one|A meet-the-parents dinner|An awkward dress code|A love horoscope
An accidental like on an old picture|A phone on speaker by mistake|A family group chat|A cringeworthy pickup line|A rooftop movie date
A crush’s voicemail greeting|A too-long hug in a rom-com|A photo caption with lyrics|A single red rose|A school dance chaperone
A study partner with a crush|A friendship anniversary|A breakup cliffhanger|A romance subplot|A secret handshake on a date
`,
    ),
  },
};

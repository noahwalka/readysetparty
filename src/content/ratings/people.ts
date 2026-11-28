import type { Entry } from "@/lib/types";
import type { PublicRating } from "@/lib/ratings";
import { banks } from "@/packs/people/content";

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
  "most-likely-to": {
    G: [
      ...banks["most-likely-to"].filter(
        (card) =>
          ![
            "most-likely-to-1",
            "most-likely-to-9",
            "most-likely-to-19",
            "most-likely-to-26",
            "most-likely-to-37",
          ].includes(card.id),
      ),
      ...nextCards(
        "most-likely-to",
        "G",
        `
Who would remember to bring binoculars to a meteor shower?
Who would find a perfect reading corner on the first visit to a library?
Who could teach everyone a new game before the kettle boils?
Who would paint a bird box to match the house next door?
Who would plant seeds from their favorite apple?
Who would recognize a friend by the rhythm of their footsteps?
Who would make a castle for a tired caterpillar?
Who would discover a fossil while tying a shoelace?
Who would choose a bus route solely for the view?
Who would put up tiny signposts along a nature trail?
Who would recognize a constellation through a gap in the clouds?
Who could make a felt puppet look like a local celebrity?
Who would have just the right pen to lend someone?
Who would put a thank-you sign by a bird feeder?
Who would learn a dance from one rehearsal?
Who would spot an invented animal in a pattern of wallpaper?
Who would keep track of every bridge on a train journey?
Who would make a picnic menu with something for everyone?
Who would find an amazing use for an empty jar?
Who could fold a paper crane during a quiet train ride?
Who would know which bench gets the best afternoon sun?
Who would write a tiny book for a dollhouse shelf?
Who would remember exactly where the spare puzzle piece landed?
Who would start collecting shadows shaped like letters?
Who would turn an old shoebox into a working theater?
Who would be first to thank the person who put away all the chairs?
Who would build a rain gauge from things in a recycling box?
Who would make a tiny bouquet for the picnic table?
Who would remember to turn a photo over for the handwritten date?
Who would learn to recognize the call of a bird outside their window?
Who would draw a map of a playground from memory?
Who would turn a spare room into a lending library?
Who would know how to make flat stones skip on water?
Who would send a drawing along with directions to a picnic?
Who would sit quietly until a butterfly landed nearby?
Who would choose a bookmark that matches the setting of the story?
Who would invent a gentle wake-up song for a sleepy friend?
Who would recognize the sound of a distant ice-cream cart?
Who would think to label the leftovers for tomorrow's cook?
Who would keep spare buttons sorted by rainbow color?
Who would notice the stage lights changing before the curtain rises?
Who could teach an imaginary alien the rules of hopscotch?
Who would leave a trail of paper stars to a hidden present?
Who would cheer loudest for the last runner home?
Who would bring the perfect blanket for stargazing?
Who would follow a fallen leaf to see how far it drifts?
Who would notice a new illustration on a familiar trail sign?
Who would look for a shell with exactly one stripe?
Who would carve a stamp to mark homemade postcards?
Who would arrange the fruit bowl like a still-life painting?
Who would give every table at a party a flower name?
Who would design a garden small enough to fit in a teacup?
Who would remember a teacher's favorite line from a story?
Who would find a new percussion instrument in a kitchen drawer?
Who would make friends with the quietest person on a team?
Who would turn an empty lot into a plan for a community garden?
Who would recognize a familiar street from its roof shapes?
Who would volunteer to help paint scenery for a play?
Who would take a tiny sketchbook on a walk?
Who would host a board-game afternoon for a new neighbor?
Who would spell a greeting with pebbles on a beach?
Who would imagine a whole village inside a tree stump?
Who would keep a diary of how a sunflower grows?
Who would save the nicest wrapping paper for an art project?
Who would invent a rule that lets a new player join halfway?
`,
      ),
    ],
    PG: [
      ...banks["most-likely-to"].filter((card) =>
        [
          "most-likely-to-1",
          "most-likely-to-9",
          "most-likely-to-19",
          "most-likely-to-26",
          "most-likely-to-37",
        ].includes(card.id),
      ),
      ...nextCards(
        "most-likely-to",
        "PG",
        `
Who would get caught narrating their own trip to the fridge?
Who would return from the kitchen carrying everything except the spoon?
Who would mistake a cardboard cutout for the host?
Who would start a slow clap a full minute too early?
Who would laugh at an inside joke before anyone else hears it?
Who would eat the garnish thinking it was the main course?
Who would name a dust bunny and postpone sweeping?
Who would hide the last cookie and forget where?
Who would trip over a red carpet while checking that everyone was watching?
Who would give a houseplant its own backstage demands?
Who would take the same selfie four times with their eyes closed?
Who would offer a handshake to a person offering a fist bump?
Who would squeak out of the room in surprise new shoes?
Who would spend an evening perfecting a terrible magic trick?
Who would wear a paper crown until it disintegrates?
Who would applaud when an automatic door finally opens?
Who would make two separate trips to carry one giant pool float?
Who would turn a boring receipt into a dramatic monologue?
Who would discover confetti in a coat months after the party?
Who would start a sentence in one accent and finish in another by accident?
Who would start eating a cupcake from the bottom?
Who would sign a birthday card in the envelope space?
Who would spend fifteen minutes investigating a noise from their own bag?
Who would use a sleep mask as a headband all morning?
Who would write an angry complaint addressed to a stubborn jar lid?
Who would invent a dance move while trying to avoid a puddle?
Who would mention a surprise party within earshot of the guest of honor?
Who would realize the food photo is upside down after plating lunch?
Who would rescue a fallen tortilla chip with two spoons?
Who would join a conga line without asking what it was for?
Who would try to lure a runaway balloon back with other balloons?
Who would wear the souvenir foam hand on the journey home?
Who would begin a toast and forget whose birthday it is?
Who would turn the washing-up gloves into opera singers?
Who would build a blanket fort with an exceptionally strict guest list?
Who would keep a straight face while ordering a drink with a ridiculous name?
Who would accidentally leave the party still wearing oven mitts?
Who would say “after you” to a sliding glass door?
Who would answer a toy phone more formally than their real one?
Who would pack three hats for an indoor event?
Who would overreact to a single drop of cold water?
Who would make the loudest entrance while trying to sneak in quietly?
Who would offer a polite apology to a lamp they bumped into?
Who would frame a photograph ruined by a passing goose?
Who would put googly eyes on the office stapler?
Who would plan their trophy pose before learning the game's rules?
Who would be the world's most enthusiastic backup kazoo player?
Who would insist the burnt toast is an avant-garde portrait?
Who would reenact a movie scene using breadsticks only?
Who would rock a pair of socks printed with their own face?
Who would try to tip a robot waiter with a spare battery?
Who would sing to the wrong tune and convince everyone it was a remix?
Who would keep waving long after the train had left?
Who would turn a typo into their new nickname on purpose?
Who would bring a donut to a potluck on an enormous silver tray?
Who would recognize a dramatic hat as the only acceptable rain plan?
Who would buy a spoon so tiny it has no practical use?
Who would get competitive at a game designed for toddlers?
Who would volunteer to model a poncho made out of napkins?
Who would appoint themselves official judge of the crunchiest snack?
Who would tell a pun badly, then need a second pun to explain it?
Who would pretend the stray shopping cart was part of a fitness routine?
Who would send a voice note consisting mainly of their own hiccups?
Who would try to hide a huge present under an ordinary jacket?
Who would take talking to a GPS personally?
Who would demonstrate a shortcut using ketchup packets and a straw?
Who would give the fridge light a standing ovation at midnight?
Who would make an elaborate password hint and forget the password?
Who would pretend a terrible haircut was a role requirement?
Who would accidentally mime the entire story while telling it?
Who would notice two strangers' hats match and want to introduce the hats?
Who would vouch for a suspiciously lopsided homemade cake?
Who would be defeated by a bag labeled “easy open”?
Who would insist that a squeaky chair is sending a coded message?
Who would give a grocery list a surprise plot twist?
Who would call a coin toss and try to appeal the result?
Who would guard the punch bowl like a castle treasure?
Who would spin a pen and send it into the next row?
Who would solemnly name a particularly good sandwich?
Who would befriend a vending machine for always dispensing two snacks?
Who would try to match a party outfit to the tablecloth?
Who would freeze mid-wave when a bus full of strangers waves back?
Who would try to hold a serious conversation with frosting on their nose?
Who would start a personal feud with a tangled pair of earbuds?
Who would narrate an insect race like an Olympic final?
Who would fly a paper airplane indoors and apologize to the ceiling?
Who would organize a medal ceremony for folding the laundry?
Who would pack a spare joke in case their first joke fails?
Who would pose next to a wax statue while facing the wrong camera?
Who would be proud of a laugh that sounds like a car alarm?
Who would accidentally light the trick candles twice?
Who would call a paper cut their artistic signature?
Who would present the dessert menu like a treasure map?
Who would wear a novelty tie to a group video call from the waist up?
Who would dance to a car alarm for two bars before noticing?
`,
      ),
    ],
    "PG-13": [
      ...nextCards(
        "most-likely-to",
        "PG-13",
        `
Who would write a perfectly casual text and rehearse sending it?
Who would fall for someone after seeing how they treat a nervous waiter?
Who would ask a crush out using the excuse of a spare concert ticket?
Who would befriend both halves of an awkward almost-couple?
Who would spend longer choosing a playlist title than picking the songs?
Who would render an entire group chat speechless with one well-timed emoji?
Who would turn an awkward silence into an imaginary interview?
Who would catch feelings for a rival on a quiz team?
Who would politely tell a date there's spinach in their teeth?
Who would ask if the cute barista drew that heart in everyone's foam?
Who would mistake an enthusiastic thumbs-up for a declaration of love?
Who would keep the card from a bouquet long after the flowers wilt?
Who would have a carefully rehearsed exit from a boring conversation?
Who would make flirting sound exactly like offering tech support?
Who would accidentally introduce a date using their contact nickname?
Who would notice the instant two friends started acting suspiciously polite?
Who would bring an umbrella big enough for two on a cloudless date?
Who would lose a staring contest because the other person smiled?
Who would rescue a friend from explaining a joke to their crush?
Who would read a text out loud in three different tones before replying?
Who would say goodnight and then find eight more things to talk about?
Who would make a dramatic entrance through a door marked Exit?
Who would develop a tiny crush on the voice giving train announcements?
Who would recommend a romantic film and forget how wildly it ends?
Who would choose the least flattering photo because everyone looks happy?
Who would invite a crush to a bowling alley and reveal unexpected pro skills?
Who would accidentally use a weather metaphor while confessing feelings?
Who would offer a friend an honest review of a terrible pickup line?
Who would take the word “maybe” to a council of three advisers?
Who would think matching jackets with a date is hilarious and wear both?
Who would invent a code word for “please change the subject”?
Who would turn a spilled soda into the story of how they met?
Who would bring flowers to celebrate a friend's breakup with a boring hobby?
Who would write a love note that somehow has a table of contents?
Who would lend someone a favorite book and bookmark a very specific page?
Who would talk themself out of flirting and end up discussing parking?
Who would choose the cozy corner booth before noticing the giant mirror?
Who would carry a little list of things their friends mention in passing?
Who would catch a friend's eye during a bad date story and need a minute?
Who would say “nice to meet you” to someone they've already been texting?
Who would have a foolproof plan for returning a borrowed hoodie?
Who would pick the scary movie and then hide behind the popcorn?
Who would choreograph an apology for arriving at the wrong café?
Who would recognize someone's crush from a suspiciously specific description?
Who would fall for the person who saved them a window seat?
Who would consider synchronized karaoke the highest form of romance?
Who would draw a smiley face on a receipt and worry it looked too intense?
Who would ask a friend to approve an outfit and ignore every suggestion?
Who would leave a party early and spend an hour saying goodbye?
Who would have a first date go better after a spectacularly bad pun?
Who would misread “see you soon” as a binding calendar invitation?
Who would send themselves a practice voice message before recording the real one?
Who would order the messiest sandwich on the menu with complete confidence?
Who would turn spotting the same stranger twice into a romantic subplot?
Who would flirt by challenging someone to a very specific board game?
Who would make a group project sound like a meet-cute?
Who would pick a slow-dance song that suddenly changes tempo?
Who would answer a flirty wink by checking for something in their eye?
Who would give a friend a pep talk in a bathroom mirror?
Who would own up immediately after waving to a stranger by mistake?
Who would organize a sunset hangout and forget to check which way is west?
Who would underline a sentence in a borrowed book and leave it as a hint?
Who would deliver a compliment so specific the recipient remembers it forever?
Who would turn being ghosted by a delivery driver into a breakup ballad?
Who would know the difference between someone's polite laugh and real laugh?
Who would turn a train delay into an excellent accidental first date?
Who would make a reservation under a fictional couple's surname as a joke?
Who would hear a crush say their name and instantly forget the question?
Who would write a dreamy poem about somebody's talent for parallel parking?
Who would insist on a group photo and end up behind the camera?
Who would make the first move by asking for a rematch?
Who would remember exactly what jacket a friend wore to a first date?
Who would give an imaginary acceptance speech after getting a text back?
Who would pick a charming little café that turns out to be a pet groomer?
Who would invent a themed holiday purely to give someone a thoughtful gift?
Who would describe the perfect date in suspiciously detailed snack terms?
Who would compliment someone's earrings and wind up hearing their whole life story?
Who would gracefully survive meeting a date's identically dressed best friend?
Who would say “you too” when a crush wishes them a happy birthday?
Who would turn getting caught in the rain into the best part of a date?
Who would call dibs on giving the future wedding toast after one good date?
Who would volunteer as the getaway driver for a friend leaving an awkward hangout?
Who would keep an embarrassing photo as a reminder to take life less seriously?
Who would draw an elaborate flowchart for whether to use a heart emoji?
Who would realize halfway through the evening that the dinner was a date?
Who would be delighted to receive a bouquet made entirely of fries?
Who would tell a crush about their weirdest hobby in the first five minutes?
Who would spot chemistry between two characters before either has spoken?
Who would put a handwritten sandwich endorsement in someone's lunch bag?
Who would laugh first during an overly dramatic reading of a dating bio?
Who would organize a date at an arcade and end up cheering for the machine?
Who would make a shy friend feel comfortable on a double date?
Who would learn one useful phrase in a new language to make someone smile?
Who would accidentally sign off a casual text like a formal business letter?
Who would need a whole bus ride to recover from a particularly good compliment?
Who would bring a deck of conversation starters and never need to open it?
Who would act mysterious until someone asked about their favorite snack?
Who would rename an ordinary walk a moonlit expedition?
Who would suggest meeting someone's friends before trying their favorite restaurant?
Who would know when to quietly leave two flirty friends to their conversation?
`,
      ),
    ],
  },
  "who-knows-me-best": {
    G: [
      ...banks["who-knows-me-best"],
      ...nextCards(
        "who-knows-me-best",
        "G",
        `
What color would I make the front door of a tiny cottage?
Which fruit would I turn into a popsicle first?
What would I name a friendly neighborhood squirrel?
Which room would I visit first in a castle?
Would I rather paddle a canoe or steer a small sailboat?
What snack would I tuck into a hiking backpack?
Which toy would I choose to keep on my desk?
What would I paint on the side of an ice cream cart?
Which museum exhibit would keep me reading every label?
What would I serve at a breakfast picnic?
Which animal would I want to see in the wild from a safe distance?
Would I rather sleep in a treehouse or a houseboat?
What would I teach if everyone here took one lesson from me?
What color would I choose for a team jersey?
What would I look for first in a tide pool?
Which gentle sound would I want outside my window?
If I had a little greenhouse, what would I grow first?
Would I choose a puzzle with a castle picture or a jungle picture?
What would I like printed on a beach towel?
Which instrument would I most like to hear at a picnic?
What would be my first stop at a craft fair?
If I designed a sticker sheet, what theme would it have?
What meal would I want waiting after a long train ride?
Which item would I borrow from a campground library?
Would I rather watch a sunrise or the first stars appear?
What kind of bread would I try baking first?
Which game piece would I choose if we made our own board game?
What would I put in a parcel for my future self?
What would I draw on the first page of a sketchbook?
Which extra pocket would I add to a favorite bag?
What would be my ideal view from a reading chair?
Which familiar smell reminds me most of a good day?
Would I want my imaginary lighthouse striped or solid-colored?
Which outdoor sound would I record for a sound postcard?
What would I make with a box of colorful tiles?
Which bird would I choose to follow for a day?
What tiny object would I place inside a homemade snow globe?
What would I want to see through a telescope tonight?
Which color of autumn leaf would I pick up first?
What would I pack for a day with no electricity?
Which animal would make me pause a walk to watch it?
What would I enter in a neighborhood talent fair?
Would I choose a hammock, a porch swing, or a rocking chair?
Which fruit should grow on a tree outside my window?
What would I bring to a friend who had just moved?
Which sound of cooking do I like best?
What would I pick as the symbol on my own flag?
Which shape would I cut into homemade biscuits?
Would I choose a train ride through mountains or past the sea?
What would I use to decorate a blank notebook cover?
What word would I teach a talking parrot first?
What small luxury would I pack on a camping trip?
Which game would I teach a friendly visitor from another planet?
What should play when someone opens my imaginary music box?
What pattern would I choose for a favorite pair of mittens?
Which piece of furniture would I build if I suddenly knew how?
What would I put next to a front door to welcome guests?
Which planet would I draw for a science poster?
What toy would I bring to an afternoon at the park?
Which local place would I draw on a postcard?
What souvenir would I keep from a woodland walk?
What would I put in the middle of a sunny courtyard?
Which cookie shape would make me smile first?
Which season's festival would I most enjoy planning?
What would be the best seat at my ideal outdoor concert?
What would I add to a homemade trail mix?
Which pair of socks would I wear on a lucky day?
What would I hide inside a miniature treasure chest?
Which story setting do I want to visit for an hour?
What would I want to learn from a patient gardener?
What kind of weather makes me want to take photographs?
Which vegetable would I plant in a window box?
What game would I choose for the last ten minutes of a picnic?
What would I put on a doorstep as a welcome-home surprise?
Which object would I use as a conductor's baton?
What would I like to watch being made by hand?
Which craft supply would I happily keep a whole drawer of?
What would I hang on the wall of a moon cabin?
Would I rather design a playground slide or a garden maze?
Which small animal would I draw on a personalized library card?
`,
      ),
    ],
    PG: [
      ...nextCards(
        "who-knows-me-best",
        "PG",
        `
Which silly hat could I wear through a whole party?
What food would I secretly eat with a spoon straight from its jar?
Which song would make me hum in a quiet queue?
What tiny household job would I try to avoid with an elaborate excuse?
What embarrassing thing would I name a robot vacuum?
Which ordinary object do I most often put down and immediately lose?
What would I do first if my chair squeaked during a speech?
Which snack leaves the most obvious evidence when I eat it?
Would I rather admit to singing in the shower or narrating while I cook?
What silly prize would I be surprisingly determined to win?
Which dance move would I pull out when I know no other moves?
What sort of typo would make me send three corrections?
What kitchen tool could I give a surprisingly dramatic sales pitch for?
Which sound effect could I make badly but enthusiastically?
What would I do if I waved at the wrong bus?
Which party game makes me unexpectedly competitive?
What would be the name of my one-person kazoo band?
Would I display my least flattering childhood art or quietly keep it in a drawer?
What would I say to a vending machine that gave me two snacks?
What would I need to put on a list so I don't forget it?
Which of my habits would make a good silent movie scene?
What ridiculous theme would I pick for matching socks?
Which snack would I try to smuggle into a very long meeting with myself?
What would I accidentally say to a voice assistant?
What would I do if a party balloon followed me around the room?
Which minor inconvenience makes me dramatically check the sky for answers?
What costume could I put together from stuff I already own?
What tiny achievement makes me want a gold medal?
Which kind of silly walk would I try if nobody was watching?
What would I put in a “bad photos of me” museum?
What friendly creature would I appoint my personal assistant?
How would I react if the waiter and I reached for the same dropped fork?
What would I vote the least useful button on my remote?
Which animal do I resemble most when I'm half asleep?
What would I trade to avoid folding a fitted sheet?
What ridiculous name would I give a sandwich taller than my face?
Which flavor would I mistakenly guess in a blindfolded jellybean test?
What is my go-to face when a joke takes too long to land?
What would I monogram if the machine was free for an afternoon?
What would I be tempted to buy at a novelty sock shop?
Which household sound would I turn into an alarm clock?
What would I wear when the invitation just says “dress confusingly”?
Would I rather have a squeaky laugh or a dramatic sneeze for a day?
What excuse would I give a houseplant for forgetting to turn its pot?
What would I call a rubber duck that took over my desk?
What would I forget to remove before posing for a fancy group photo?
Which food would I still defend after a spectacular cooking failure?
What would I do if an automatic door ignored me?
Which tiny hill would I pretend to be a mountain climber on?
What would my victory speech thank first after winning a staring contest?
Which breakfast cereal mascot would I ask for career advice?
What harmless talent would I exaggerate on an imaginary form?
What shape would I attempt to make with pancake batter?
Which appliance would I most likely hold a grudge against?
What toy noise would I make as my walk-on entrance?
Which terrible magic trick would I insist on learning?
What would be my signature outfit as a very lazy superhero?
What snack would I choose as a trophy for a homemade tournament?
Would I ever put googly eyes on the leftovers?
What would I keep doing if nobody told me there was frosting on my face?
How would I recover from saying goodbye and walking the same direction?
What would I do if a tiny dog barked at my new hat?
Which word do I pronounce with the most unnecessary ceremony?
Which imaginary award would I give my favorite spoon?
What everyday object would I use as a fake interview microphone?
What would I draw if told to create an animal nobody could recognize?
Which costume would I rather wear to buy groceries: moon boots or a fake tail?
What would be my first excuse for a cake that looks like a landslide?
Which chore could I turn into a fake Olympic event?
What odd thing would I keep collecting if my pockets were endless?
What would I name a very grumpy sourdough starter?
Which familiar instruction do I still tend to read twice?
Which awkward noise would I blame on a squeaky shoe?
What would I do if my name appeared on the birthday cake by mistake?
What is the least dignified way I would happily eat a favorite snack?
Which sound would I use to announce that toast is ready?
What could distract me halfway through telling a story?
What shape would I hope my lumpy clay sculpture resembled?
Which outdoor object would make me say it looks like a face?
What very specific smell sends me searching for snacks?
Would I find a sideways birthday banner charming or fix it immediately?
What would my pet detective agency be called?
Which unusual sandwich topping might I defend to the whole room?
What would I suspect if I found glitter in my shoe at breakfast?
What would I put in an emergency kit for awkward silences?
What ridiculous rule would I invent for a pillow fort?
Which famous animal impression would be hardest for me not to laugh through?
What would I do if my shopping list blew into a shrub?
What would I call myself in a tournament of dropping things?
Which object would I repeatedly check was actually in my bag?
Would I rather join a conga line or take hilarious photos of it?
What would I paint on a mug I could only use on Mondays?
What snack-related disagreement would I happily argue for five minutes?
Which two things would I accidentally mix up while multitasking?
What would I say if a stranger admired a doodle I never meant to show?
Which type of party invitation would I turn into a paper airplane?
What would I turn into a hat while waiting for the next game?
What dance would I do while looking for a missing sock?
What sort of made-up review would I give a disappointing cloud?
What would I carry onto a pretend runway for maximum drama?
`,
      ),
    ],
    "PG-13": [
      ...nextCards(
        "who-knows-me-best",
        "PG-13",
        `
What would I suggest doing on a first date with no budget?
Which small compliment would stay with me all week?
Would I send the first text after a good date or wait a little?
What innocent talent would make me develop an instant crush?
Which romantic movie cliché could actually work on me?
What would I wear if meeting a crush's friends for the first time?
What kind of message makes me overthink the punctuation?
How would I react if a friend played matchmaker without warning?
What food would I avoid ordering when trying to look composed?
Would I rather receive a playlist, a poem, or a perfectly chosen snack?
What would be my favorite part of an arcade date?
Which activity would help me relax if a conversation got awkward?
What ridiculous pickup line would make me laugh despite myself?
How would I signal to my friend that I needed a topic change?
Would I want a grand public dance invitation or a quiet one?
What nervous habit would give me away on a first date?
What scene would I choose for a pretend romantic movie starring me?
Which emoji would I worry looked a little too enthusiastic?
What is my likely reaction to someone returning my hoodie freshly folded?
Which dessert is worth risking a mess in front of a crush?
Would I rather slow dance well or deliver a smooth compliment under pressure?
What would I ask someone if I had thirty seconds to spot a shared interest?
Which small detail about a date's outfit might I remember the next day?
What would I title a playlist for getting over a fictional crush?
What kind of apology makes me willing to try a conversation again?
What would I do if I realized a casual hangout was actually a date?
What part of a dating profile would I be tempted to rewrite twenty times?
Which silly competition could I use as an excuse for a second date?
Would I rather be surprised with concert tickets or help pick the seats?
What kind of accidental matching outfit would I find most embarrassing?
What question would I ask a friend before taking their romantic advice?
What would be my most believable excuse for leaving a party early?
Which low-key romantic gesture would I notice before anyone around me?
What film genre could convince me to agree to a movie date?
Would I rather plan a double date or just show up with snacks?
What weird topic could I discuss even while completely starstruck?
What would I hide first if my crush was about to see my notebook?
Would I introduce myself or wait if someone cute wore my favorite band's shirt?
Which part of a surprise party for me would be hardest to keep secret?
What would I do with a handwritten note from a secret admirer?
What hobby could I talk about on a date until the café closed?
What is my likely reaction to seeing my name spelled wrong on a valentine?
Which first-date location would make conversation easiest for me?
Would I prefer somebody explain their mixed signal or just start again?
What joke would convince me someone understands my sense of humor?
What would I do if my voice cracked halfway through a compliment?
Which type of party host makes me feel least socially awkward?
What would I do if a friend borrowed my phone and noticed my crush playlist?
What would I put in a care package for a friend nursing a broken heart?
Which rule would I add to a group chat dissecting a date?
Would I try to fix an awkward pause or let it pass?
What part of a romantic story do I most want to hear from a friend?
Which date idea would make me nervous in an exciting way?
How would I handle receiving a gift bigger than the relationship stage?
What small act would make me think “that was seriously thoughtful”?
Which fictional setting would be terrible for my first kiss scene?
Would I prefer a direct invitation or a wonderfully obvious hint?
What would I do if my crush heard me practicing our introduction?
Which kind of embarrassing ringtone could I tolerate in a quiet cinema?
What would I text a friend after the world's most awkward goodbye?
Which type of compliment is hardest for me to accept without joking?
What do I notice first when someone is pretending to listen?
Would I rather be caught writing a crush poem or rehearsing a wink?
Which romantic gesture from a book would I most want to try in real life?
What would I do when someone posts a photo of me mid-bite?
What would be my dream way for a date to go wrong but end well?
How would I respond to an elaborate dance invite on a day I feel shy?
Which two things would I check before hitting Send on a risky message?
What quality in a friend makes me willing to share an awkward story?
Would I rather be known for great first dates or great advice afterward?
What would I say if a confident stranger complimented my shoes?
What would I do if two friends picked the same night for rival parties?
Which would fluster me more, sustained eye contact or a surprise serenade?
What would make an apology text sound sincere to me?
Which song would I trust a friend never to choose for my pretend slow dance?
What would I choose to draw together on a low-pressure art date?
Would I rather hear a blunt answer or a carefully worded maybe?
What detail would make an invitation feel personal to me?
What would I do with an impressively bad sketch of me from a crush?
Which unusual talent would I show off only after I felt comfortable?
How would I want a friend to check in during an awkward evening?
What accessory would give me a little confidence before a date?
Would I find cheesy matching nicknames sweet or unbearable?
What might make me forgive a pretty terrible first impression?
What kind of opening message actually sounds like me?
What do I wish people understood about my social battery?
Which mildly embarrassing school-dance moment could I laugh about immediately?
What would I pack to make a rainy park date work anyway?
Would I rather be good at starting conversations or ending them gracefully?
What sort of rumor about a fictional version of me would sound almost plausible?
Which part of a group performance would make me blush fastest?
What would I do if I sent a heartfelt message to the wrong group chat?
Which compliment to my cooking could make me forget a date was awkward?
What would I say if someone compared our friendship to a romantic comedy?
Would I want my friend to warn me about spinach in my teeth during dinner?
What new thing could someone teach me that would make a memorable date?
Which friend role would I choose in a fictional romance: matchmaker, confidant, or skeptic?
What would I do if I bumped into yesterday's crush wearing yesterday's outfit?
What is my personal signal that I'm ready to leave a crowded party?
Which perfectly ordinary place could feel romantic to me with the right company?
`,
      ),
    ],
  },
  "group-awards": {
    G: [
      ...banks["group-awards"],
      ...nextCards(
        "group-awards",
        "G",
        `
Keeper of the spare umbrella
Kindest directions to a lost traveler
Best improvised bedtime story
Champion of remembering everybody's name
Most patient teacher of a fiddly skill
Friendliest wave across a crowded room
Biggest cheer for someone else's small victory
Best instinct for picking a picnic spot
Honorary guardian of the last puzzle piece
The perfect postcard chooser
Most imaginative map of an ordinary park
Best welcome for someone who arrived late
Most encouraging art critic
Finest eye for a four-leaf clover
Best prepared for an unexpected sunny afternoon
Most dependable keeper of a promise
Champion of making two strangers feel like teammates
Most observant cloud watcher
Most ingenious rainy-day planner
Best at building up a beginner's confidence
Best carrier of a very full mug
The finding-beauty-in-a-puddle prize
Kindest referee of a playground disagreement
Best partner for a slow woodland walk
Strongest instinct for where to plant a tree
Most likely to rescue a fading tradition
Natural caretaker of a tiny butterfly garden
Best name for a boat built from paper
The steady-hand-at-dominoes award
Most thoughtful giver of handmade gifts
Best at telling a story with three objects
Most graceful keeper of a surprise
Champion at cheering from the back row
Best guide to hidden corners of a museum
Most creative use of scrap fabric
Best person to ask about fixing a wobbly table
The never-forgets-a-birthday medal
Most welcoming leader of a walking club
Best partner for decorating a kite
Honorary captain of the neighborhood cleanup team
Most peaceful reader during a rainstorm
Most natural host of a talent show
The eye-for-a-great-photo ribbon
Best at turning chores into a little adventure
Champion of sharing a book at just the right moment
Best amateur inventor of useful pockets
Most sincere thank-you-note writer
Master of the almost-forgotten extra napkin
Best at finding shade on a hot day
Friendliest keeper of a secret clubhouse
Most promising maker of miniature worlds
The perfect-sign-for-a-farm-stand prize
Best storyteller using only shadows
Most thoughtful chooser of the scenic route
Best at leaving a campsite better than they found it
Most observant spotter of a bird on a branch
Best partner for designing a garden path
Most helpful guide to a crowded festival
Most careful wrapper of a fragile parcel
Best at making a whole group listen together
Best trusted with the map on a field trip
Most generous splitter of the last orange
The one-more-chair-at-the-table award
Best person to ask for a book recommendation
Most inventive maker of paper lanterns
Natural conductor of a group singalong
Best eye for matching paint colors
Most likely to make the family recipe legible
Best at noticing a quiet act of kindness
Most patient sorter of mixed-up pieces
Best encourager of a nervous soloist
The seat-saving-at-the-picnic medal
Most thoughtful builder of a bird feeder
Best at giving tired friends a welcome pause
Most observant keeper of a nature notebook
The lamp-lighter on a cloudy afternoon
Best at guiding a group without rushing anyone
Most inventive maker of puppets from scraps
Best giver of a specific sincere compliment
Honorary host of the world's friendliest potluck
`,
      ),
    ],
    PG: [
      ...nextCards(
        "group-awards",
        "PG",
        `
Best comeback to an unexpectedly squeaky shoe
Champion of the straight-faced silly hat
Most delightful made-up sound effect
Best recovery from greeting the wrong person
Finest fake acceptance speech for winning nothing
Most convincing backup dancer at a tea party
Honorary inspector of suspiciously wobbly puddings
Best dresser of a potato in evening wear
Most graceful carrier of an ice cream that's melting
Best at making a paper crown look expensive
Most imaginative alias for a robot vacuum
Best use of a napkin as a costume
Champion of immediately adopting a terrible pun
Most persuasive defender of a lopsided cake
Best dramatic turn toward an opening microwave
Most convincing silent scream at a dropped biscuit
Finest invisible drum solo
Best celebratory wiggle after a tiny win
Most spirited commentator on a snail race
Most ingenious snack tower architect
The outstandingly polite sneezer award
Best commander of an expedition to find the TV remote
Most inventive use of an empty pizza box
Best made-up name for a paint color
Champion of rocking mismatched slippers
Best companion for getting caught in a sudden foam party
Most enthusiastic greeter of a pet in costume
Best presenter of a fake weather report from the kitchen
Most convincing evil genius with a rubber duck
Best at looking dignified under a falling balloon
Most glorious air-guitar finale
Best friend to have beside a rogue chocolate fountain
Most suitable voice for a talking cupboard
Best mime of walking straight into an invisible wall
Champion at naming a team in three seconds
Most elegant wobble on imaginary roller skates
Best runaway-shopping-cart commentator
Most inventive rescuer of a toppled cupcake
Finest opening monologue for a sock puppet
Best at making a photo booth prop look fashionable
Most sporting loser at competitive sandwich stacking
Best salute to a burnt piece of toast
Most convincing secret agent at a children's playhouse
Best mock-serious review of instant noodles
Most memorable slow-motion high five
Best improvised commercial for a broken umbrella
Honorary mayor of a town run by pigeons
Best attempt at understanding a bossy vending machine
Most dramatic reader of washing instructions
Best celebrant of a goal scored entirely by accident
Most creative person to get stuck beside in a costume queue
Best performer of a one-person doorbell chime
The cleanest getaway from a glitter explosion
Most stylish imaginary cape flourish
Best imitation of a detective inspecting a sandwich
Most inventive remake of a dance with only eyebrows
Best improvised trophy made from recycling
Most convincing announcer of a rubber-duck regatta
Best person to turn a spill into a tiny map
Most promising designer of boots for centipedes
Best eyebrow lift at a ridiculous plot twist
Most self-assured wearer of sunglasses indoors for a bit
Best kitchen percussion solo using wooden spoons
Smoothest transition from missed handshake to jazz hands
Most enthusiastic welcomer of an inflatable guest
Best accidental harmony with a squeaky chair
Most imaginative model on a cardboard runway
Best at making a fake mustache seem completely normal
Most entertaining narrator of a shopping list
The honorary president of the nap club
Best disguise using a beach towel
Most graceful bow after a terrible magic trick
Best chef for a soup made of imaginary ingredients
Most committed slow-motion finish-line face
Best serious judge of a belly-flop contest
Most convincing voice for a grumpy old toaster
Best restart after a joke begins in the wrong order
Champion of the outrageously formal sign-off
Best mascot for team “we meant to do that”
The wooden-spoon microphone lifetime achievement award
Best at finding a lunch in a nearly empty cupboard
Most creative solution to inside-out sleeves
Best drumroll before opening a tin of biscuits
Most majestic march to an ordinary bus stop
Best improvised wig in a game of dress-up
Most convincing newsreader reporting a missing sock
Best sidekick to a detective hamster
Most creative rescue mission for a hat in a tree
Best performance of a one-person applause break
Most scholarly explanation of a very silly family rule
Best entrance to a room full of balloons
Most dignified salute to a defeated board-game rival
Best joke delivered by a person wearing oven gloves
Most satisfying name for a heroic cleaning sponge
Best victory pose while holding a folding chair
Most imaginative twist on the chicken dance
Best host of an imaginary pillow awards show
Most patient interpreter of a squeaky toy interview
Best person to build a wig out of wrapping ribbon
Most impressive balance between goofy and graceful
`,
      ),
    ],
    "PG-13": [
      ...nextCards(
        "group-awards",
        "PG-13",
        `
Best wingmate for a shy first introduction
Most tactful rescue from an awkward slow dance
Best at making a sincere compliment sound effortless
Best fake alibi for escaping a boring group date
Most supportive listener to a wildly dramatic crush story
Best suggestion for a first date on a tiny budget
Most gracious reaction to an accidentally flirty emoji
Best fictional host of a teen romance advice show
Best pep talk in a party bathroom mirror
Most thoughtful maker of a getting-over-a-crush playlist
Best decoder of an ambiguous “hey”
Most graceful recovery from a failed wink
Best person to check a nervous text before sending
Most convincing actor in an accidental meet-cute
Best advice for a crush on a quiz-team rival
Most likely to spot the chemistry before the film does
Best shoulder to lean on after an awkward confession
Most natural confidence in a ridiculous date outfit
Best improvised line when a romantic picnic gets rained out
Best imaginary director of a prom slow-dance scene
Most impressive talent for staying calm after a compliment
Best at helping somebody set a kind boundary
Most fearless karaoke duet recruiter
Best first-date disaster turned into a funny story
Most thoughtful designer of a secret-admirer clue
Best smile when somebody saves the last dance
Most trustworthy keeper of an unsent love poem
Best distraction while a friend gathers their courage
Most respectful response to an unreturned crush
Best fake movie title for the talking stage
Most useful emergency outfit adviser
Best supporter of a friend's decision to make the first move
Most creative use of stickers in a romantic note
Best at turning an awkward pause into a real question
Most effective antidote to overanalyzing a text
Best friendly wink across a crowded dance floor
Most diplomatic judge of dueling crush playlists
Best recasting of an embarrassing entrance as a grand entrance
Most thoughtful choice of a low-key date gift
Best escape line for a group-chat interrogation
Best comeback when somebody says love at first sight is impossible
Most charming pretend proposal to the snack table
Best fictional owner of a café for awkward first dates
Most persuasive defense of texting back immediately
Best person to ask about returning an ex-crush's hoodie
Kindest keeper of someone's secret nickname
Best no-pressure invitation to dance
Most inventive fake cover story for a surprise serenade
Best friend to sit beside during a tearjerker
Most encouraging friend after a first-date fashion disaster
Best call on whether an inside joke belongs in a valentine
Most graceful dodger of nosy questions
Best at talking a friend out of a dramatic subtweet
Most convincing writer of an apology in five words
Best friendly face at a party full of strangers
Most original replacement for flowers on a date
Best judge of how much glitter belongs on an invitation
Best at reassuring someone with pre-date jitters
Most likely to invent an actually fun double date
Best truthful answer to “do I look nervous?”
Most useful first conversation topic in a silent elevator
Best at keeping a group chat kind when gossip starts
Best designer of a heart-shaped paper airplane
Most reassuring person to have behind the camera for a profile photo
Best response when the crush's parents answer the door
Best recovery after forgetting a name mid-introduction
Most convincing fake trailer for an awkward group hangout
Best emergency backup plan for a closed date venue
Most tactful fixer of a lipstick-on-teeth situation
Best reading of a terribly written anonymous valentine
Most reliable judge of whether a “joke” has become too personal
Best wingmate who knows when to step away
Most thoughtful way to include the friend who came alone
Best voice for a cheesy romantic audiobook
Best at diffusing a disagreement over a fictional couple
Most original handwritten note on a lunch napkin
Most graceful reaction to a serenade in public
Best navigator of the almost-hug, almost-handshake moment
Most courageous honest compliment in a group setting
Best at explaining why a green flag matters
Best first-date playlist title with zero song references
Most helpful distraction after sending a risky voice note
Most convincing director of a rainy bus-stop romance
Best friend for practicing the words “I like you” aloud
Most entertaining answer to a cheesy pickup line
Best person to rescue the ice cream after an awkward spill
Most creative excuse to share an umbrella
Best friend to remind you that silence isn't always a bad sign
Most convincing pep rally for someone else's confidence
Best host of a talk show about modern crush etiquette
Most creative rebound activity after a fictional heartbreak
Best tact when two friends fancy the same fictional character
Best at helping someone leave a party without a big scene
Most inventive title for a group chat of romantic advisers
Best at giving a shy singer the first line of the duet
Most observant picker of a good moment to say hello
Kindest editor of an overdramatic apology
Best reason to put the phone down on a date
Best at finding a compliment more interesting than “nice outfit”
Most graceful teller of a story about their own awkwardness
`,
      ),
    ],
  },
  "find-common-ground": {
    G: [
      ...banks["find-common-ground"],
      ...nextCards(
        "find-common-ground",
        "G",
        `
Places everyone would go to watch the sunset
Foods everyone enjoys eating outside
Nature sounds that help everyone settle down
Kind things everyone would do for a new teammate
Shapes everyone can fold from paper
Things everyone wants to see in a treehouse
Stories everyone would enjoy hearing around a campfire
Tools everyone would put in a creative workshop
Colors everyone would paint a garden bench
Things everyone can recognize by touch alone
Books everyone would like to see illustrated
Songs everyone could hum without saying the words
Foods everyone thinks improve when shared
Animals everyone would like to sketch from life
Surfaces everyone enjoys walking on in good shoes
Things everyone associates with a cozy kitchen
Things everyone could do with a giant cardboard tube
Places everyone would pause during a nature trail
Miniature worlds everyone would build inside a box
Signs of a new season everyone notices
Little rituals everyone enjoys before a trip
Things everyone would put on a homemade parade float
Activities everyone would try at a one-day camp
Kinds of clouds everyone has imagined pictures in
Things everyone thinks deserve a tiny celebration
Ways everyone would decorate a picnic blanket
Games everyone could play with a handful of pebbles
Friendly messages everyone would put on a park sign
Tools everyone could use to make music
Objects everyone thinks belong in a seaside painting
Easy things everyone could teach a younger visitor
Items everyone would bring to a first-aid kit for a teddy bear
Plants everyone would grow in a courtyard
Old buildings everyone would like a tour of
Things everyone would photograph from a train window
Sweet surprises everyone could leave for a neighbor
Chores everyone prefers doing with a partner
Objects everyone could identify by their shadow
Animal tracks everyone would like to spot
Flavors everyone would try in homemade ice pops
Paper crafts everyone could make without instructions
Ways everyone would make a quiet guest feel welcome
Things everyone would draw on a poster for a garden fair
Instruments everyone would try in a music shop
Hobbies everyone could enjoy in ten-minute bursts
Things everyone would put in a little lending library
Details everyone would add to a treasure map
Outdoor places everyone would read a book
Things everyone would choose for a stargazing picnic
Types of woodwork everyone would like to watch a craftsperson make
Signs everyone notices when rain has just stopped
Colors everyone associates with a happy celebration
Shapes everyone could make out of cookie dough
Vegetables everyone likes better cooked than raw
Small objects everyone would put under a magnifying glass
Journeys everyone would enjoy taking slowly
Things everyone would look for in a harbor
Patterns everyone would try painting on a kite
Good reasons everyone would get up early
Things everyone likes about a neighborhood festival
Animal homes everyone would love to see up close
Things everyone can do to fix a gloomy afternoon
Ways everyone would decorate a welcome-home banner
Objects everyone could turn into pretend boats
Things everyone would build in a miniature village
Textures everyone likes in a cozy blanket
Skills everyone has learned by watching carefully
Things everyone would want in a tiny mountain cabin
Windows everyone would enjoy looking out of for an hour
Ways everyone likes to wind down after a long walk
Activities everyone would try in a park with no playground
Things everyone admires about a patiently made gift
Places everyone could plant flowers without a garden
Things everyone thinks improve a train station
Evening sounds everyone would like outside a tent
Small surprises everyone enjoys finding in a book
Snacks everyone would offer a tired explorer
Things everyone would put on an imaginary space postcard
Ways everyone would make a waiting room friendlier
Things everyone could create with one color of paint
`,
      ),
    ],
    PG: [
      ...nextCards(
        "find-common-ground",
        "PG",
        `
Things everyone has pretended were microphones
Snacks everyone has eaten in a somewhat ridiculous way
Sounds everyone thinks a grumpy shoe might make
Silly hats everyone would wear for a group photo
Objects everyone would use as props in a fake music video
Mild inconveniences everyone has dramatically sighed about
Things everyone has mistaken for something else from far away
Foods everyone would happily eat with the wrong utensil
Pet names everyone would give a misbehaving toaster
Places everyone has checked for an object already in their hand
Dance moves everyone could perform while sitting down
Playful excuses everyone would accept for being a minute late
Odd items everyone would put in a pretend treasure chest
Things everyone would call a win on a lazy morning
Silly awards everyone would happily display
Actions everyone would judge in a kitchen Olympics
Things everyone thinks look funnier with googly eyes
Noises everyone would make for a cartoon elevator
Harmless ways everyone has delayed folding laundry
Things everyone could fashion into an emergency crown
Foods everyone would nominate as the messiest picnic guest
Things everyone has found hiding in a pocket
Objects everyone would trust as a backup pillow for ten minutes
Ridiculous rules everyone would add to a sock-matching contest
Small setbacks that make everyone briefly stare at the ceiling
Shapes everyone would make from mashed potatoes
Unexpectedly competitive games everyone would try
Tasks everyone could announce as if at a sporting final
Costume accessories everyone would borrow from a clown
Things everyone could turn into a pretend mustache
Tasks everyone thinks deserve comic sound effects
Silly victory gestures everyone could teach a robot
Things everyone has accidentally carried out of a room
Jokes everyone could communicate with a silly face
Friendly disguises everyone could create from two napkins
Small acts of clumsiness everyone can laugh about afterward
Things everyone would stack in a tower-building showdown
Jobs everyone could assign to a very lazy cat
Foods everyone finds especially difficult to eat quietly
Nicknames everyone could give a crooked snowman
Words everyone thinks are funny when whispered
Objects everyone would try to juggle in slow motion
Ways everyone could entertain themselves with an empty envelope
Sounds everyone would add to a comedy weather forecast
Things everyone would put in a silly-walk obstacle course
Ordinary errands everyone could rebrand as fancy adventures
Situations in which everyone has laughed at the wrong moment
Things everyone could use as a fake royal scepter
Common typos everyone thinks sound like species of bird
Food shapes everyone would consider unsuitable for bowling
Moments everyone has forgotten why they entered a room
Pairs of objects everyone would put in an absurd puppet show
Tasks everyone thinks are harder wearing oven mitts
Things everyone could dramatically present under a tea towel
Things everyone would name a band made entirely of ducks
Sounds everyone has tried imitating just for fun
Everyday wins that make everyone want to do a tiny dance
Things everyone would hide inside a novelty cake
Silly reasons everyone would give a sandwich five stars
Places everyone would put a pencil to stop losing it
Items everyone could pretend were fancy auction lots
Small mishaps everyone could blame on a cartoon ghost
Things everyone would put on a kite to make it look ridiculous
Props everyone would bring to a staring contest
Types of photo everyone has taken by accident
Foods everyone would attempt to draw with their eyes closed
Things everyone would mime urgently in a pretend silent movie
Situations in which everyone would accept a paper medal
Items everyone would give an extra-big party hat
Outfits everyone would design for a penguin detective
Silly competitions everyone could win on a good day
Homemade prizes everyone could make from a cereal box
Excuses everyone would give for a disastrously lopsided haircut
Faces everyone has made while tasting something sour
Odd uses everyone would invent for a single spare sock
Tasks everyone would happily narrate to an imaginary audience
Things everyone would put on a menu for rubber ducks
Things everyone thinks are funnier in slow motion
Wobbly vehicles everyone would put in a toy parade
Characters everyone could play using a single cushion
Things everyone would put behind a museum's “very ordinary” velvet rope
Sound effects everyone would give a runaway meatball
Harmless objects everyone would appoint as a fake best friend
Names everyone would consider for a championship dust bunny
Food-related puns everyone has heard a hundred times
Things everyone has done to get a stubborn lid off
Items everyone could repurpose into a trophy for doing absolutely nothing
Places everyone has discovered a forgotten hair tie or elastic band
Tasks everyone could start with an unnecessary drumroll
Things everyone would count in a terribly boring fake documentary
Embarrassing but friendly greetings everyone could recover from
Things everyone thinks look more serious in a tiny vest
Ordinary promises everyone would demand a pinky swear over
Scenes everyone would stage with leftover cutlery
Animals everyone would choose for a synchronized swimming team
Ridiculous products everyone could sell in a mock advert
Things everyone would draw on a warm-up band's drum kit
Good reasons everyone would give a giant beanbag a name
Silly ways everyone could announce it's time for pudding
Things everyone could put on top of their head for a dare-free hat contest
`,
      ),
    ],
    "PG-13": [
      ...nextCards(
        "find-common-ground",
        "PG-13",
        `
Small compliments everyone would actually believe
Low-pressure first dates everyone would try
Signals everyone recognizes as time to leave a party
Activities everyone would suggest for two shy people
Songs everyone could imagine playing during a movie crush scene
Awkward text mistakes everyone could laugh off
Conversations everyone would save for after a first date
Questions everyone could ask without sounding like a job interview
Little green flags everyone might notice in a new friend
Ways everyone would cheer up a friend after a rejection
Cheesy romantic gestures everyone secretly likes
Outfit details everyone notices before a big night out
Situations in which everyone would want a friend to interrupt
Kind ways everyone would turn down a dance
Foods everyone would avoid eating in front of a crush
Signs everyone thinks a friend actually listened
Topics everyone thinks are safe after a nervous introduction
Reasons everyone would forgive a weird first hello
Movie scenes everyone would find embarrassing to reenact
Songs everyone would put on a confidence playlist
Group-chat habits everyone wants people to rethink
Low-cost gifts everyone could imagine keeping for years
Ideas everyone would offer for an accidental double date
Moments everyone would prefer a compliment in private
Things everyone would want a wingmate to remember
Fictional places everyone would enjoy visiting on a first date
Kinds of surprise everyone would welcome at a school or community dance
Text messages everyone would read twice before replying
Reasons everyone would rather hear something directly
Details everyone appreciates in a handwritten apology
Party activities everyone prefers over making awkward small talk
Types of joke everyone would save for a second meeting
Ways everyone would try to make time for a friend who is dating
Items everyone would pack on a picnic meant to impress
Questions everyone would politely avoid on a group date
Places everyone thinks deserve a scene in a romantic comedy
Ways everyone could make an approaching shy person feel welcome
Awkward moments everyone agrees an honest laugh could save
Signs everyone recognizes in a terribly forced compliment
Films everyone thinks would make for an unexpectedly good date
Things everyone would do if a friend showed up overdressed
Excuses everyone would accept for a late reply
First impressions everyone thinks can be misleading
Green flags everyone notices in a group chat
Things everyone would like a nervous friend to hear before a big dance
Errands everyone could turn into a fun date
Boundaries everyone would set before someone posts a group photo
Nicknames everyone would only allow in a fictional romance
Details everyone would include in a good date invitation
Ways everyone would support someone confessing a harmless crush
Props everyone would use in a fake dating-profile photo shoot
Little acts of courage everyone admires socially
Reasons everyone would take a break from checking messages
Personal quirks everyone would find charming on a date
Surprise changes everyone would welcome to a boring party
Things everyone would keep out of a love note to a new crush
Songs everyone would dare to sing on a karaoke date
Times everyone agrees a second message is perfectly fine
Things everyone could offer a friend who is third-wheeling
Small manners everyone notices on a first café visit
Distractions everyone would put away during an honest conversation
Things everyone would plan ahead of an outdoor date
Movie romance plots everyone thinks need a better ending
Dating advice everyone thinks sounds worse than it is
Activities everyone thinks bring out real personalities
Ways everyone would recover from calling someone the wrong name
Words everyone would use to describe ideal first-date chemistry
Ways everyone would respond to an awkwardly intense serenade
Clues everyone thinks an outing is meant as a date
Times everyone would want a clear “no thanks” instead of a vague maybe
Shared settings everyone would pick for an imaginary meet-cute
Gestures everyone would use to check in across a noisy room
Things everyone would happily tell a new friend about their hobbies
Unexpected gifts everyone would choose over an enormous teddy bear
Types of compliments everyone could give that have nothing to do with looks
Places everyone would prefer to receive a first awkward apology
Friendly signals everyone understands as an invitation to join a conversation
Ways everyone would handle a crush who moved far away
Dating app features everyone would invent for a movie script
Things everyone would do if a calm dinner date became a surprise party
Topics everyone would avoid discussing in front of an audience
Times everyone would be happy to make the first move socially
Qualities everyone admires in a good dance partner
Messages everyone thinks sound colder than the sender meant
Things everyone believes are sweeter than matching outfits
Date ideas everyone could pull off even during a rainstorm
Ways everyone would introduce a new partner to a shy group
Social-media habits everyone finds awkwardly easy to misread
Things everyone wants friends to keep out of gossip
Icebreakers everyone would choose over “tell us something interesting”
Fictional characters everyone trusts to advise a friend on a crush
Options everyone would offer to someone who wanted a quieter date
Situations everyone would try saying “sorry, let me start again”
Things everyone thinks make a gift too much too soon
Words everyone could use to let down an eager admirer kindly
Places everyone would rather go than sit through a painfully awkward movie
Signs everyone likes about a good friendship after a disagreement
Dreams everyone would share before discussing embarrassing old stories
Specific milestones everyone thinks deserve a friendly congratulatory text
Scenes everyone would include in a comedy about an awkward group dance
`,
      ),
    ],
  },
};

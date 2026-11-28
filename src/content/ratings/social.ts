import type { Entry } from "@/lib/types";
import { socialCards, type SocialBlock } from "@/packs/social/rating-cards";
import type { PublicRating } from "@/lib/ratings";
import { ratedSlugs } from "@/packs/social/rating-support";
import { banks as original } from "@/packs/social/content";

const blocks: SocialBlock[] = [
  { game: "bad-answers-only", rating: "G", lines: `
How do you identify a ripe pear?
Why do we draw lines on maps?
How does a compass find north?
Why does an orchestra need a conductor?
Why do dice have dots?
Why does a waffle have squares?
What do calendar makers do with spare days?
What is a velvet rope for?
How does a paint shop mix a color?
Why do notebooks have margins?
What is luggage insurance for?
Why are paper clips curved?
How do train tracks stay parallel?
Why do roosters crow?
What is the purpose of a colander?
What is an antiques dealer looking for?
Why do architects draw floor plans?
Why are some benches curved?
Why does clay go in a kiln?
Why do books have indexes?
How does a rain gauge work?
How do ducks keep their feathers tidy?
Why is wrapping paper sold in rolls?
Why do towns have welcome signs?
Why do we put buttons on coats?
Why do hikers carry maps?
How do sketch artists measure proportions?
What marks the beginning of a symphony?
Why do audiobooks have chapter breaks?
What does a harbor pilot do?
Why does a carpenter use a spirit level?
What tells an orchard when it is spring?
How does an old telephone ring?
Why do tour buses have big windows?
What is the job of an earthworm?
What makes paint dry?
How does mist form?
What is a newspaper headline meant to do?
Why do architects use scale models?
Why do some buildings have revolving doors?
Why does the moon seem to change shape?
What is a microscope slide for?
Why do stories have chapters?
Why do houses have door mats?
What is a seam ripper used for?
How is a finish line chosen?
How are dictionaries arranged?
Why do shops keep receipts?
What makes a ladder useful?
How do recording studios prevent echoes?
Why do balconies have railings?
How do bike gears change a ride?
Why does a sundial need daylight?
What holds a stone arch together?
What are exhibit numbers for?
What is a cliffhanger supposed to do?
Why do sandwiches get cut in half?
Why do station clocks have large numbers?
Why is a shadow darkest near its object?
How do birds choose where to nest?
` },
  { game: "bad-answers-only", rating: "PG", lines: `
How do you audition for elevator music?
What is a villain's cape used for?
Why do interviews begin with a handshake?
How do judges score synchronized swimming?
How do fashion designers predict trends?
Why is a soufflé supposed to rise?
What is a user manual for?
Why do kitchens need oven mitts?
Why do stadiums have loudspeakers?
What do sprinters do at the starting line?
How does a washing machine choose its cycle?
Why do directors shout cut?
How do alarm clocks know you are asleep?
Why do ships have names?
How do you tell if a dance is a waltz?
Why do stores have automatic doors?
How does a stopwatch work?
Why do secret clubs need passwords?
How do detectives compare fingerprints?
Why do magicians use top hats?
How do you recognize a tragic play?
What is the difference between practice and rehearsal?
Why do parades have floats?
Why does a town need a council?
How do pets learn their own names?
How does a hamster hire an agent?
How do spies exchange secret recipes?
What do shoe sizes measure?
How do snack critics cleanse their palates?
Why do people tap microphones?
How do hotel staff fold towels?
How do robots celebrate finishing a chore?
Why do detectives carry notebooks?
How do foghorns choose their pitch?
What makes a four-leaf clover lucky?
How is a palace cleaned?
Where does cold air go when a fridge opens?
How do golf balls reach the hole?
How does a chair factory test comfort?
How do pet shops choose their music?
Why do invitation envelopes have flaps?
How do public statues stay so still?
What are tweezers really for?
How does a postmark get on a letter?
How do quiz hosts know the answer?
Why do clouds look gray underneath?
How do villains pick a dramatic laugh?
What is the purpose of a silent movie?
How do you polish a trophy?
How do spirits pass through walls?
How do vacuum cleaners navigate corners?
What makes steam flatten fabric?
Why do packages use bubble wrap?
How do farmers sort vegetables by size?
Why do cameras have slow motion?
What does “simmer” mean in a recipe?
Why do raccoons have striped tails?
How do ships use anchors?
What makes cereal stay crunchy?
How does a magician choose an assistant?
Why do houses have gutters?
Why do snails leave trails?
What do caution cones mean?
How does a band choose its name?
What is a ghostwriter's job?
Why do elevators have mirrors?
What is a loyalty card supposed to do?
What is a measuring tape for?
Why do pineapples have rough skin?
Why do secret agents need code names?
Why is ice cream sold in scoops?
How do you register a wish?
How do basketball teams choose mascots?
Why do recipes include preparation time?
How do broadcasters know when to go live?
Why do lecturers use laser pointers?
Why do marching bands keep in step?
What does a receptionist do?
Why do perfume bottles have caps?
Why do forks have several prongs?
How does a thermostat decide when to stop?
What are souvenir snow globes supposed to capture?
What makes a marching band turn a corner?
Why do slippers have soft soles?
How do mushroom spores travel?
Why do classes take attendance?
What does a smoothie need besides fruit?
Why do kings and queens wear crowns?
How do election campaigns get started?
How do pigeons find places to perch?
What is a biscuit tin meant to keep out?
How are noodles supposed to be measured?
Why do stuffed toys have tags?
Why do magazines have covers?
What does diplomatic immunity mean?
Why are leaves different colors?
Why do comic books use speech bubbles?
What is a place setting for?
Why do cafés put names on cups?
Why do winners stand on podiums?
` },
  { game: "bad-answers-only", rating: "PG-13", lines: `
What is the proper way to introduce your crush to a houseplant?
How can you tell if somebody is blushing?
What is a meet-cute actually for?
How does a read receipt know you understood the message?
What is the third wheel on a date supposed to do?
Why do movie couples argue in the rain?
How do you gain instant credibility at a concert?
How does a party host detect awkward silence?
What is the correct number of people for an inside joke?
How do you end a heated argument about a fictional character?
What do you really learn at a school dance?
How many hints equal an actual date invitation?
How do you take a completely spontaneous photo with twelve retakes?
Why do goodbyes take longer in doorways?
What is the emergency procedure for a joke no one reacts to?
How do you tell if a dragon is playing hard to get?
What does a playlist tell you about a new crush?
Why do we practice arguments in the shower?
What makes a rumor travel faster than a calendar invite?
How does one dress for an accidentally romantic bowling night?
What is the internationally recognized signal for “I just forgot your name”?
What is the etiquette for arriving at “whenever” o'clock?
How do you plan a romantic evening inside a laundromat?
How do you warm up before a casual nod at your crush?
What is the polite response to a six-minute voice note?
What does sharing one earbud mean?
How do you reserve a table for “maybe a date”?
Why bring treats to meet a date's dog?
Why might a nervous date need water?
How do you time a cinematic goodbye?
How does a romance writer pick the lead?
Why is speed dating timed?
What is a voice-over supposed to explain?
What does the sparkle emoji mean after “thanks”?
How should you respond to “great eyebrows”?
How do you hide a secret admirer in a group photo?
Why do people research a band before a date?
What makes a kitchen become the unofficial party lounge?
What does “smart casual with a twist” mean?
Who decides which song ends a school dance?
How do you be a gracious loser to your crush?
What is a yearbook quote for?
What does a wing person do when things go well?
Why do movie characters wait until someone is leaving to confess?
Why would a person memorize someone's usual order?
What's really happening while those three dots are blinking?
What is the purpose of a breakup ballad?
How do publicists write an apology statement?
What is the best way to introduce two strangers at a party?
How can one tell whether a smile is an inside joke?
Why do people count minutes between texts?
How many “we should hang outs” make a real plan?
Why does someone check their phone in an awkward pause?
Why do couples share umbrellas in films?
What is a rumor's preferred method of transportation?
What should you say after accidentally waving at the wrong table?
How often should a running joke renew its license?
How do you look fearless while reading a menu you can't pronounce?
Why do people test outfits by sitting down?
How do you RSVP to a plan that might just be flirting?
Why did people invent camera timers?
What is the least romantic way to choose a duet?
Why do group chats need names?
How do you formally apologize for spoiling a show?
What should you do after an embarrassing voice crack?
How do you make a trip for printer ink romantic?
How does one politely disagree about a terrible film?
Why do two people sometimes laugh before the punchline?
How many times can you say “hey, you” in one conversation?
Why do people watch a show they could quote from memory?
What should one do after bumping elbows during a goodbye?
Why do the side characters give romantic advice?
What is the purpose of a “fun fact” in a dating bio?
How do you choose where to sit at a group hangout?
How do you recover when nobody hears your punchline?
Why does a coffee date need chairs?
How do you signal the end of a cheesy pickup line?
How do comedians test a roast joke?
What do travelers mean when they say a seat is saved?
How do friends rescue one another from boring conversations?
Why do romantic comedies involve spilled drinks?
What do online quizzes measure when they ask about weather?
How do people choose a sign-off for an awkward text?
Why do people bring up niche hobbies on dates?
What do you do when the whole room chants for a grand gesture?
What is the ideal final question before a goodbye?
Why do people shuffle positions before group photos?
Who is allowed to approve a new nickname?
Why do flash mobs rehearse?
How does a group decide the official version of a funny story?
What counts as making the first move in a board-game café?
Why are some texts sent as four separate bubbles?
How do you choose a dance move when you don't know the song?
Why do biographies include anecdotes about childhood?
Why do people make each other recommendations?
Why do funny stories get longer every time they're told?
What does “maybe sometime” mean in precise calendar terms?
How should a host recognize excellent small talk?
Why would rival captains shake hands after a match?
How do group-chat analysts interpret a message that just says “sure”?
` },
  { game: "dont-laugh", rating: "G", lines: `
I brought a spare horizon in case this one wrinkles.
The horizon is running five minutes late.
My annual report consists of three pressed leaves.
The triangle has requested a solo career.
My chess coach says my pawns lack ambition.
The crumpets have asked me to mediate.
My calendar is allergic to Wednesdays.
The gift shop's best seller is a souvenir gift shop.
I have been asked to represent beige at the summit.
My ruler measured the meeting and found it too long.
My hiking boots are only booked for matinees.
I alphabetized my paper clips by personality.
The timetable is enjoying a brief creative disagreement.
The sunrise is sponsored by extremely awake pigeons.
The recipe calls for a pinch of polite concern.
This antique was freshly baked in 1893.
The floor plan includes a corridor for wandering thoughts.
I have submitted my feet for scheduled maintenance.
The teapot has a doctorate in pouring.
I have been promoted to Deputy Keeper of Page Four.
The puddle is accepting applications for reflection assistant.
The squirrel has declared this afternoon mostly acorn.
The bow is decorative and also my line manager.
The welcome committee consists of one very optimistic chair.
I am delighted to announce the zipper has agreed to terms.
The garden gnome has requested a shorter commute to the flower bed.
My left mitten says the applause sounds different from inside.
I put a tiny bench by the bird feeder. The reviews say standing room only.
The umbrella and I have agreed to see other weather.
Please take a number. The numbers themselves are being served first.
There's room for one more marshmallow if everyone stops having elbows.
The dragon would like its birthday candles already blown out.
After careful study, I have identified the hole in this doughnut as a window.
The tour ends here, unless anyone would like to see the underside of the rug.
One of these carrots thinks it's the conductor. You can tell by the orchestra.
I tried to iron a map. Now my hometown has excellent roads.
This sock drawer is arranged by which socks seem most likely to enjoy opera.
The clock is running a little fast. We should put a tiny towel at the finish line.
Our castle has a drawbridge and a doodle bridge. Use whichever pencil you like.
An octopus could play four violins, but who would hold the sheet music?
The train to Pillow Fort leaves whenever the blanket gets here.
My toast has entered the art show with a self-portrait in jam.
The mountain sent a postcard. It says the view of us is lovely.
A spoon under the couch is still on the soup team.
I'm taking the stairs one floor at a time. They keep asking for an encore.
Welcome to the museum of yesterday's puddles. Imagine water here.
My pet rock is learning to roll over. We have paused for geological reasons.
The clouds are dressed as sheep. The sheep have declined to comment.
I tied a bell on the broom so the dust can get a fair head start.
Penguin formalwear is surprisingly difficult to dress up.
The echo in this cave has asked for a writing credit.
All pillows must pass the final exam: one extremely sleepy forehead.
We made a snowman a scarf and he stood very still for the fitting.
The pancake on the ceiling has chosen a career in astronomy.
Our robot vacuum has spent eight weeks studying one chair leg.
There is no wrong way to juggle one imaginary orange.
I brought the whole alphabet on holiday. Q packed the most luggage.
The grass is waving. Please wave back before it gets awkward for the lawn.
Today’s forecast is clouds with a small chance of someone finding my hat.
We measured the kitchen in spaghetti. It is exactly seven dinners wide.
The library ladder has read every top shelf and absolutely none of the middle ones.
The scarecrow is outstanding in its pajamas on weekends.
A second moon would be nice, but where would we put it during the day?
The submarine band has canceled its open-air concert.
Our cardboard rocket has cleared every safety check except the cat.
These shoes are waterproof, but so far neither has learned to swim.
The goldfish has seen your bubble demonstration and has some notes.
This pencil's autobiography gets shorter every time it writes another chapter.
The squirrel buried its calendar. Spring will now be a surprise.
Nobody panic. The tiny door in the tree is clearly for tiny deliveries.
The teddy bear would like a window seat facing the other teddy bears.
Our sandwich flag is at half crust today.
The royal chef has served alphabet soup in alphabetical order.
I named my shadow Cricket. It takes all the same shortcuts I do.
The pickle jar is full. Its swimming lessons are going extremely well.
We have enough cardboard boxes to build a second, smaller Tuesday.
At the snail parade there is plenty of time to watch individual floats.
I wear these binoculars so the horizon knows I'm interested.
The moon forgot its lunch. That explains the bite out of the sky.
You may use the department's emergency kazoo, but please sign it back in.
` },
  { game: "dont-laugh", rating: "PG", lines: `
Please excuse the trumpet; it is learning indoor voice.
My evil lair is above a very nice yarn shop.
My greatest weakness is that I care too deeply about toast.
My medal is currently resting between appointments.
The waistcoat has been cast as itself.
Our tasting menu begins with a portrait of an olive.
Please assemble the table before teaching it manners.
Our disaster drill covers the possibility of lukewarm custard.
Please stand for the entrance of the assistant sandwich.
I peaked during the pencil-sharpening warm-up.
The kettle denies all allegations of excessive steaming.
My action double handles all scenes involving soup.
My timetable has requested a more supportive working environment.
I have been legally advised to stop naming the spoons.
I am tap-dancing internally due to budget constraints.
Our office goblin has eaten the office goblin policy.
This league has zero tolerance for unsportsmanlike folding.
The password department regrets to announce that it is locked out.
This detective agency bills by the eyebrow raise.
My glamorous assistant is attending a more glamorous appointment.
Somewhere a violin is practicing for my next inconvenience.
The embroidery semifinal has been suspended for excessive excitement.
Give me a minute; my cheering hat is at the cleaner.
The council has voted six to one against more voting.
We are proud to name this year's employee of the month: the spare cat.
I rehearsed a casual hello and accidentally performed the director's cut.
My screen time report arrived with a small folding chair and a concerned expression.
When I said I was a morning person, I meant I can identify a morning in a lineup.
The person I waved at was behind a window. The person in the window was me.
I keep a spare opinion for meetings that run out early.
A pigeon beat me up the station stairs by using the handrail as a runway.
I wore my best jacket to the supermarket. The frozen peas noticed nothing.
I returned the microphone with a small dent in my confidence.
Our group project assigned me emotional support for the spreadsheet.
My bag contains three pens and a fourth pen that belongs to everyone I've ever met.
I wouldn't call that dancing. I was untangling a song with my knees.
The elevator opened twice because my goodbye needed a second draft.
I followed a cooking tutorial so closely my dinner now has subtitles.
I pronounced the café menu item correctly. Sadly, it was the Wi-Fi password.
Someone said, “Make yourself at home,” so I stood in the kitchen wondering why I'd gone there.
The automatic door and I spent a difficult afternoon establishing who goes first.
Please hold all questions until I've worked out what my presentation was about.
One trip from the car is a mindset. The bruised bananas knew the risks.
I finished a crossword in ink. My pen and I are no longer speaking.
Our pub quiz team had two captains and absolutely no information about rivers.
My best impression is of somebody who has definitely seen the film you mean.
I would explain how I lost at solitaire, but my opponent deserves some privacy.
They asked me to bring a side dish. I brought pasta with a strong left profile.
The confidence in my karaoke introduction was never seen again.
I can absolutely keep a plant alive if the plant meets me halfway.
My notebook says “important idea” and then a very detailed picture of a boot.
On the bright side, I spent the whole tutorial sitting in the correct online meeting.
I have the kind of balance that makes carrying soup feel like a live broadcast.
I took a personality quiz. Apparently I am most like a kettle that has just been unplugged.
The lunch bag marked Emergency Salad contained exactly the disappointment you'd expect.
My aunt's recipe calls for a pinch. Judging by the result, her fingers are enormous.
I put a reminder in my phone to look at my reminders. The system is almost complete.
The bowling shoes were ready for a level of athleticism I hadn't brought.
I'm the designated navigator because I say “interesting” whenever we miss an exit.
At the office bake sale, my cookies raised more questions than money.
I began a slow clap before the speech was over. It is still slow.
My headphones paired with the living room speaker. The family has now met my workout playlist.
The entire first aid course went well apart from the bandage currently wearing my watch.
I pushed a door very politely for so long that pulling felt like giving up.
The shortest route to my lost glasses is usually through someone's very patient face.
I ordered my usual. The barista said it was lovely to meet me.
Apparently “business casual” doesn't describe a person eating crackers over the sink.
There is a second version of the group photo where my sneeze has its own spotlight.
My bicycle bell sounds less like a warning and more like a tiny apology.
As leader of the walking group, I have discovered a bold new cul-de-sac.
The presentation remote worked perfectly after I stopped pointing the television remote at the slides.
I saved the good wrapping paper for a special occasion and somehow it outlasted the gift.
My calendar has a whole afternoon blocked for finding out which app made that noise.
If anyone needs a bookmark, I have seven books currently serving as one.
The shop mannequin was an excellent listener until I got to the part about directions.
I gave the bus driver my library card. In my defense, I was carrying a very long story.
My voice cracked on “Good evening,” giving the room both greetings at once.
The instruction manual says two people. I used one person and a very judgmental cushion.
I left the restaurant carrying the table's salt shaker and none of my leftovers.
That wasn't an awkward pause. My personality was installing an update.
For dramatic effect, I've left this sticker on my shirt showing everyone the size of my optimism.
My new hobby is collecting hobbies. The cupboard is the only athlete in the family.
I chose the quietest crisp in the bag. It gave the speech of its life.
Our committee has decided to circle back as soon as someone finds the original circle.
The fancy napkin was for my lap. The bread basket now has a lovely hat.
I own a flute and several neighbors who are learning patience.
The person at the checkout wished me a nice weekend. I replied with my postal code.
My attempt at meal prep produced five separate lunches consisting entirely of grated cheese.
This chair only squeaks during serious announcements, so I have promoted it to deputy announcer.
I'm saving the last spoonful of dessert for a more deserving version of myself.
The captain said to follow my heart. My heart led the team back to the snack table.
I changed lanes at the swimming pool and accidentally joined a lesson about starfish.
My fancy water bottle has hourly encouragements. At lunchtime it said we should talk.
I'm a regular at the gym's vending machine. The treadmill and I are acquaintances.
My icebreaker was so detailed the ice had time to apply for planning permission.
The oven timer went off while I was rehearsing how casually I'd serve dinner.
I bought a fancier notebook to improve my handwriting. It now contains expensive scribbles.
My glasses fogged up at the dramatic entrance, so I greeted a coat stand with feeling.
The bookmark fell out. From now on this book is a choose-your-own starting place.
A selfie timer gives you ten seconds to forget every natural thing you've ever done with your arms.
` },
  { game: "dont-laugh", rating: "PG-13", lines: `
I am approaching this introduction with the confidence of a broken folding chair.
I have prepared a tasteful faint for my first sincere compliment.
If that was flirting, please rerun the tutorial.
Our punctuation consultant says this comma needs time alone.
My official role is Head of Noticing This Is Definitely a Date.
We met cute but our scheduling software remains incompatible.
I knew this band before they learned each other's names.
This is my formal notice that I have arrived fashionably anxious.
The friendship committee has approved our first mildly inconvenient favor.
I am prepared to die on this hill after checking train times home.
My younger self would be scandalized by my extremely practical shoes.
I brought flash cards in case spontaneous chemistry gets difficult.
I spent an hour selecting this expression of effortless indifference.
I have already said goodbye twice and legally must keep walking.
I regret to inform the group that my joke requires footnotes.
My type is fictional people with excellent coats and unresolved plotlines.
Emotionally, I am somewhere between the bass solo and the unnecessary key change.
My apology has been edited to remove four completely unnecessary plot twists.
I cannot confirm whether I am secretly three short stories in a trench coat.
I was going for mysterious; I landed at tourist with a bus pass.
I am a smooth operator currently experiencing scheduled maintenance.
I have consulted the social rulebook and the page is just a shrug.
My love language is having a backup route when the train is canceled.
My bravery is currently buffering at one raised eyebrow per second.
Our awkward silence has just qualified for a frequent-flyer upgrade.
I said “cool” to my crush in the calm, measured tone of a fire alarm.
We have entered the stage of flirting where both people suddenly care about the weather.
My carefully mysterious profile picture has a shopping list reflected in the sunglasses.
The group chat awarded my reply four flames and a mandatory rewrite.
I liked one photo by accident and immediately became an expert in airplane mode.
My date asked for my type. Apparently “larger than twelve point” was the wrong kind of answer.
On the way to the dance, the hairspray achieved structural independence.
I crossed the room to say something charming. The room got an excellent demonstration of walking.
My soft launch contained a sleeve, half a pizza, and an investigation board run by my cousins.
If leaving people on read were an Olympic event, I'd still be drafting my acceptance speech.
I tried to lean casually against a sliding door. It pursued other opportunities.
The playlist was meant to express my feelings. Track three is a podcast about grout.
Our first kiss would have been cinematic if the motion-sensor lights hadn't clocked out.
I wanted butterflies in my stomach. Instead I got one anxious moth with a clipboard.
My secret admirer and the pizza delivery tracker have suspiciously similar notification sounds.
I wrote “you too” on a birthday card. The feelings are real; the timeline needs work.
Nothing says spontaneous romance like the seventeen rehearsals I scheduled for it.
I waved goodbye to my date and then walked beside them for another six blocks.
The breakup playlist has an upbeat section specifically for when the washing machine finishes.
My crush borrowed my hoodie. The return policy is currently theoretical.
I've spent ten minutes deciding between a full stop and an exclamation mark. Diplomats have gone home.
I tried the aloof look. The photographer asked if I was waiting for a bus.
Our “just friends” photo has been entered into evidence by three separate aunties.
A reliable sign of chemistry is both people apologizing to the same café chair.
I accidentally sent the screenshot to the person in the screenshot. The documentary can end here.
The love note was folded into a swan. Its handwriting was more of a goose.
My knees had a totally different plan for that slow dance.
I told the barber I had a date. My hair now has a bolder personality than I do.
I laughed at their joke so early I am now responsible for finishing it.
Everyone says love is blind, but mine keeps noticing the typing indicator.
My wingman introduced me as “very available,” like a budget hotel room.
The mysterious stranger from the party was me in somebody else's blurry group selfie.
If sarcasm could fix a crush, I'd already be emotionally qualified to run a hardware store.
We exchanged numbers and accidentally gave both contacts the name Maybe.
Our compatibility quiz gave us ninety percent. The other ten percent was a detailed dispute about olives.
I practiced making eye contact with a poster. The poster has asked for some space.
The entire hallway went silent just as I said, “Do you think they like me or just my charger?”
I can share fries with someone I like. Nobody mentioned sharing the little crunchy ones.
The dramatic exit was going beautifully until I remembered my second shoe.
I'm emotionally available between homework and figuring out why the printer hates me.
The notification said they were thinking of me. It was a language-learning app with excellent timing.
My flirting style is describing the bus schedule until the universe steps in.
We have matching friendship bracelets and completely different accounts of how casual this is.
I baked heart-shaped biscuits. The oven made them look like anatomical diagrams from another planet.
I called them “mate” at the end of the date. Our relationship has joined a cricket team.
My romantic poem rhymed “you” with “menu.” At least the restaurant felt seen.
The crush is mutual. Unfortunately, so is our decision to act exceptionally normal about it.
I put on a sad song for the bus ride home. The bus driver turned up an ad for discount blinds.
Our hands touched reaching for the popcorn. I have filed the incident under both romance and snacks.
The jacket I borrowed from my date fits perfectly over my twelve layers of overthinking.
I knew the outfit was too much when the mirror asked where we were going.
I posted a cryptic lyric from a song I made up. Now people want concert tickets.
My friend promised to play it cool and immediately introduced us using full government names.
I spent half the party avoiding my ex and the other half discovering they hadn't actually come.
At the open mic, the love poem received polite applause and a request for better Wi-Fi.
My date liked my sense of humor right up until I explained the joke's supply chain.
Our duet wasn't off-key. It was two people keeping their musical options open.
The dress code was “effortless.” I have a spreadsheet proving how hard I worked.
I wore a lucky bracelet to the dance. It got more compliments than the rest of the operation.
The plot twist nobody ordered: I answered my crush's call in my customer-service voice.
My best pickup line remains “I think that might be your backpack.” It works exclusively on backpacks.
I was going for windswept romance. I arrived looking like I'd argued with a leaf blower.
The relationship status is complicated because the two witnesses disagree about whether that was a date.
A read receipt is a very small rectangle with an unreasonable amount of dramatic training.
My friends call it “putting yourself out there.” I call it standing by the punch bowl with a rehearsed anecdote.
I borrowed a pen from my crush and gave it back with a tiny, completely unnecessary bow.
There were sparks on our first date. The arcade's air hockey table has since been repaired.
I sent “sweet dreams” at three in the afternoon. Nobody can say I didn't plan ahead.
The party photographer captured my good side negotiating with my bad timing.
We agreed to keep things casual, then spent forty minutes agreeing what casual meant.
My cool sunglasses slid down my face during the exact beat I had reserved for the wink.
At prom I requested a slow song. The DJ gave me something about building a shed.
I have a folder of flattering selfies and one incredibly honest photo taken by my little brother.
The thrilling new development is that they called me “you,” a title we all agree is technically meaningful.
I've decided to follow my heart, pending approval from the group chat and one increasingly tired cousin.
` },
  { game: "finish-the-sentence", rating: "G", lines: `
The new bridge is only open to…
In the pocket of the old apron I found…
Nobody expected the new town flag to feature…
When the curtain went up, the orchestra…
I knew this board game was unusual when…
The baker's secret ingredient turned out to be…
Next month will now include…
The guidebook gave this staircase five stars for…
The paint sample looked completely different beside…
The most surprising tool in the inventor's drawer was…
The customs officer had never seen a suitcase full of…
Every time I open the kitchen drawer…
The train won't leave until everyone…
The dawn chorus added a surprising new member when…
You know the soup is finished when…
The treasure wasn't gold at all; it was…
According to the blueprint, the secret room contains…
Halfway along the trail a sign promised…
The pottery class's final project had to hold…
My favorite chapter began with a warning about…
Halfway through the rainy-day concert…
The ducks filed a formal complaint about…
The gift tag didn't have a name, just…
The first rule at our new community club is…
The tailor's measuring tape kept returning the result…
At the end of our imaginary walking tour…
The portrait looked perfect except for…
The conductor raised a spoon and…
The narrator politely refused to pronounce…
A tiny flag at the top of the mast said…
I knew the shelf was perfectly straight because…
The apple orchard's oddest rule forbids…
The invention won second prize for…
The city tour took a surprise detour through…
The gardener's first customer was a…
The art teacher called this new color…
The fog lifted just enough to show…
In other neighborhood news, the hedges…
The scale model had one full-size…
The welcome mat was printed with the words…
The invitation to the moon-viewing party specified…
Under the magnifier I suddenly noticed…
The only obstacle between us and our goal was…
The guest book had an extra column for…
The repair shop accepted everything except…
The judges declared a three-way tie between…
The dictionary opened itself to a word meaning…
The shop's return policy had one exception for…
The sign on the treehouse hatch read…
Inside the time capsule, a tiny speaker played…
Our balcony came with a view and a very opinionated…
My bicycle's postcard came from…
The clock's thirteenth hour was reserved for…
We finished the bridge just in time for…
Visitors to the museum of almost-finished things must…
The chapter ended just as the door…
The lunchbox had a hidden compartment containing…
The late train apologized by arriving with…
At noon our shadows voted to…
The first robin arrived carrying…
The second time we visited, someone had added…
The island fits inside a teacup except at…
Every ticket on the tiny railway comes with…
The web designer's latest client was…
The bookseller put one strange object in the window…
When I finally opened the box marked For Later…
To find the middle of the hedge maze, listen for…
The smallest building in the model village housed…
Our first three attempts all looked like…
Our beekeeping lesson began with an introduction to…
The percussion section brought one unusual instrument made from…
The festival's grand finale features a parade of…
I was ready for my new hobby until the manual requested…
From the audience, the painted door looked like…
The wildlife photographer's finest picture turned out to show…
The beginner's guide skipped straight to the chapter on…
The page with the red bookmark had a note saying…
The soup competition introduced a new prize for…
Our lantern rose just high enough to reveal…
Before our first meeting, the curiosity club asked everyone to bring…
` },
  { game: "finish-the-sentence", rating: "PG", lines: `
The backup doorbell only rings if…
My evil plan has one tiny flaw involving…
My résumé lists a black belt in…
The winner can't attend because…
Nobody expected the winter collection to include…
The chef refuses to serve anything that…
Step one went well, but step two required…
My new emergency kit contains only…
Ladies and gentlemen, please welcome the world's first…
The training montage was going well until…
The fridge agreed to a truce provided that…
The studio loved the script but insisted on adding…
I'm sorry I'm late; the bus was held up by…
Our canoe won the race despite being called…
The dance instructor's one rule was never…
The dragon's performance review praised its…
I knew the competition was serious when the referee…
The password was so long that…
The clues all pointed to someone wearing…
For my final trick, I will attempt to…
I can forgive almost anything except a sandwich that…
At the annual hobby show I entered…
The parade marshal had to stop the march because…
Our first act as tiny-town mayor will be…
The pet translator only had one setting, called…
Our new drama coach keeps storing scripts in…
Agent Crumb, your mission is to recover…
The shoe shop's strict dress code requires…
The secret tasting menu began with…
My speech was interrupted by an urgent message from…
The towel animal looked suspiciously like…
Our robot feels most fulfilled when…
The detective dusted the crumbs for traces of…
We agreed to replace all doorbells with…
I knew my lucky socks were working when…
The palace announced a shortage of ceremonial…
The dairy shelf predicted a slight chance of…
The referee disqualified the decorative windmill for…
After three hours of debate the chairs decided to…
Today's guest is the local goldfish, an expert in…
The invitation arrived slightly damp and covered in…
The statue's day off began with…
The giant put on reading glasses to locate…
The postcard's entire message consisted of…
Our final quiz question is worth one point and…
The raincloud demanded a dressing room with…
The villain's assistant misplaced the only copy of…
The first rule of our silent snack club is…
Awarded for services to the noble art of…
Our ghost tour included a surprise stop at…
My tidying strategy worked perfectly until I found…
For my next ironing stunt I will need…
We thought it was a normal delivery until it…
The turnip arrived wearing nothing but…
The highlight reel featured eleven seconds of…
The sequel to Attack of the Soup features…
My lawyer, a very composed raccoon, advises…
The captain announced we would set sail as soon as…
The mascot on the box promised increased…
The wand works fine except every third spell produces…
The official report called the building structurally sound but…
The athlete claimed a personal best of three inches per…
Caution: this floor may become unexpectedly…
The condiment band's debut album was called…
My autobiography's longest chapter is devoted to…
On floor four, the elevator politely requested…
Our ten-thousandth customer received a lifetime supply of…
The wizard accidentally summoned thirty centimeters of…
The fruit bowl agreed never to speak of…
Agent Mildly Inconvenient specializes in…
The judges praised the scoop's structure but questioned its…
Your wish has been approved pending documentation of…
The mascot was retired after an incident involving…
Prep time: five minutes, plus three hours for…
Reporting live from inside the toy chest, where…
Please direct your attention to my very large diagram of…
The stationary parade finally began moving when…
Please hold while I transfer you to the department of…
The alien's disguise was perfect except for a faint smell of…
Before the fork discovered its destiny, it was just…
The washing machine's auto-reply says…
My souvenir came with a certificate promising…
The band marched proudly into the waiting room and…
The footwear committee regrets to announce…
In five years, this mushroom hopes to become…
Homework: bring a ruler and one example of…
This blender has three speeds: low, high, and…
Heavy is the head that must balance…
As your first vegetable mayor I will repeal…
Our city's five-star pigeon review mentioned…
The biscuit guard's official password was…
Our new noodle is exactly the length of…
The souvenir toy made a sound remarkably like…
This month's centerfold is an unusually photogenic…
Peace talks broke down over ownership of the…
The leaves agreed to change color if we promised…
Behold, my carefully cataloged collection of…
The teaspoons have formally declined to sit beside…
I ordered the usual but apparently my usual is…
Crossing the finish line, I proudly shouted…
` },
  { game: "finish-the-sentence", rating: "PG-13", lines: `
My first impression would have gone better if my shoes hadn't…
The nicest thing someone could say about my terrible haircut is…
I knew they were flirting when they complimented my…
The group chat hired a translator after someone typed…
The third wheel saved the date by bringing…
Our dramatic reunion was interrupted by a voice announcing…
I lost all my cool points the moment I admitted…
The invitation said “casual,” so naturally I wore…
Nobody understood our inside joke until the surprise appearance of…
My debate opponent won me over with just one sentence about…
At the reunion, nobody could believe I was once voted most likely to…
The date was going smoothly until the menu offered…
My candid photo required a crew of…
Our goodbye lasted so long the café started serving…
The group chat went quiet the moment someone posted…
My fictional crush lost all their charm when they began collecting…
The playlist said “mysterious,” but track four was…
I rehearsed a perfect comeback but accidentally said…
I heard the new celebrity guest refuses to travel without…
The dress code simply said “dress as your most chaotic…”
I found my confidence hiding behind…
The unspoken rule of this party, apparently, was…
My budget romance novel is called Love in the Time of…
The grand leap of faith turned out to involve only…
I knew we'd become close when silence started sounding like…
The playlist wasn't subtle; it opened with…
The staff knew it was a date before us because…
Their dog approved of me only after…
My first-date speech was going fine until I called myself…
The bus arrived just as I was about to confess…
Chapter one introduced a handsome stranger with a mysterious…
The bell rang just as my date began explaining…
My inner narrator whispered “be normal,” so naturally I…
My carefully casual message was undermined by…
I thought it was a normal compliment until they mentioned…
The anonymous note was signed only with…
I knew my pretend fan credentials were shaky when…
I was hiding beside the snacks when someone asked…
The invite said “look effortless,” so I spent…
This year's prom theme was changed at the last minute to…
I tried to lose gracefully, but the trophy said…
My yearbook photo should have carried the caption…
Our wing-person code phrase for “abort mission” was…
I made it to the gate just in time to tell them…
I remembered every detail except their…
The dots disappeared and the only thing they sent was…
Track seven goes from heartbreak to…
Sources deny that I intentionally…
I introduced them using the only thing I knew they shared:…
The room went suspiciously quiet when both of us said…
I waited exactly twenty-three minutes so it would look like…
The plan finally became official when somebody sent…
I escaped to the balcony for a minute and discovered…
The umbrella was supposed to bring us closer, but instead…
I found out the secret had escaped when even the…
After my third failed goodbye I decided to…
The inside joke finally needed an instruction manual when…
My cool facade lasted until the menu offered…
I called it fashion; my friend called it…
Under “bring a friend,” the invitation had handwritten…
The selfie would have looked effortless if not for the reflection of…
Our accidental love duet sounded more like…
We renamed the chat for legal reasons after…
My apology tour begins Friday at the scene of…
I coughed once and announced it was simply…
The hardware store date ended with us comparing…
Our review of the movie lasted longer than…
I knew we'd get along when neither of us could finish…
I tried to avoid forgetting their name by calling them…
I said I'd only seen it once; then I accidentally recited…
Our second meeting was easier once we agreed to ban…
The series finale gave us friendship, closure, and a completely unnecessary…
My fun fact sounded less fun once I had to explain…
I saved the seat with the only thing I had:…
I tried the punchline again, this time addressed to…
Our sixteen-minute coffee plan somehow turned into…
My flirting coach has one rule: never begin a compliment with…
The roast ended the instant the host accidentally complimented…
I tried to look casual on the bus by reading…
Our emergency topic-change signal is a quiet mention of…
I offered a napkin and accidentally handed over…
My quiz result described me as emotionally similar to…
I finished with “cheers” and immediately felt like…
I promised to keep it brief, then produced a diagram of…
The audience waited for my answer; I asked for…
I meant to say “nice meeting you” but what came out was…
The picture gave us away because both of us were looking at…
The nickname stuck after I accidentally signed my homework…
The flash mob lost the music but made up for it with…
According to the official version I heroically…
Technically I made the first move when I handed them…
My spoken-word piece is titled “Seen at 9:07, Followed by…”
My signature move was mistaken for a public request to…
The unauthorized biography devotes two chapters to my…
Their recommendation seemed normal until the disclaimer mentioned…
The original story had no props, but in this version there are…
We finally escaped the talking stage by agreeing on…
Best Supporting Friend goes to the person who remembered…
We called a truce when we discovered we both hated…
The committee examined the screenshot and unanimously concluded…
` },
  { game: "hot-seat", rating: "G", lines: `
Where would you put a reading bench?
Who would enjoy the souvenir you would design?
What would you teach a visitor from a city without trees?
What instrument would you play in a tiny orchestra?
Which game would you play with a very patient giant?
What made-up pastry should appear in every station café?
Which season would you like to visit on a different continent?
What room would you add to every museum?
What color would your hometown's welcome sign be?
What household object would make a fine sculpture?
Which thing would you unpack first in a cabin?
Which drawer would you like a magician to organize?
If a station bench could remember one story, what would it be?
What animal should announce the beginning of each season?
Which ingredient would you put on a stamp?
What would you put in a bottle for someone to find in a century?
What would you tile the floor of a new library with?
Which landmark would you use to mark the halfway point of a trail?
Which craft would you try with an unlimited supply of clay?
Where would you hide a tiny free library?
What kind of shelter would you design for cats caught outside?
What question would you ask someone who looks after zoo animals?
What family tradition would be fun to share with visitors?
What would you put on a public noticeboard to brighten a day?
What would you call an award for people who fix small problems?
Name a town you'd explore on foot.
What belongs on the cover of your sketchbook?
Which instrument should announce the sunrise?
Who would read your dream audiobook?
How would you spend a free hour at a harbor?
Which tool belongs in a pocket workshop?
Choose a fruit to represent your town.
What invention should have a smaller, quieter version?
What's an ideal afternoon for a visiting cousin?
Design a garden for an animal of your choice.
Which color belongs on every paint palette?
What weather makes your hometown look its best?
What would you put in a tiny neighborhood newspaper?
Which thing would you like to build to scale?
Which shape says welcome?
What would you serve at a moon-viewing party?
What's the best object to look at through a magnifier?
Choose a setting for a story with no villains.
Which habit makes a visitor feel at home?
What makes an object worth repairing?
Which event should be part of a neighborhood field day?
What word deserves a picture beside it in the dictionary?
Which kind of shop would you run for a morning?
What does a great treehouse need besides a tree?
Which ordinary sound would you record for a time capsule?
What would a friendly guest see from your imaginary balcony?
What might a letter from an old bicycle say?
Which animal would make an amusing clock face?
What makes something fun to build with a friend?
Name an imaginary museum department.
What is your favorite part of a long story?
What change would make a lunch break excellent?
Which plant belongs outside a little train station?
What game could be played with shadows?
What would your ideal first day of spring include?
What do you enjoy about seeing the same place twice?
What name would you give a miniature island?
Who would you make the first passenger on your tiny railway?
What would an imaginary spider put on its business card?
Which kind of window should a bookshop have?
What would you keep in a box labeled For Later?
Choose a landmark made entirely of plants.
Which tiny building would you put in a model village?
What gets more interesting when everyone tries a different method?
What would you like a beekeeper to show you?
What should a children's orchestra play first?
What tradition would you borrow from a fictional village?
What object would you choose to explain your hobby?
What would you enjoy about painting a backdrop?
What kind of camera would you lend to a squirrel?
What makes a useful guide for beginners?
What's a delightful thing to find in a borrowed book?
Which dish deserves the biggest serving spoon?
Where would you hang an enormous paper lantern?
Choose a motto for a club devoted to curiosity.
` },
  { game: "hot-seat", rating: "PG", lines: `
What's the most useless sound effect for a toaster?
What is your least intimidating villain name?
What job title would you invent for your laziest afternoon?
What would you look like carved into a trophy?
Which accessory would make an ordinary errand look heroic?
What snack would be hardest to eat with dignity?
What instruction would improve the back of a cereal box?
Which tiny mishap needs its own emergency committee?
What's the least impressive feat you could announce proudly?
What event should competitive overthinkers train for?
Which household appliance has the strongest main-character energy?
What genre should the next film about a lawn mower be?
How would you excuse a penguin who missed tap practice?
What would be the worst name for a prize racehorse?
What would your invisible audience applaud you for?
What would a dragon do badly on its first day in retail?
What household chore should have a league table?
What term would be fun to use as a very solemn password?
What would be the title of your child's-drawing detective agency?
Which talent would you invent for a nervous garden gnome?
What's a situation where sighing should earn a point?
Which fad would be easiest to explain to a time traveler?
Which object on your desk deserves a small parade?
What would you outlaw for one afternoon in a purely imaginary town?
What item would a cat deliberately put on a dog's wish list?
What should a hamster charge for acting lessons?
Name the least glamorous spy gadget.
Which shoe looks most capable of giving advice?
What title belongs on your snack menu?
What would you do with a three-inch podium?
Which object would you least like to debate?
How would a nervous robot say goodbye?
Which sandwich would survive as a detective?
What's an unlikely use for an air horn?
What should our official bad-luck charm be?
What noise should a royal blanket make?
Who should narrate the weather inside a fridge?
What sport would benefit from commentary in whispers?
Which chair belongs at the head of a chair meeting?
What would your pet complain about on a podcast?
What's the worst animal for delivering invitations?
Which trap would catch a bored statue?
What would be the smallest item in a giant's toolbox?
What world's record could a postcard hold?
Which object would be the best game-show buzzer?
What would a grumpy cloud write in its diary?
What should a shy villain call their lair?
Which food deserves a warning about crunch volume?
Where would you put a tiny brass plaque in your home?
What would a ghost put in a packed lunch?
What will be your signature move in competitive tidying?
Name a fictional extreme ironing trick.
Which tiny task could use a detective soundtrack?
Which accessory belongs on a fashionable turnip?
What's your most impressive slow-motion skill?
Who would you cast as the villain in a film about soup?
Which animal would excel at giving a suspicious apology?
What household object would you promote to captain?
What would make a strange brand of breakfast cereal?
What should the last word in a silly spell be?
Pick a building that deserves googly eyes.
What would an overconfident snail's catchphrase be?
What is the funniest polite thing to put on a warning sign?
Which condiment is most likely to start a band?
What would the title of your invisible autobiography be?
Pick an animal for an underground elevator orchestra.
What's a shop you would visit for the name alone?
Which tool would serve as the worst magic wand?
Which fruit would you trust to keep a secret?
What is a useless skill for a secret agent?
Who should judge an ice-cream-tasting final?
Name the first department in a bureaucratic fairy kingdom.
What mascot would help a dull afternoon go faster?
What belongs in a cookbook for very impatient giants?
Name a toy that would be an awful weather reporter.
Which prop could make a speech instantly less serious?
What would you call a parade that never moves?
Who needs a tiny business card?
What scent should an alien use to disguise itself?
What object deserves an extremely dramatic origin story?
Name a pretend day off for your most tired appliance.
Which seaside souvenir looks most suspicious?
What would the slogan of a shy marching band be?
Who should teach sock etiquette?
What would a mushroom say in a job interview?
Which imaginary class would have the funniest homework?
Which kitchen appliance looks ready to overpromise?
What would your emergency party hat be shaped like?
Which vegetable should run for mayor?
What award would a pigeon give a city?
Who would you choose to guard the last biscuit?
What ridiculous flavor would you submit to a noodle shop?
What deserves a souvenir plush toy?
Which item should have its own fan magazine?
What would be your opening move in a pillow diplomacy summit?
What season needs a more dramatic entrance?
What would your harmless arch-nemesis collect?
What kind of souvenir spoon would win an argument?
What's the most confusing name for a dog café?
What should the group use as an imaginary finish-line ribbon?
` },
  { game: "hot-seat", rating: "PG-13", lines: `
Which opening line would make you laugh in a good way?
What compliment would surprise you more than “you look nice”?
What would be the least romantic place for a dramatic confession?
Which single emoji would you ban from a breakup text?
What is a believable cover story for leaving two friends to talk?
What scene would end every bad dating show immediately?
What hobby would make someone seem cool until they explained it for an hour?
What's a perfectly good reason to leave a party early?
Which two fictional rivals could become excellent friends?
What rivalry would be funnier if the rivals had to swap talents?
What advice would you yell from the audience at your own coming-of-age film?
What tiny detail can rescue an otherwise awkward hangout?
What would your worst possible personal slogan be?
What is the funniest way a conversation can outlive its topic?
What would a tiny flag for your ideal group chat look like?
What would be the worst green flag to put on a dating profile?
What would be the title of a song about your least romantic errand?
Which petty argument should have a referee with a whistle?
What piece of obviously fake celebrity gossip would you put in a fantasy paper?
Which look would make a villain seem unexpectedly approachable?
Which tiny signal of nervousness is unfairly endearing?
What phrase should get translated into plain language on invitations?
What extremely ordinary location would make an unexpectedly sweet photo?
What would you call the moment just before someone takes a social risk?
What tiny gesture should count as a standing invitation to talk?
Which song would make you suspicious if somebody dedicated it to you?
What's the worst fictional place for an accidental first date?
What would your crush's pet notice about your flirting?
Choose your most harmless first-date confession.
What tiny gesture makes you feel like you're in a film?
What was the least useful dating advice in a fictional story?
What question would make speed dating actually interesting?
Who would play your awkward inner monologue?
What is a totally innocent text that somehow reads as flirty?
Which compliment would be suspiciously specific for a first meeting?
What is a funny reason to keep a crush secret?
What hobby would you fake knowing about for exactly five minutes?
What gets you out of your head during a party?
What's the most confusing thing to put on a party invitation?
Which fictional school club would win the prom-planning argument?
What event could make a rival suddenly seem charming?
What photo would convince someone your life was a comedy?
Which friend skill should be on a report card?
How should a romantic comedy apologize for its worst cliché?
What is the least useful thing to notice about a crush?
How would you explain online flirting to a time traveler?
Which album cover would fit your most dramatic mood?
What harmless scandal would follow a celebrity version of you?
Which social shortcut feels like cheating in a good way?
What small sign suggests two people have been texting all week?
Which outdated bit of flirting etiquette would you abolish?
When would you rather have a friend ask directly?
Name a socially acceptable excuse for needing a quiet minute.
Which romantic gesture only works in the right weather?
What is the most chaotic way to learn someone has a crush on you?
What would you put on an awkward-moment bingo card?
Which tiny sign says it is time to retire a group joke?
What would make an imaginary rival look instantly less intimidating?
What makes an outfit feel like a costume in a good way?
Which invitation would be more terrifying if it arrived on fancy paper?
What's one thing that instantly dates an old selfie?
What makes somebody an ideal karaoke duet partner?
Which social rule changes completely between friend groups?
What would the title of your pop-star apology tour be?
What do you wish somebody had said during a cringeworthy moment?
What boring chore would make a strangely good fictional date?
Which movie would make a hilariously bad first-date choice?
What question would reveal whether someone gets your humor?
What's the best way to admit you forgot a name?
What's a rewatch that would reveal too much about your dramatic side?
What's an optimistic sign after an awkward date?
Which fictional couple should stay friends?
What should an official crush application ask first?
What moment deserves dramatic lighting in an otherwise ordinary day?
What do you want your friends to do after you tell a risky joke?
What does a very low-pressure date sound like?
What fictional object could act as your flirting coach?
What's the difference between friendly teasing and a little too much?
What would be your victory song for surviving an awkward bus ride?
What's a subtle signal that a friend has your back?
What flirtatious misunderstanding belongs in a comic strip?
Which made-up personality quiz would you actually take?
How would a fictional ex describe your texting style?
Which first-date topic would you happily talk about for an hour?
What romantic gesture needs a smaller audience?
What would you want to be remembered for after one good conversation?
What's a crush-related mystery you can solve without knowing anybody's name?
What kind of teasing nickname could actually be affectionate?
What's a surprise you would enjoy even if it didn't work?
What would show up first on a friend-group highlight reel?
When do you like making the first move?
What would an imaginary serious poetry reading about texting sound like?
What would be a genuinely useful dance-floor superpower?
Which harmless secret would make your fictional biography more fun?
What does shared taste mean when nobody likes exactly the same things?
How do you know when it's okay to bring up an old embarrassing story?
What would you say to a fictional friend stuck in the talking stage?
Which social skill deserves its own trophy?
How do you tell when a little rivalry is turning into friendship?
What's an honest question more people should dare to ask early?
` },
  { game: "never-have-i-ever", rating: "G", lines: `
learned a bird's name from its call
kept a travel ticket as a souvenir
counted the rings on a tree stump
entered a raffle just for the little paper ticket
used a library card in two different towns
made a birthday card instead of buying one
caught the exact moment a streetlight came on
visited a place because of a poem
baked something that looked nothing like the recipe photo
made a paper crane
found a four-leaf clover
watched a spider rebuild its web
traced a family recipe to the person who wrote it
played a tune on water glasses
practiced a card trick until it finally worked
noticed my hometown in a film
looked up the meaning of my name
drawn something in fog on a window
helped a lost visitor find their way
recognized a friend's handwriting without seeing a name
built a tiny boat that actually floated
learned a word from a crossword
received a postcard after the sender returned
watched a caterpillar become a butterfly
tried to photograph a bird that would not stay still
started a jigsaw puzzle from the middle
pushed all the clocks forward by hand
shared an umbrella in a sudden downpour
found a handwritten note in a secondhand book
caught a leaf before it hit the ground
visited a building older than anyone I know
learned the name of a constellation
seen the sea freeze
put together furniture with no missing pieces
painted a rock to look like something else
rescued a recipe by adding an unexpected ingredient
turned a cardboard box into a miniature room
played a board game using a coin as the missing piece
lost track of time at a market stall
grown something edible from a seed
delivered a secret birthday invitation
made a friendship bracelet
followed a nature trail all the way to the end
read a story out loud with character voices
won a game against someone who taught it to me
looked at a drop of pond water under a microscope
had a great idea while brushing my teeth
stayed very still so an animal would come closer
recognized a song from someone tapping its rhythm
seen two rainbows at once
discovered that I remembered a poem years later
watched an artist make something from start to finish
sent someone a book I had already finished
joined in a song without knowing what came next
learned to write a new alphabet
seen fresh footprints before sunrise
brought home a leaf from a special walk
camped somewhere I could see more stars than usual
kept a notebook devoted to a single hobby
carried a cake so carefully that I held my breath
` },
  { game: "never-have-i-ever", rating: "PG", lines: `
bowed to an empty room after finishing a chore
tried on sunglasses and instantly adopted a new personality
applauded a microwave for finishing on time
improvised a speech for an imaginary trophy
made a face at my reflection and surprised myself
posed for a photo that turned out to be a video
accidentally left a price tag on my sleeve
laughed before I could finish reading a joke
pretended a shopping cart had impressive handling
referred to a pet as my assistant
whispered in a place where normal talking was allowed
mistaken a mannequin for an actual employee
tried to catch something and batted it farther away
made the sound effect while opening an automatic door
tapped on a paper photo to zoom in
tried to unlock the wrong locker
given a bug an eviction notice
built an outfit around a ridiculous pair of shoes
guessed a lyric with enormous confidence and zero accuracy
called out a fictional name at game night
announced my entrance to people already watching me
eaten the decorative garnish first
used a filter intended for a pet
made up a slogan for a completely ordinary lunch
answered a question intended for a person wearing headphones
lost a dance battle to a much younger relative
given a spoon an elaborate backstory
asked who moved something before realizing I moved it
walked into the automatic door that was actually a window
tried to fix a mistake by walking backward
smiled for a passport photo after being told not to
waved goodbye and then walked in the same direction
accidentally invented a new pronunciation of a familiar word
overexplained the rules and then lost immediately
dropped popcorn while trying to catch popcorn
claimed the comfy seat using a mascot or stuffed animal
added my own sound effects to a board game
begun a dramatic point just as I got the hiccups
misheard a shop announcement as a personal invitation
held a serious conversation while wearing a paper crown
welcomed someone to a room I was visiting
invented a nickname that only I used
announced that I had fixed something moments before it broke again
packed three snacks for a ten-minute trip
made the same typo three times in a row
posed for a group photo while everyone was tying a shoe
opened the front camera at an unflattering angle
tried to hide a hiccup and made it louder
judged my own sandwich like a cooking-show finalist
talked a piece of furniture through a difficult doorway
narrated my walk like a detective entering a crime scene
bought a notebook because of its extremely dramatic cover
named a group chat after something nobody remembers
attempted to untangle headphones by giving them a pep talk
looked up how to spell a word and forgotten the word
raced the microwave countdown while setting a table
used a novelty mug as if it were fine china
walked behind someone at exactly their speed for an awkwardly long time
drawn a mustache on the fogged-up bathroom mirror
showed up with a snack shaped like the party theme
laughed at a terrible pun against my will
performed a fake weather dance before an outdoor event
answered a ringing sound that turned out to be part of a show
made a scientific-looking chart of favorite crisps
staged an interview with a toy microphone
talked to a car while helping someone park it
mistaken a snack packet for the television remote
looked up the lyrics and discovered my version was funnier
flinched at a loud part of a movie I already knew
accidentally sent an emoji while trying to delete it
tried to unlock my front door with a transit card
given a plant unnecessary career advice
torn a bag carefully along every edge except the opening
snorted while attempting a dignified laugh
pretended to conduct a very dramatic piece of hold music
turned the wrong way simultaneously with someone in a hallway
invented a secret handshake and immediately forgotten it
forgotten how to wave naturally in front of a camera
used a cooking utensil as a microphone
said “guess what” before I had an actual announcement
mistaken a display sample for the thing on sale
worn a party hat long after the party ended
practiced a cool pen spin and launched the pen
dressed up just to walk to the corner shop
given my shopping list a dramatic code name
begun a speech with an imaginary microphone tap
tried to juggle things meant for the fruit bowl
apologized to something I bumped into that was not alive
deliberately worn a silly accessory to make a friend laugh
introduced a dessert with more fanfare than a guest
watched my own shadow because it looked like a strange character
quoted the instructions while doing the exact opposite
put googly eyes on an object and given it a personality
described a household chore as a side quest
taught someone a dance I had just invented
staged a tiny red carpet for a pet or toy
rested my voice before karaoke like I had an arena booking
attempted a fancy napkin fold and ended up with a paper hat
made a badge for winning something that was never a contest
written a shopping list so cryptic I had to investigate myself
` },
  { game: "never-have-i-ever", rating: "PG-13", lines: `
sent a screenshot to the person shown in it
rehearsed a casual greeting so much that it sounded formal
changed my route on the chance of running into a crush
laughed at a flirtatious joke hours after finally understanding it
brought a backup outfit for an extremely ordinary hangout
accidentally liked an old photo while scrolling
rewritten a two-word reply more than five times
taken longer choosing the emoji than writing the message
sat through a bad movie just because a crush loved it
started listening to a band because of someone's profile
pretended not to see someone until I had a good opening line
mistaken a friendly smile for a romantic hint
blamed a typo on autocorrect when it was entirely mine
practiced a dance move for one specific night
decided against a post after imagining one particular person seeing it
switched seats to avoid an awkward conversation
taken a friend along as moral support for saying hello
lost an argument to an excellent eyebrow raise
saved a compliment to reread after a rough day
muttered the perfect comeback on the way home
asked a friend to decode an exclamation mark
invited someone to a group thing and hoped nobody else would come
deliberately let a call ring once before answering
said “you too” in response to a compliment that made no sense
started a text with “quick question” knowing it was a huge question
thought two people were flirting when they were just arguing about chess
given advice that I absolutely failed to follow
accidentally made eye contact during a very dramatic lyric
felt secondhand embarrassment so strongly I paused a show
planned the perfect outfit and stayed home in it
read a whole conversation aloud to my best friend
found out I was being set up only after arriving
gotten excited about a notification that turned out to be a coupon
used a silly dare as an excuse to try a new look
volunteered for a project because of who was leading it
scheduled a post to seem more spontaneous
met somebody cool and instantly forgot every film I had seen
heard a nickname in public that was meant for the group chat
recognized a friend's crush before they told me
forgotten how greetings work and offered an absurdly formal handshake
gone to an event for a crush and stayed for the actual event
put a song on repeat after someone recommended it
acted unbothered while checking the clock every two minutes
discovered that a private joke made zero sense when explained
stayed on a call after we both said goodbye
found a photo of myself mid-flirt and wanted a do-over
walked away from a rumor instead of asking for the rest
given someone a deliberately terrible pickup line as a joke
felt betrayed by a brutally accurate personality quiz
used the words “for a friend” while asking about myself
hidden a very obvious smile behind a glass of water
run into a crush wearing my least glamorous outfit
confused two similar usernames and complimented the wrong post
pretended an accidental pocket dial was an intentional check-in
rewatched a story to see a friend in the background
let a lunch run long because the conversation was good
panicked and ended a perfectly normal message with “best regards”
worn headphones with no music to recover from a social moment
practiced saying someone's name until it stopped sounding like a name
been unexpectedly charmed by a terrible impression
given a friend's date a full debrief nickname
kept a ticket stub from an evening that went better than expected
gone to say something cool and just said the other person's name
realized a hangout might have been a date only on the ride home
stretched a goodbye into walking around one more block
let someone mispronounce my name longer than I should have
blamed an awkward pause on the connection
picked an obscure snack to seem interesting
dragged a best friend into an outfit vote
said I was “nearby” after traveling much farther than that
hoped to impress someone with a trick and needed three tries
taken the scenic route to avoid an ex-friend
gotten competitive during a game I said I did not care about
given an embarrassingly detailed answer to a casual music question
written a song title somewhere as a message to exactly one person
wished a friend would stop introducing me with an ancient story
arrived first to a party and helped the host look busy
worn matching clothes with someone purely by accident
thought up a brilliant chat reply after the conversation had moved on
laughed so hard during flirting that the flirt completely derailed
turned a friendly rivalry into an elaborate running joke
kept a bookmark for an activity I wanted to invite someone to
called a date idea “research” while discussing it with friends
made a video call with a bizarre virtual background still enabled
agreed to a dance before realizing the song was extremely slow
typed someone's name into a message meant for somebody else
watched a friend's face for their reaction during my favorite scene
avoided a high-five because I couldn't tell whether it was a wave
had someone recognize my pet before recognizing me
nodded enthusiastically at an inside joke I didn't understand
judged a crush by their answer to a ridiculous hypothetical
given somebody the aux cord as a serious gesture of trust
put an embarrassing photo in the group chat before anyone else could
sought dating advice from a person with an objectively chaotic track record
overestimated how quietly I whispered “they're here”
gone quiet to avoid making a bad joke and then made it anyway
rooted for an unlikely fictional couple more than the main romance
known exactly who a vague post was about
apologized for an awkward text and made it twice as awkward
walked into a doorframe because a conversation was going surprisingly well
` },
  { game: "this-or-that", rating: "G", lines: `
Design stamps|Name streets
Berry picking|Apple picking
String lights|Lanterns
Paper airplanes|Paper boats
Book a sleeper train|Take a dawn ferry
Plant an orchard|Build a greenhouse
Choose the route|Pack the picnic
Warm brownies|Cold watermelon
Start with a sketch|Build a small model
Know every tree|Recognize every bird
Lead the parade|Paint the parade float
Stargazing|Cloud watching
Musical stairs|Talking doors
Lighthouse visit|Cave tour
River stones|Sea glass
Fruit crumble|Berry sorbet
Build a kite|Carve a stamp
Big band brass|Bluegrass strings
Watch glassblowing|Watch pottery turning
Water gardens|Rock gardens
Endless colored pencils|Unbreakable chalk
Perfect origami|Flawless juggling
Scenic detour|Express route
Color by number|Connect the dots
Pepper grinder|Lemon zester
Design a flag|Draw a map
Early blossom|Autumn leaves
Collect acorns|Identify mushrooms
Wade in a stream|Walk a boardwalk
Slow sunrise|Sudden rainbow
Bamboo flute|Tin whistle
Crisp apples|Juicy pears
Bread pudding|Rice pudding
Fountain pens|Paint markers
Indoor fort|Outdoor den
Matinee|Opening night
Lookout tower|Hidden courtyard
Word puzzles|Number puzzles
Recorder duet|Bucket drumming
Knitted scarf|Quilted blanket
Castle ruins|Botanical gardens
Puppet show|Shadow theater
Day at the aquarium|Night at the planetarium
Paper tickets|Stamped passports
Big breakfast|Long lunch
Wish on a star|Drop a wishing coin
Stone arch|Rope bridge
Musical fountain|Flower clock
Golden hour|Blue hour
Flower pressing|Shell collecting
Leather journal|Spiral sketchpad
Messy studio|Orderly workshop
Sailboat|Canal barge
Campfire story|Bedtime mystery
Bake scones|Roll sushi
Foxgloves|Sunflowers
Giant sundial|Water wheel
Bee hotel|Birdbath
Comet spotting|Eclipse watching
Lemon curd|Orange marmalade
Jellyfish tank|Butterfly tent
Chestnut tree|Weeping willow
First snow|First crocus
Globe|Star chart
Ravioli|Risotto
Harbor walk|Forest path
Do a crossword|Decode a cipher
Snow globe|Music box
Glass beads|Wooden tokens
Jam tart|Custard bun
Pan flute|Hand drum
Leaf rubbing|Sun print
Secret attic|Garden shed
Sidecar|Tandem
Tiny footprints|Fossil shells
Morning paper|Bedtime comic
Make the dough|Choose the toppings
City lights|Fireflies
Pack a thermos|Pack a sketchbook
Homemade map|Local guidebook
` },
  { game: "this-or-that", rating: "PG", lines: `
Sparkly cape|Dramatic monocle
Burp solo|Kazoo encore
Haunted bakery|Alien laundromat
Overpacked suitcase|Undersized umbrella
An entrance jingle|An exit flourish
Spy notebook|Invisible ink
Pigeon photographer|Squirrel reporter
Matching pajamas|Conflicting hats
Wobbly pudding|Suspicious jelly
Sidekick penguin|Mentor raccoon
Pocket trombone|Portable foghorn
Spreadsheet wizard|Calendar pirate
Themed snacks|Coordinated outfits
Overlong credits|Awkward bloopers
Tiny spoons|Absurd chopsticks
Fancy napkin fold|Pretentious menu font
Glitter footprints|Squeaky footsteps
Video at double speed|Subtitles for everything
Self-important butler|Condescending GPS
Tiny-dog parade|Big-cat ballet
Town gossip snail|Local celebrity duck
Cheese fountain|Gravy moat
Invisible pet|Imaginary manager
Forever hold music|Unskippable intro
Baroque ringtone|Cartoon notification
Impress the cat|Disappoint the toaster
Mystery crisps|Surprise smoothie
Secret handshake|Embroidered motto
Dramatic stage whisper|Suspiciously loud tiptoe
Beanbag throne|Office-chair chariot
Clammy handshake|Unreturned high five
Dueling whistles|Competitive whistling kettles
Cheesy catchphrase|Corny sign-off
Backup dancers|Canned applause
Turn signals on trainers|A horn on a backpack
Pirate résumé|Wizard business card
Oversized key|Microscopic trophy
Helpful heckler|Disloyal hype person
Queue for cake|Race for pancakes
Auntie's photo album|Cousin's three-hour slideshow
Unsolicited pep talk|Pointless drumroll
Comedy pratfall|Deadpan stare
Punny shop name|Rhyming street name
Awful mascot|Catchy anthem
Spoil the twist|Misquote the ending
Overdressed scarecrow|Underdressed snowman
Upbeat elevator|Judgmental vending machine
Beep like a microwave|Chime like a doorbell
Intricate comeback|Perfect raised eyebrow
Make the invitation|Crash the dress rehearsal
Voice of a GPS|Voice of a stadium announcer
Sandwich medal|Cereal trophy
Goblin etiquette|Dragon accounting
Pocket fanfare|Portable thunder
Dramatic cape snag|Comedy hat fall
Announce your snacks|Name your socks
Secret cheese pocket|Emergency waffle slot
Llama limo|Goose taxi
Fictional fan club|Imaginary nemesis
Birthday gong|Dinner triangle
Polite vampire|Flustered werewolf
Flashy disguise|Unconvincing accent
Rhinestone notebook|Velvet pencil case
Overconfident juggling|Understated jazz hands
Grandma rapper|Grandpa magician
Biscuit architect|Pancake cartographer
Cloakroom ghost|Basement wizard
Lemon with a monocle|Pear with a briefcase
Spaghetti lasso|Breadstick baton
Gossiping fridge|Meddling mailbox
Loud velcro|Squeaky floorboards
Winner's sash|Participation tiara
Secret nap room|Hidden snack cupboard
Nervous narrator|Bossy subtitle
Chaotic potluck|Suspiciously perfect buffet
Three-second opera|Five-minute drum solo
Trampoline desk|Hammock classroom
Applause on entry|Drumroll on exit
Witty lunch note|Polite ransom note from a sandwich
Origami crown|Balloon wig
Muddy paw print|Confetti footprint
Pineapple detective|Turnip supervillain
Parrot game-show host|Otter referee
Miniature trumpet|Enormous kazoo
Emergency wig|Backup mustache
Shouting librarian|Whispering auctioneer
Comedy sneeze|Operatic hiccup
Throne of cushions|Crown of slippers
Fame at bowling|Glory at mini golf
Whisk sword|Saucepan shield
Gummy-bear census|Jellybean jury
Banana phone|Potato camera
Pocket-sized parade|Desk-sized festival
Haiku apology|Rhyming excuse
Feathered pen|Pen with a squeaker
Karaoke lullaby|Heavy-metal birthday song
Scientific doodle|Artistic diagram
Cracking compass|Chattering clock
Helpful mime|Silent tour guide
Victory lap|Curtain call
` },
  { game: "this-or-that", rating: "PG-13", lines: `
First-date coffee|First-date bowling
Read receipt|Typing bubble
Chaotic group chat|Unsettlingly formal text
Soft launch|Grand announcement
Bold opener|Witty reply
Secret crush|Obvious crush
Missed hint|False alarm
Public compliment|Private note
Forgotten name|Wrong nickname
Double text|Three-day silence
Date picks music|Date picks dinner
Overplanner|Last-minute texter
Rival at trivia|Ex on the opposite team
Explain the playlist|Explain the username
Shared hoodie|Shared playlist
Delayed comeback|Risky punchline
Leave on a laugh|Stay for the debrief
Matched outfits|Clashing costumes
Fake confidence|Honest nerves
Early butterflies|Slow-burn banter
Meet the friends|Survive family game night
Unread message|Unsent draft
Reality-show entrance|Confessional interview
Someone else posts the photo|You choose the caption
Big dance invitation|Quiet walk together
Secondhand embarrassment|Uncomfortable suspense
Anonymous valentine|Terrible love poem
Sudden voice crack|Lost train of thought
Friendship bracelet|Inside-joke postcard
Dinner with rivals|Karaoke with acquaintances
Ask directly|Drop obvious hints
Brutal honesty|Diplomatic dodge
Dance-floor confidence|Conversation skills
Fashion phase|Music phase
Mutual crush|Unexpected friendship
Lip-sync duel|Roast battle
Weird emoji|No punctuation
Go viral briefly|Become a running joke
Burned dinner|Forgotten reservation
First impression|Second chance
Matching profile photos|Matching bios
Surprise party|Tiny gathering
Laugh at yourself|Change the subject
Awkward compliment|Overenthusiastic wave
Blunt rejection|Painfully polite decline
Red carpet|Backstage pass
Leave the chat|Mute it forever
Front-row heckle|Back-row whisper
Last dance|First song
Take the selfie|Pick the filter
Old-school mixtape|Custom phone wallpaper
Slow reply with substance|Instant one-word reply
Meet at a gig|Meet in a study group
Chosen for the duet|Chosen for the escape room
Overheard compliment|Stolen glance
Witty bio|Candid portrait
One great message|Three great memes
Poem in a notebook|Note in a locker
Flirt over chess|Flirt over table tennis
Laughing through nerves|Staying impressively calm
Midnight brainstorm|Sunrise walk
Quiet apology|Public correction
Get called by a nickname|Hear your full name
Autocorrect disaster|Wrong animated sticker
Get the number|Trade usernames
Cinema and debate|Bookshop and coffee
Tell your crush first|Tell your closest friend first
Overhear the rehearsal|Witness the failed attempt
Picture with the ex cropped out|Photo with the ex's pet
Dramatic rain scene|Awkward bus-stop scene
Hide an old diary|Rescue an old yearbook
Speed dating|Slow-dance lesson
One reliable confidant|Three excellent wing friends
Pick the date's outfit|Pick the date's background music
Confident singing|Confident dancing
Sit in the middle|Sit by the door
Tiny love song|Overengineered handmade card
Exchange hoodies|Exchange comic books
Sparkly eyeliner|Bold shoes
Perfect comedic pause|Impossibly good eye contact
Romantic comedy|Breakup comedy
React too quickly|Reply three hours later
Hear the gossip|Start a better conversation
Own the embarrassing photo|Turn it into a sticker
Accidentally overdress|Arrive dressed like the host
Polaroid moment|Voice-note memory
Team karaoke|Couples charades
Be asked to prom|Plan an anti-prom
Text in paragraphs|Text in fragments
Risk the last word|Send a heartfelt voice note
Open mic courage|First-date courage
Musical rivals|Chess rivals
Squint at the menu|Ask how to pronounce it
Talk about feelings|Talk about future plans
Favorite artist noticed you|Favorite writer replied
Plan the reunion|Skip to the afterparty
First name in the thank-yous|Last name in the dedication
Gentle tease|Terrible pun
Give the inside joke a name|Leave it unsaid
A little mystery|A lot of enthusiasm
` },
  { game: "truth-or-dare", rating: "G", group: "Dare", lines: `
Give a tiny weather report for the inside of a lunchbox.
Announce tomorrow's sunrise like a grand opening.
Demonstrate how a paper crane would introduce itself.
Make up a greeting for a friendly echo.
Describe your favorite game without naming its equipment.
Name a bakery using three rhyming words.
Read the days of the week like a mystery narrator.
Lead a ten-second imaginary tour of a wonderful staircase.
Invent a paint color named after a peaceful moment.
Give a polite thank-you speech to a stapler.
Describe a holiday using exactly three sounds.
Act out a lost key returning home triumphantly.
Give a five-second speech celebrating the shortest queue.
Welcome your imaginary breakfast audience without saying morning.
Pretend to taste imaginary soup and describe its color.
Describe an invisible treasure small enough for your pocket.
Trace a tiny imaginary maze for a sleepy beetle.
Mime a very careful picnic being set up in the wind.
Demonstrate a pretend potter turning a comically tiny bowl.
Introduce an imaginary chapter with a particularly exciting title.
Make the sound of a tiny rainstorm arriving and leaving.
Describe a squirrel's morning as a nature presenter.
Pretend to wrap a gift with a particularly uncooperative ribbon.
Welcome a nervous newcomer to an imaginary club for clouds.
Commentate on the final seconds of someone threading a needle.
Pretend to open a shop selling clouds.
Describe a bicycle to a friendly octopus.
Trace a view in the air for others to picture.
Compose a three-beat tune for waking a pebble.
Play both sides of a three-move invisible chess match.
Give an imaginary traveler directions using only landmarks.
Mime a tortoise inspecting a very small bridge.
Present a garden pea as a rare scientific discovery.
Explain an imaginary recipe in exactly four steps.
Introduce a bedtime story about a wandering button.
Pitch a one-book museum in two sentences.
Read a message from a polite historian in the year 2500.
Open an imaginary umbrella in three different kinds of weather.
Invent a one-sentence tradition for the extra hour of summer.
Teach the first step of a fictional language with gestures.
Show how a tired traveler settles into a cozy armchair.
Announce a discovery made by a team of pocket-sized explorers.
Set an imaginary snow globe in motion with a tiny narration.
Wrap an imaginary present with one hand and a great deal of dignity.
Act out looking through a submarine window at something wonderful.
Pronounce a made-up word and invent its dictionary definition.
Record a ten-second imaginary audio guide for a park bench.
Demonstrate three increasingly confident tries at an imaginary skill.
Describe an invented biscuit without mentioning taste or smell.
Build an imaginary tiny town square with your fingertips.
Describe your flag in the voice of a welcoming tour guide.
Narrate sharpening an imaginary pencil like launching a ship.
Show a nature artist patiently tracking a slow-moving beetle.
Read a fictional travel announcement for a train to Chapter Seven.
Invent a quick rule for a pebble-based game.
Chime three imaginary clocks of very different sizes.
Show the before and after of an imaginary color-changing experiment.
Welcome the room to a miniature grand reopening of a playground.
Introduce an old oak tree to a visiting sunflower.
Mime the last three moves of a master glassblower.
Name three colors that belong on an imaginary island.
Advertise a fruit stall that is open only at sunrise.
Make a sound effect for a wind-up comet slowing down.
Invent a two-line cheer for finishing a shared chore.
Send an imaginary friendly message in blinking lighthouse light.
Tap a rhythm and give it a landscape-inspired name.
Mime discovering a familiar symbol on an old gate.
Turn an invisible cardboard box into three different objects.
Introduce your home street as a stop on a world tour.
Pretend to test a paintbrush so tiny it has just one hair.
Announce the final missing piece of a magnificent imaginary puzzle.
Give an expert description of one entirely invented bird call.
Describe an imaginary mural that changes when viewed from the side.
Write a spoken gift tag for someone receiving the first snowflake.
Sketch an imaginary fern in the air and give it a name.
Give a reassuring coaching tip to a beginner paper-airplane pilot.
Mime measuring something enormous with one short imaginary thread.
Read the opening line of a fictional letter from a carriage horse.
Announce the opening of a five-minute neighborhood festival.
Demonstrate unpacking an enormous imaginary object from a tiny case.
` },
  { game: "truth-or-dare", rating: "G", group: "Truth", lines: `
What do you like making from scratch?
Which smell brings back a good afternoon?
What was the last thing you learned by watching?
Which quiet sound do you look forward to?
What game did somebody patiently teach you?
What does an excellent breakfast need?
Which day of the week deserves a new name?
What do you notice first in an unfamiliar place?
What color feels like a good memory?
Which everyday object gets too little credit?
What would you always make room for in a suitcase?
What's your best small trick for staying organized?
What is one good thing about waiting?
What do you like about an early start?
Which simple meal would you teach a friend to cook?
What is something you have kept because of its story?
What pattern do you enjoy drawing absentmindedly?
Where do you like to stop on a long walk?
What is an old skill you would enjoy learning?
Which book would you enjoy hearing read aloud?
What would make a rainy day feel special?
Which animal have you enjoyed watching most?
What useful habit did you learn from a relative?
What's a kindness you have noticed in public?
What tiny task makes you feel especially accomplished?
What have you made that still makes you smile?
Which simple machine do you admire most?
What would your perfect window look out on?
What small sound belongs in a morning song?
Which board game piece would you keep as a charm?
What's a good reason to take the longer path?
Which animal has the most satisfying walk?
What's the first thing you'd plant in a garden?
What family meal would you serve a visitor?
Which bedtime story image stayed with you?
What subject would you add to a library display?
What would you donate to a community time capsule?
What would your dream umbrella look like?
Which holiday would you stretch by an extra hour?
What skill would you practice if results were invisible?
How do you know a room has become a favorite spot?
Which small discovery have you recently shared?
What memory belongs in a snow globe?
What's a present you enjoyed making for somebody?
Which shape would make the best window for a boat?
What's a useful word you picked up from reading?
What would you put beside a community walking trail?
What did you enjoy learning slowly?
Which spice would you choose for one special biscuit?
What detail makes a model town feel real?
What would you choose for your personal flag?
What ordinary tool feels satisfying to use?
Which animal would you like to sketch in the wild?
What is a good book for a long journey?
What game would you teach with only pebbles?
How would you spend an hour without looking at the time?
What makes a good science demonstration?
What would make your local park more inviting?
Which flower or tree do you recognize from far away?
What's an interesting thing to watch being made?
Which natural color would you give a new name?
What fruit would you grow outside your window?
Which childhood toy had the best sound?
What good habit is easier with a friend?
What would you like to hear a lighthouse keeper explain?
Which song has a rhythm that's easy to remember?
What word would you carve into a hiking staff?
What's one clever way you have reused a box?
What is an everyday thing visitors might notice about your town?
Which art material would you like to try next?
What kind of puzzle is worth taking slowly?
What would the title of your own field guide be?
What's a hidden detail someone once pointed out to you?
What do you think makes a gift personal?
Which little challenge would you put in a nature journal?
Which piece of advice has made a hobby more fun?
What could you make from one long piece of string?
What makes you want to keep a handwritten letter?
What is one friendly tradition you would start on your street?
Which useful object would you shrink to pocket size?
` },
  { game: "truth-or-dare", rating: "PG", group: "Dare", lines: `
Demonstrate a doorbell that's nervous about its first day.
Show how a cartoon detective would inspect a bowl of cereal.
Interview for the position of professional shoelace supervisor.
Give a tearful acceptance speech for Nicest Elbow.
Sell an audience on imaginary trousers with seventeen pockets.
Introduce a fancy snack like it's a visiting dignitary.
Explain an imaginary board game using your most authoritative voice.
Mime picking up a dropped ice cube without looking hurried.
Give yourself a ten-second introduction as a wildly overexcited announcer.
Demonstrate rigorous stretches for pressing a remote button.
Argue both sides of an argument between a shoe and a doormat.
Narrate a sweeping historical epic about moving a cushion.
Invent a weather bulletin that explains a late sandwich delivery.
Perform a formal naming ceremony for an imaginary umbrella stand.
Dance for five seconds like a shopping bag caught on a fence.
Mime a vacuum cleaner trying hard to look busy.
Call the last seconds of two teaspoons racing across a table.
Explain what a banana is while trying to sound mysterious.
Say a suspiciously ordinary sentence as if revealing a huge clue.
Perform the world's least useful magic trick with imaginary props.
Give a tragic farewell speech to an imaginary last chip.
Pretend to give an expert lecture on competitive napkin folding.
Hype up an imaginary crowd for the reopening of a drawer.
Debate an imaginary mayor about the legal status of crusts.
Give a pet an entirely fictional quarterly review.
Order an imaginary meal entirely by making grand comparisons.
Explain how to cheat at an invented game where cheating is the only rule.
Take a victory lap using only two fingers on your knee.
Announce the departure of a laundry basket from platform three.
Demonstrate a superhero landing from the safety of your seat.
Tell an original joke whose punchline is just a prolonged pause.
Review an imaginary crisp as though it cost a fortune.
Hold an imaginary auction for the last spare rubber band.
Launch an outrageous new fashion using an imaginary scarf.
Curate a museum display of three fictional lost buttons.
Write a new jingle for an imaginary left shoe.
Describe a serious award ceremony for a whoopee cushion.
Negotiate a peace treaty with an imaginary vending machine.
Hum an original theme for waiting on hold.
Pretend to take passport photos of a judgmental kettle.
Commentate on the final stretch of a race between two glaciers.
Announce a world record in the ancient art of staying put.
Perform a magic trick in which an invisible carrot becomes a complaint.
Model three moods of an imaginary all-purpose rain poncho.
Present a spectacularly fake fact about official teaspoon weights.
Give your imaginary printer an employee development plan.
Demonstrate formal cutlery etiquette for eating a single pea.
Record a booming trailer for a trip to buy batteries.
Perform a silent sitcom double take at a tiny invisible hat.
Act like an animated character stuck waiting for the next frame.
Coach a very nervous envelope through being posted.
Give a host an imaginary housewarming gift that's much too large.
Announce a highly official three-second holiday.
Invent a formal apology on behalf of a confusing dictionary.
Pitch a travel-sized fog machine for dramatic grocery shopping.
Describe a rare imaginary cereal prize for an auction catalog.
Introduce a noodle dish like a heavyweight boxing champion.
Demonstrate the opening stance for competitive sock pairing.
Narrate changing an imaginary lightbulb with a documentary voice.
Play a ghost trying to book a dentist appointment.
Deliver a polite train delay announcement as a very tired pirate.
Pretend to pull five increasingly improbable objects from a small pocket.
Give an acceptance speech for a freshly named garden shed.
Sell an invisible snow globe from an entirely imaginary beach.
Teach the group how to pronounce an entirely imaginary mistake.
Mime carrying one imaginary turnip through a royal procession.
Mime trying to open a thunderously loud soft pillow.
Introduce yourself as the honorary custodian of somebody's lost mitten.
Direct a frantic imaginary photo shoot for a heroic mushroom.
Describe a missing biscuit to a very literal sketch artist.
Give a weather forecast with plan B for a sudden pudding storm.
Pose for three imaginary posters for competitive gardening.
Give a speech welcoming a typo into the dictionary.
Protest a referee's decision in an invented game of silent bingo.
Recite two rules for safely operating an imaginary jellybean launcher.
Audition three thoughtful noises for an imaginary detective.
Solemnly explain why toast migrates south for winter.
Recreate a heroic reveal involving an imaginary umbrella.
Name three ice cream flavors inspired by weather forecasts.
Convince a pretend repair crew that a ribbon will fix the moon.
Perform an alarm jingle that is terribly worried about disturbing people.
Deliver a breaking-news update about a fallen sandwich topping.
Hold a press conference announcing the retirement of a spoon.
Narrate an attempt to tuck in a fitted sheet using space-mission jargon.
Accept a standing ovation on behalf of your imaginary lunchbox.
Turn an invented grocery list into an atmospheric detective monologue.
Make up a family crest for a clan of overprepared picnic planners.
Demonstrate expert-level invisible bubble-wrap inspection.
Challenge an imaginary troll to a dramatic eyebrow duel.
Give a royal title to an imaginary half-eaten sandwich.
Unveil the museum's newest exhibit: Absolutely Ordinary Tuesday.
Deliver a cartoon villain speech to a stubborn zip.
Invent a gentle fanfare for a very small committee.
Impersonate a high-backed chair interviewing a stool for a promotion.
Describe the fictional aroma of freshly baked cardboard.
Star in a pretend advertisement for emergency sensible shoes.
Give an imaginary dragon three warnings before the charades round.
Speak as an indoor fern reviewing its holiday accommodation.
Teach a comically elaborate three-step method for saying hello.
Christen an imaginary bathtub boat using an entirely made-up ceremony.
` },
  { game: "truth-or-dare", rating: "PG", group: "Truth", lines: `
What silly sound can you make on demand?
Which harmless habit makes you feel like a cartoon?
What is the most ridiculous thing you would put on a résumé?
What would your own extremely specific award be for?
When did an outfit look better in your imagination?
What food name sounds funnier the more you say it?
When did you confidently get a simple instruction wrong?
What's your funniest attempt to save a minor mistake?
If you had an entrance theme, what unexpected noise would it feature?
When have you overprepared for an easy job?
Which object would you trust least as a roommate?
What movie quote would be funnier delivered by a toddler?
What was your most elaborate excuse for being five minutes late?
What's a name you almost gave an inanimate object?
What's the goofiest thing you do when nobody is watching?
Which fictional creature would you hire to do chores?
What small decision do you treat like a world championship?
What have you tried to say through a mouthful of laughter?
Which old nickname would suit a fictional detective?
What could you demonstrate for a deeply unimpressed talent judge?
Which tiny inconvenience brings out your dramatic side?
What hobby would surprise people who only know your serious face?
What's the strangest thing you have cheered for?
What harmless hill were you willing to defend as a kid?
What's a ridiculous sentence you have said to a pet?
What was the funniest misunderstanding you had with a menu?
What's a harmless rule you break at game night?
What is your least glamorous minor triumph?
Which household chore turns you into a dramatic narrator?
What would your name be in a mildly annoying superhero team?
Which joke took you a ridiculous amount of time to get?
What snack do you eat in an unnecessarily specific order?
Which thing do you own in an unreasonable quantity?
When have you accidentally started a small trend?
What would be the weirdest thing to collect on purpose?
Which slogan has lived in your head too long?
What's the worst time you have laughed at yourself?
What secret menu item would you invent for a vending machine?
What activity do you think deserves its own theme song?
Which object looks a little too much like a face?
What would you name the world's slowest racehorse?
What's the silliest thing you have considered a personal record?
What's your most distinctive kitchen improvisation?
When did you dress for the wrong occasion?
What is a fact you remember for absolutely no good reason?
Which piece of tech deserves to hear your disappointment?
What did you believe a fancy restaurant required when you were little?
What would you title a film about your last small errand?
What recently made you feel like a sitcom character?
Which of your own habits would make a good cartoon loop?
What task makes you talk to yourself like a coach?
What would you bring to a fancy party by accident?
What's your favorite tiny rebellion against ordinary routine?
When did you discover a word did not mean what you thought?
What useless invention would you put on a wish list?
Which collectible did you once treat like treasure?
What's the strangest nickname you have given a recipe?
What would be your signature move in an imaginary sport?
When did a small task turn into a full production?
Which classic costume could you make from a bedsheet and confidence?
Which voice is hardest for you to keep up?
What is the most chaotic thing in your bag?
What did you name before asking if it needed a name?
Which kind of souvenir do you never know what to do with?
What mistake did you just turn into part of the design?
What would make an ordinary errand look suspiciously fancy?
Which snack has the worst packaging to open quietly?
What small honor would you put before your name?
What do you take impressively bad pictures of?
What's one thing you can spot across a crowded room?
When did your backup plan become sillier than the original?
What hobby would you sample purely for the outfit?
What's the most entertaining typo you have made?
Which board game makes you unexpectedly competitive?
What would improve if it came with a tiny instruction booklet?
Which sound do you make when searching for a word?
What harmless misconception lasted longer than you'd like to admit?
What movie moment made you cheer at your own screen?
Which flavor name would sell you a snack immediately?
What's the oddest thing you have tried to fix with tape?
What song would make a wildly inappropriate alarm for a nap?
What's a tiny disaster you can now find funny?
Which sentence have you said aloud that sounded odd out of context?
What chore do you delay until it becomes an event?
What item would be embarrassing to have an entire room applaud?
What genre do you accidentally slip into when telling stories?
Which harmless habit is exactly like one of your relatives' habits?
What's your most formidable low-stakes skill?
Which fictional creature could you outsmart without trying too hard?
What overly fancy name would you give your favorite leftovers?
What would go in a museum of your most forgettable moments?
Which tiny inconvenience makes you seek imaginary revenge?
What silly sound would mean “meeting over” in your ideal town?
What piece of furniture would be the worst boss?
Which smell makes you instantly look for a snack?
When did a practical outfit save the day?
Which fictional guest should host your next game night?
What name would you give a particularly grumpy houseplant?
What harmless thing do you do the long way?
What would be the weirdest name for your imaginary yacht?
` },
  { game: "truth-or-dare", rating: "PG-13", group: "Dare", lines: `
Invent a confident opening line for someone meeting an alien pen pal.
Give an imaginary lamp a sincere compliment about its personality.
Translate an over-the-top fictional pickup line into formal weather language.
Read “fine, thanks” three ways with completely different meanings.
Welcome an imaginary third wheel to the most absurdly romantic picnic.
Pitch a romantic sequel that takes place entirely in a supermarket queue.
Give a knowingly bogus review of an invented underground album.
Draft a fictional invitation to a party where everyone dresses as their worst habit.
Explain a made-up inside joke as though defending an academic thesis.
Argue passionately for an obviously fictional fan theory about a park bench.
Give your imaginary younger self a three-second pep talk before a school dance.
Plan a fictional second date using only places with shopping carts.
Narrate the making of an imaginary perfectly candid selfie.
Stage both sides of a fictional painfully polite disagreement about garlic bread.
Deliver a fictional group-chat announcement in the voice of a railway conductor.
Try to charm an imaginary dragon without bringing up its treasure.
Mime the chorus of a totally invented heartbreak anthem.
Give a dramatic fictional apology for accidentally winning a dance-off.
Invent a harmless, obviously impossible bit of gossip about the moon.
Describe an imaginary terrible date outfit like a fashion critic.
Act out a dramatic search for the right moment to say “hey.”
Give a fictional lesson on exiting a conversation with improbable grace.
Advertise a fictional romance package with a budget of two paper clips.
Perform a ten-second motivational trailer for a nervous friend saying hello.
Answer a fictional interview question about losing an argument to your own reflection.
Flirt in character with a fictional time traveler who misses every hint.
Give a pep talk to an imaginary hero about to ask someone to prom.
Perform a tiny silent scene called Wait, Is This a Date?
Pitch a fictional trend so embarrassing it loops back to cool.
Read a flattering imaginary review of a very nervous fictional protagonist.
Give a kind rejection to a fictional vampire who only dates on Tuesdays.
Invent the autocorrect mistake that begins a fictional romantic comedy.
Present a dramatic news update reporting absolutely no useful gossip.
Try to look casually interested in an imaginary comet landing nearby.
Sell the idea of punctual bus arrivals as a heartthrob's best quality.
Deliver both halves of a rom-com scene in which rivals discover a shared hobby.
Give a fictional villain a kindly worded dating-profile makeover.
Model the invented look “secret agent at a school disco.”
Narrate a fake influencer tutorial on how to send a perfectly ordinary hello.
Announce a fictional character's desperate attempt to blend into a party.
Describe a first impression entirely through three made-up movie titles.
Teach the imaginary class Beginner Nods for Awkward Encounters.
Invent the least natural possible follow-up to a fictional “had a nice time.”
Promote a spectacularly unromantic exhibition as the hottest date in town.
Give an imaginary yearbook award for handling an awkward moment beautifully.
Give a formal resignation speech from an imaginary fan club.
Whisper a fictional surprise-party code phrase as if it could save the world.
Play the new friend entering the most intense fictional book club in town.
Give a confident three-step tutorial for the awkward “are we hugging?” pause, without touching anyone.
Give a fictional comedian's apology to the invention of bad timing.
Introduce a fictional mixtape called I Swear This Is Not a Message.
Pitch a fictional perfectly rehearsed casual encounter to a skeptical director.
Answer a fictional dating question as a pirate who loves logistics.
Accept a fashion award for an imaginary outfit chosen by autocorrect.
Impersonate a quiz revealing your soul mate is an extremely ambitious umbrella.
Give an awards speech for sending the first brave message.
Stage a mock interview for the role of official awkward-silence breaker.
Demonstrate three fictional expressions for seeing the last donut.
Lead a twenty-second fictional date between two museum exhibits.
Design a silent imaginary celebration for somebody's good hair day.
Perform both sides of a feud caused by an ambiguous thumbs-up.
Enter an imaginary café as a character trying much too hard to seem mysterious.
Give a meticulous travel briefing for a fictional five-minute walk to a date.
Narrate a tearful goodbye between two fictional school lockers.
Invent a peace treaty between fictional rivals sharing one dance-floor spotlight.
Read a fictional game-night invitation like a very confusing love letter.
Pitch a silly, kind icebreaker for two fictional friends who secretly like each other.
Give a dramatic sign-off before taking an imaginary 30-second social-media holiday.
Give a compliment to an imaginary date using zero descriptions of appearance.
Name three deluxe features for a fictional bench designed for awkward dates.
Explain an obviously invented inside joke as a baffled documentary narrator.
Pose for the fictional album My Crush Read the Caption.
Pitch an imaginary fashion line for people who return forgotten jackets.
Deliver an elegant slow-motion hello from the comfort of your seat.
Introduce an imaginary heartthrob with a profoundly unromantic nickname.
Lead a ten-second imaginary ballroom lesson for two prickly houseplants.
Write a fictional valentine that praises somebody's excellent taste in stationery.
Debate an imaginary columnist who believes every first date needs a theme song.
Play a fictional referee respectfully calling time on an overlong roast.
Give a behind-the-scenes commentary for a supposedly candid imaginary walk.
Perform a spoken chorus about being left on read by a fictional delivery robot.
Report a fictional emotional weather map for the first day of crush season.
Hold a ceremonial pardon for the inventor of the accidental double text.
Demonstrate the voice of an imaginary rival finally admitting you have a point.
Give an invitation to a fictional midnight mission that involves only finding a sandwich.
Pitch a romantic-comedy surprise planned entirely by an overly literal GPS.
Read an imaginary confidentiality oath for a club of terrible dancers.
Pitch an imaginary hoodie as the leading character in a teen drama.
Stage a dramatic challenge to an imaginary opponent over the best bus seat.
Perform a weather report for a fictional region experiencing heavy butterflies.
Introduce a made-up award for showing up comfortably underdressed.
Give a heartfelt fictional callback to a first date spent discussing staplers.
Read a fictional chapter heading introducing a catastrophic high five.
Audition two ridiculous voices for a fictional character trying to say “hey.”
Ask an imaginary talk-show guest about their emotional support garlic bread.
Commentate on the successful rescue of an imaginary awkward introduction.
Pose like the fictional cover star of Perfectly Average Hair Monthly.
Give an invented pickup line in the formal language of a museum label.
Record a fictional confession that you have been secret fans of the opening act.
Conclude an imaginary teen film with one sentence about a surprisingly decent friend.
` },
  { game: "truth-or-dare", rating: "PG-13", group: "Truth", lines: `
What's a first impression of you that often changes?
When has a compliment caught you completely off guard?
What kind of flirting do you notice way too late?
What's the most you have overthought a punctuation mark?
What small gesture makes you feel included?
What fictional romance deserved a better ending?
What did you once pretend to know to seem impressive?
Which invitation would you rather get in writing than in person?
What's a small sign that a friendship is getting closer?
What's one opinion you softened after hearing another side?
What harmless lie did younger you believe would sound sophisticated?
What would it take to make a second date more interesting than the first?
What makes a social-media post feel more human to you?
When did you realize somebody was just being polite?
What would make a group chat more bearable during a minor crisis?
What fictional villain could you see yourself accidentally liking?
What is a mildly embarrassing song you know astonishingly well?
What does a good apology sound like to you?
What's a rumor about yourself you would find genuinely funny if it were fictional?
What is a personal style choice that you will defend forever?
Whose fictional laugh would you choose for one entire date?
What's a social rule you wish people would explain directly?
What is a surprisingly romantic gesture that costs nothing?
What small risk are you glad you took socially?
What makes someone easy to talk to after a rough day?
What's a flirty message you would happily receive?
Which moment taught you that confidence can be practiced?
What do you do when a conversation suddenly feels like a date?
What's one trend you joined partly to fit in?
Which compliment is better coming from a close friend?
How would you tell somebody you wanted to stay friends?
When did an accidental message become a good conversation?
Which moment made you proud of walking away from gossip?
What gives away that you are pretending to be relaxed?
What quality do you like that sounds boring on a profile?
When did you last change your mind about somebody?
Which fictional crush aged especially badly for you?
What was a fashion phase that made perfect sense at the time?
Which online trend do you secretly enjoy?
What kind of attention makes you want to disappear?
What would your best friend guess you notice first in someone?
Which social cue do you sometimes have to ask about?
What makes a message feel thoughtful instead of rehearsed?
Which event would you attend just for someone's company?
What is a compliment you remember from school?
What's an opinion you used to pretend to share?
When did keeping a secret plan become unexpectedly hard?
What fictional friendship would you happily join?
What's a social situation you now find easier than you used to?
How do you know a joke has gone further than you wanted?
What's a song choice that says plenty about you?
What makes a planned date feel spontaneous anyway?
Who in fiction would give hilariously bad crush advice?
What do you do when someone compliments an outfit you dislike?
Which fictional character would you hate to be matched with on a quiz?
When did putting yourself out there go better than expected?
What ordinary skill has helped you break the ice?
Which expression makes somebody look like they're hiding a crush?
What would you like somebody to ask you about on a first hangout?
What kind of public gesture would you secretly enjoy?
What harmless misunderstanding did you take personally for a minute?
What did you once think made somebody look mysterious?
Which part of a night out do you overplan?
What's an unexpectedly emotional scene in a film you like?
When did a friendship survive a really awkward conversation?
Which type of invitation are you most likely to overthink?
What could a person do to make a party easier for newcomers?
What's a sign you need a break from the group chat?
What do you wish compliments focused on more often?
What's a small luxury that would improve a first meeting?
When have you laughed and then had to admit you didn't understand?
Which old photo of yourself would make a fine album cover?
When did somebody's kindness change your opinion of their style?
What does “taking it slow” mean in a friendship or crush?
Which accidental nickname stuck longer than you expected?
What hobby would be great for breaking up an awkward silence?
What unusual compliment would genuinely land with you?
Which harmless assumption about dating makes little sense to you?
What's your personal sign that teasing has become uncomfortable?
What's the most effort you have spent trying to look effortless?
Which minor disappointment deserves an overdramatic song?
What emotion do you find surprisingly easy to talk about?
What gets easier to forgive once you have done it yourself?
What change in someone's attitude makes them immediately more likable?
Which tiny decision can make a night feel like an adventure?
How do you tell a good surprise from an unwelcome one?
What makes you trust somebody with a piece of embarrassing news?
What item would you lend someone you were trying to impress?
What is the funniest kind of fake rivalry to maintain with a friend?
Which old crush cliché makes you laugh at yourself?
When do you realize you have stopped trying to impress somebody?
What's one way you show somebody you remembered a conversation?
What would be the title of your most awkward chapter so far?
When did you realize your own “cool” voice sounded a little off?
What question do you wish people asked after a first date?
What is a tiny social victory you have never gotten credit for?
What would you choose to be less self-conscious about for a day?
What's something a crush could say that would make you genuinely laugh?
Which opinion do you only share once you know somebody well?
What made you feel more comfortable being yourself around someone?
` },
  { game: "unpopular-opinions", rating: "G", lines: `
A song sounds different when someone teaches it to you.
The best souvenir fits in an envelope.
Every map should leave room for one local tip.
The pause before the music starts belongs in the concert.
A good rulebook needs a funny example.
Toast cut diagonally makes a better breakfast.
Calendars need space for things that already went well.
The best museum labels ask questions.
Paint deserves names as plain as “nice blue.”
A good pencil sharpener belongs on a pedestal.
A sketch is a better travel record than a perfect photo.
A messy desk can be a useful map.
Waiting rooms should have windows onto gardens.
A walk before breakfast improves the breakfast.
Good soup deserves a bigger spoon.
An old button can tell a better story than a shiny medal.
The best mazes offer somewhere good to sit.
Every good path needs an unnecessary detour.
Making one slightly uneven bowl is better than buying six alike.
A bookmark should be a surprise waiting for your future self.
Looking for puddle reflections counts as sightseeing.
Watching ordinary birds can be just as exciting as seeing a rare one.
Birthday songs should be allowed to have local verses.
Small good news deserves space on noticeboards.
An expertly mended sock deserves applause.
Walking tours should finish at a bakery.
A messy sketchbook is often a good sketchbook.
Humming counts as joining in.
Reading aloud gets better with silly voices.
A working harbor is more interesting than a postcard view.
Nearly every project improves with a second pencil.
Pears deserve better publicity.
Old inventions deserve anniversary parties.
A visitor makes familiar streets feel new.
Gardens should leave room for untidy corners.
Brown has more character than it gets credit for.
Gray skies are excellent for noticing bright colors.
Good news makes an excellent front page.
A miniature room can feel bigger than a real one.
Round tables make better conversations.
A picnic after sunset counts as a proper occasion.
Ordinary fabric looks like artwork up close.
A story can be exciting without a bad guy.
Offering someone the comfiest chair is a fine tradition.
A repaired cup can be someone's best cup.
Relay races are funnier when the baton is soft.
Dictionaries should include local words for rain.
A two-item menu can beat a ten-page one.
Treehouses should include windows low enough for reading.
The sounds of a street tell its history.
The best balcony overlooks something people actually do.
A bike ride without a destination can be a complete trip.
A clock can be beautiful even when it's stopped.
An extra pair of hands matters more than perfect instructions.
Museum cafés should have one snack inspired by an exhibit.
Middle chapters deserve as much love as finales.
A proper lunch break should have time for one small walk.
Flowers look even better beside a busy platform.
Cloudy days should have a board game named after them.
A calendar should have a space for the first blossom you spot.
Revisiting a favorite exhibit counts as discovering something.
A good place name should be pleasant to say aloud.
A scenic railway needs at least one very unnecessary curve.
Morning dew makes a better display than glitter.
Rain improves the view from a bookshop.
Leaving a project half finished can be an invitation to return.
Hedges are an underused art material.
A model village needs one unfinished building.
Comparing attempts is more fun than comparing scores.
Watching bees counts as excellent summer entertainment.
A xylophone can make almost any tune sound hopeful.
Every town should have a small festival with a very specific theme.
A good tool can make practice feel like play.
Scenery sometimes tells a story better than dialogue.
A blurry photo can hold an excellent memory.
The first lesson should produce something you can keep.
A pressed flower makes a memorable bookmark.
Food served in bowls feels especially welcoming.
Lantern parades work best at walking speed.
A club doesn't need a trophy to have a good year.
` },
  { game: "unpopular-opinions", rating: "PG", lines: `
A squeaky door should be considered a percussion instrument.
An awkward entrance is a more memorable entrance.
Personal referees should be allowed to mention your snack skills.
Trophies should get smaller as the achievement gets bigger.
Every rain hat should have a little flag.
Tiny food deserves enormous names.
Instructions should have a mercy clause for impatient people.
Spilling one chip should require a dramatically small investigation.
Every curtain should open with at least a tiny drumroll.
Packing an emergency biscuit is perfectly sensible.
Toasters act smug when the toast comes out right.
Every serious film needs one completely sincere goose.
A truly creative excuse deserves partial credit.
Complicated pet names make visits to the vet more entertaining.
The kitchen makes the finest dance floor.
A friendly ogre would be a brilliant doorman.
Sorting cutlery can be a surprisingly good spectator sport.
An elaborate handshake should end with a tiny wave.
A good mystery could revolve around one missing crouton.
Fake magic still deserves a real flourish.
Running out of spread halfway across toast is a minor tragedy.
Showing off a tiny skill is better than pretending to be mysterious.
We should absolutely cheer when all the groceries fit in one bag.
Jam should have to declare whether it contains surprise bits.
Cats deserve subtitles, even if every line says “perhaps.”
Hamsters have the ideal amount of stage presence.
A good spy ought to own comfortable socks.
Slippers belong at formal dinners if they're polished enough.
A midnight snack is an event worth naming.
A tiny podium makes bad speeches better.
No one has ever won an argument with a fitted sheet.
Machines should get a day's notice before software updates.
Detectives should take more lunch breaks.
A single polite beep beats a dramatic knock.
Lucky socks work better when they don't match.
Velvet is funnier on everyday objects than on crowns.
Fridge doors deserve their own intermission music.
Mini golf needs more dramatic rivalries.
A wobbly stool has more personality than a perfect throne.
A pet's morning routine is probably more organized than yours.
Geese would be excellent but exhausting event planners.
A statue deserves one lunch break per century.
A giant's toolbox should contain at least one tiny spoon.
Stamps are tiny posters pretending to do paperwork.
Every quiz needs a category called Wild Guess.
A forecast sounds better with one wild metaphor.
Evil plans need better filing systems.
Chips are too loud for mystery films.
Minor household victories deserve plaques.
Ghosts would be terrible at folding napkins.
The top drawer should be allowed a little chaos.
Folding towels is advanced origami.
Opening a mystery parcel is better with dramatic lighting.
A vegetable display deserves a red carpet.
Anything can be a sport if given slow-motion replays.
A soup ladle makes an excellent royal scepter.
Raccoons look like they have great legal representation.
A laundry basket would make a respectable land yacht.
Cereal boxes should include terrible movie reviews.
Magic is more convincing with an awkward pause.
Googly eyes can improve a very plain door.
Slow-motion racing needs better commentators.
Signs should occasionally thank people for reading them.
Mustard has lead-guitar energy.
A very short autobiography should come with a long index.
An elevator ought to change genres on every floor.
Every pun-shop owner deserves one good groan a day.
A ruler could be a respectable beginner wizard staff.
A coconut looks like it knows a good secret.
A perfect pigeon impression would solve at least one spy plot.
The cone is the bowl's more ambitious cousin.
Fairies would absolutely overuse glitter on paperwork.
Afternoons need a halftime mascot.
Toast crumbs are just ambitious breadcrumbs.
Plastic dinosaurs are excellent listeners.
Serious lectures improve with a foam pointer.
Standing still can be a creative choice.
Hamsters probably have an excellent professional network.
Freshly mown grass is nature showing off.
Every weird kitchen tool started as somebody's big dream.
A dishwasher deserves a quiet birthday.
A fridge magnet is a tiny vacation billboard.
A quiet drum solo can be very considerate.
Matching socks are just rehearsed improvisers.
Mushrooms look dressed for tiny umbrellas.
Advanced sandwich geometry should be open to beginners.
Blenders always sound more confident than they should.
A crown made of folded receipts is a real crown.
Broccoli is a forest pretending to be lunch.
A well-placed bench is excellent urban drama.
Last biscuits should be claimed by storytelling merit.
The slurp is part of the review.
Difficult train stations should have soft mascots.
A good fan club needs at least one extremely niche badge.
A good pillow fort needs a foreign policy.
Autumn should arrive with one extremely loud crunch.
Every minor villain should have a very wholesome hobby.
The tiny spoon is the smartest member of the cutlery drawer.
Every café needs one absurdly complicated drink.
All friendly contests should end with a highly specific compliment.
` },
  { game: "unpopular-opinions", rating: "PG-13", lines: `
A bad first line is sometimes a better conversation starter.
Specific compliments beat smooth compliments.
Subtle flirting needs subtitles.
A full stop can do too much emotional work.
The third wheel often picks the best restaurant.
Romantic films should show at least one boring disagreement.
Having one uncool obsession is a green flag.
Leaving before the photos can be the best part of a party.
Inside jokes should expire before they become membership tests.
Winning an argument in the group chat often counts as losing.
Awkward school photos gain value every year.
Coffee dates last exactly the right amount of time.
Posting a bad photo can be an act of confidence.
The honest “I need to go” deserves more respect.
An occasional terrible meme is friendship maintenance.
A fictional crush does not need to be a sensible real-life choice.
A dramatic breakup song is fun even when you're perfectly happy.
An apology is better without a final little dig.
The juiciest rumor is usually the least reliable one.
Wearing what you like is more attractive than dressing to blend in.
Being visibly nervous can be more charming than seeming polished.
“We should hang out” should come with a proposed month.
Remembering someone's order beats a grand public gesture.
The friend who goes first should get first pick of the snacks.
Being quiet together is a severely underrated kind of date.
A suspiciously specific playlist title counts as flirting.
A weird date venue is better than a bland perfect one.
Being good with a nervous animal is attractive.
Honest nerves make a better impression than fake expertise.
A great bus-stop conversation beats a forced grand entrance.
Love triangles need more people choosing a completely different hobby.
Asking someone's favorite seat on a bus reveals plenty.
People who look smooth are probably improvising too.
Emojis should have a clear “sincerely friendly” option.
A good compliment notices effort without grading appearance.
A harmless mystery crush makes ordinary Tuesdays more interesting.
Trying a crush's hobby is a valid research method.
Kitchen conversations beat shouting over the main-room music.
Dress codes need examples for people who overthink.
An anti-prom can become exactly as exhausting as prom.
Light competition is a better icebreaker than twenty questions.
Blurry photos are often the ones that belong in the yearbook.
Wing friends deserve a sincere thank-you after the mission.
Chasing someone through an airport sounds mostly inconvenient.
Remembering someone's silly preferences beats memorizing their entire schedule.
Typing indicators should come with an option to look less dramatic.
A good moody playlist needs one aggressively cheerful song.
Celebrity feuds would improve with a mandatory board-game rematch.
Introducing one person to one other person can rescue a whole evening.
Matching jokes give crushes away faster than matching clothes.
Waiting a calculated number of hours to reply is too much homework.
Hints should come with a backup plain-language edition.
Being at a party should include occasional permission to vanish into the garden.
Rain makes great photos and terrible practical plans.
Finding out through a good friend is sometimes easier than a dramatic confession.
At least one strange goodbye means the night had personality.
An inside joke works best when newcomers eventually get the story.
Even very cool people have one dreadful favorite snack.
Overdressing a little can rescue a boring afternoon.
A slightly awkward handwritten invite still beats a perfectly timed vague text.
An old selfie is time travel with worse lighting.
Enthusiasm beats pitch if the song is ridiculous enough.
Every friend group has a president of saying goodbye.
Absurdly formal apologies make small friendship disputes funnier.
Sometimes the kindest reaction is continuing the conversation.
Doing errands together has unbeatable conversational side quests.
Watching a terrible film together can be a compatibility test.
Someone telling a bad joke with commitment deserves half a point.
Asking again beats inventing a lifetime of nicknames.
Sincere fandom is much cooler than pretending everything is cringe.
A good follow-up can redeem a strangely timed joke.
Best-friend chemistry does not always need a romantic finale.
A sense of humor section belongs above a list of hobbies.
Finding the right seat beside someone is a legitimate small victory.
Giving a joke one pity chuckle can be a merciful act.
The best date plans include an easy natural ending.
Flirting lessons should include a unit on stopping gracefully.
A roast should leave the person plenty of room to laugh along.
A long ride gains dramatic tension when your old crush boards.
A carefully timed topic change can save the entire table.
A shared mistake is usually a better meet-cute than a perfect introduction.
Favorite sandwich choices are at least as informative as star signs.
A five-word text can reveal more drama than a whole voice note.
A date can include one completely nerdy detour.
Surprises should leave room to say “another time.”
People remember being listened to more than a perfectly clever closer.
Choosing where to stand in a group photo is practically detective work.
A nickname should retire the minute its owner stops laughing.
The best surprises come with a straightforward backup plan.
Some friendship milestones deserve an instant replay.
Saying “want to hang out?” is brave even when it sounds casual.
Voice notes should have chapter titles after the first few minutes.
The best dancer at a party is whoever makes beginners want to join.
Everyone deserves one mystery even if it's just a snack preference.
Trading favorites is nicer than grading each other's playlists.
The person at the center of a funny story should get first telling rights.
A vague plan with a real day beats a brilliant hypothetical date.
A perfectly timed invitation to join a conversation is underrated.
Good-natured rivals often make excellent teammates.
Direct questions work better than a committee analyzing six screenshots.
` },
  { game: "would-you-rather", rating: "G", group: "Everyday", lines: `
Return a priceless violin without anyone knowing|Find the owner of a small lost toy and see their reaction
Have a whole afternoon to explore one street|Spend a morning taking a train through five towns
Be the youngest person in a community orchestra|Be the oldest person in a beginner dance class
Be allowed a single enormous mural|Fill a town with tiny hidden paintings
Go somewhere new with a familiar guide|Show a newcomer around your favorite place
Name a real park after a good friend|Have someone write a song about your hometown
Be able to repair any broken toy|Be able to bring any struggling plant back to life
Eat one exceptional homemade meal every Sunday|Try a different street food every Tuesday
Design a garden for winter|Design a playground for rainy days
Receive a postcard every time a friend travels|Find a photo of home wherever you visit
Spend a year building a model railway|Spend a year recording all the sounds on your street
Always have a good question at the right moment|Always know when a friend needs a quiet minute
Share an orchard with your neighbors|Have a greenhouse entirely to yourself
Tour an empty theater from the roof down|Explore a train depot from its oldest engine onward
Be the person who starts a new tradition|Be the person who keeps an old one going
Have a studio with any tool you need|Have a teacher with time for any question
Be invited to a festival before the gates open|Be there when everyone packs it away
Own a shop that sells only your best invention|Run a stall that sells something different every day
Organize a search for a lost time capsule|Collect a new time capsule for people a century from now
Build a bench with an extraordinary view|Paint a bus shelter that brightens a dull street
Walk a familiar trail under a full moon|Walk a new trail as the sun rises
Preserve one old building the whole town loves|Build a new place everyone is welcome to use
Hear an orchestra from the conductor’s spot|Watch a stage crew from backstage
Design a kite with a friend|Be the first to fly one they designed for you
Learn to sketch exactly what you see|Describe any place so well someone could draw it
Have a perfect reading spot outdoors|Have a workshop worth staying inside for
Inherit a cookbook covered in handwritten notes|Inherit an atlas covered in hand-drawn routes
Grow a famous giant pumpkin|Breed a tiny flower that smells incredible
Wake up beside a lake in winter|Fall asleep near a meadow in summer
Help restore one spectacular painting|Teach a hundred people to paint their first picture
` },
  { game: "would-you-rather", rating: "G", group: "Imaginary", lines: `
Receive directions from beetles only|Take travel recommendations from clouds only
Own a staircase that ends in yesterday's weather|Own a cupboard that opens on tomorrow's breakfast
Become a cartographer for a floating continent|Be a translator for a kingdom of owls
Write a book whose illustrations breathe|Draw a map whose rivers actually flow
Send a thought to the moon once a month|Ask the ocean one question each spring
Ride an enormous moth on moonlit nights|Ride a tiny train through the roots of a forest
Have a cape woven from the northern lights|Have shoes that leave temporary constellations behind
Carry a sketchpad that draws new species|Carry a puzzle box that invents new colors
Open a café for migrating stars|Run a repair shop for worn-out rainbows
Have a key to every greenhouse in a lost kingdom|Be welcome at every campfire in an enchanted forest
Build a lighthouse for cloud ships|Tend a harbor for whales that travel between worlds
Get one message a year from an ancient oak|Receive one annual letter from your future garden
Catch a sunset in a jar and keep its light|Save a single ocean wave and hear it anywhere
Paint pictures that play gentle music|Compose melodies that briefly turn the air to color
Own a globe that hums when friends think of you|Own a compass that finds places you will love
Spend a day with a dinosaur egg sitter|Help a phoenix practice its first flight
Trade one sentence with a statue|Ask every gargoyle in the city to nod yes or no
Carry a pocket bridge only mice can cross|Carry a miniature boat that can fit a whole family
Be invited to a council of seasons|Watch the constellations rehearse their winter sky
Persuade a hill to move one meter|Teach a pebble a song it remembers forever
Explore a sea where the waves are made of petals|Walk a valley where the grass rings like chimes
Run the theater for a tiny kingdom|Design costumes for one mountain-sized giant
Read a scrapbook from a dragon's childhood|See an old map drawn by the wind
Make a home in an upside-down tree|Live on a friendly island that changes location
Deliver a package to the moon's far side|Return a lost compass to the center of the earth
Eat breakfast on a traveling cloud|Have dinner in a house that walks slowly around a lake
Meet the person who puts echoes in caves|Help the crew that hangs dew on spiderwebs
Light a candle that shows distant places|Ring a bell that lets distant friends hear your hello
Be the guardian of the smallest mountain|Be the gardener of the oldest seed
Ask a magic mirror about one forgotten day|Use a magic window to see one perfect morning anywhere
` },
  { game: "would-you-rather", rating: "PG", group: "Everyday", lines: `
Have your playlist chosen by the youngest guest|Have your outfit chosen by the oldest
Take the last empty seat at a table of mimes|Take the first turn at a very enthusiastic karaoke night
Win a spelling bee but misspell your name on the trophy|Win a dance contest with one move you cannot repeat
Have your accidental squeak become the band's intro|Have your sneeze become the school's doorbell
Be filmed rehearsing your victory celebration|Be filmed losing the game immediately afterward
Wear a squeaky shoe to a quiet reading|Wear an enormous hat to a windy picnic
Get thanked for a cake you did not bake|Get blamed for a pun you wish you had thought of
Keep accidentally bowing after small tasks|Hear scattered applause every time you sit down
Know all the lyrics except the final line|Know one amazing harmony but only at the wrong time
Queue two hours for a spectacularly average pastry|Skip the queue for a truly baffling mystery pastry
Be the first to try a new dance|Be the last person still doing the old one
Narrate the neighborhood pet parade|Judge a talent show for enthusiastic relatives
Drop a stack of empty boxes during a speech|Have your chair swivel slowly away mid-conversation
Be introduced by an overexcited announcer|Choose your own entrance music and discover it is too long
Carry a birthday balloon all day to keep the surprise|Wear a sash that says I Know A Secret
Have your shoes chirp every fifth step|Have your bag sigh when you open it
Win a hideous trophy that takes up half a shelf|Win a tiny ribbon you need a magnifier to read
Spend game night with an overconfident rules lawyer|Spend karaoke night with an even more confident crooner
Have to announce every snack as a chef|Have to review every drink like a sports commentator
Always overestimate the size of a gift bag|Always underestimate the length of a goodbye
Make the group photo while holding a giant fake fish|Miss the photo while guarding the fish
Turn up in fancy dress at a casual picnic|Turn up at fancy dress wearing exactly what the host wears every day
Have to read each menu like a dramatic poem|Have to give every order a movie title
Get a bad haircut the day before picture day|Wear a great hat nobody lets you take off
Lose a suitcase containing only weird souvenirs|Explain those souvenirs at a guesthouse lost-and-found
Attend a cooking class taught entirely in rhyme|Attend a dance class where the teacher speaks like a sports announcer
Receive a surprise hamper of tiny jams|Win one jar of jam so big it needs its own chair
Have a delivery rider compliment your ridiculous slippers|Have your class applaud your accidental dramatic entrance
Wear your favorite outfit with one enormous fake medal|Wear a neutral outfit with a hat shaped like a breakfast item
Make all the funny signs at a neighborhood race|Be in charge of naming its extremely ordinary obstacles
Win free lessons in your least favorite instrument|Become startlingly good at playing the paper-towel tube
Make one intentionally awful homemade movie|Be the enthusiastic critic reviewing twenty awful trailers
Get your autograph requested by mistake|Be recognized for the one talent you never intended to demonstrate
Start a local tradition of wearing paper crowns to brunch|Start a tradition of ending meetings with polite jazz hands
Have to defend a burned cake to a mock jury|Have to prosecute a perfectly innocent-looking pie
Be complimented all day on a jumper worn backward|Get one sincere compliment on the socks you meant as a joke
Own a desk chair that applauds every time you stand|Own a desk lamp that bows when you turn it off
Be the worst mime in a brilliant troupe|Be a brilliant mime performing at a radio station
Have trouble picking a team name but always win|Have the world's best team names and always finish second
Win a shop voucher that only covers novelty mugs|Win a year of tiny trophies for ordinary milestones
Live over a rehearsal room for nervous tap dancers|Live beside a very grand amateur bell-ringing club
Eat at a restaurant with a comically long menu|Eat at one where you have to say the dish's silly nickname
Have a terrible jingle get stuck in your head|Remember only the quiet part of an excellent song
Have a bag packed by a very practical grandparent|Have your snacks selected by an extremely dramatic cousin
Lose a harmless bet and wear a cardboard crown|Win the bet and deliver a ceremonial speech about it
Try to look cool while carrying twenty balloons|Try to look mysterious while carrying a tray of cupcakes
Be invited to judge a garden gnome pageant|Give the keynote speech at a novelty eraser convention
Get a round of applause every time you find your seat|Get a friendly little wave from every street performer
Lead a parade with a very slow drum|Bring up the rear with an exceptionally fast kazoo
Have every photo taken mid-blink look heroic|Have every serious photo turn into a perfect meme
` },
  { game: "would-you-rather", rating: "PG", group: "Imaginary", lines: `
Have a personal ghost who only rearranges fridge magnets|Have a goblin who keeps correcting your posture
Be advised by a talking hat with terrible timing|Be followed by a scarf that laughs at its own jokes
Attend a ball where the floor gives dancing lessons|Enter a kitchen where every spoon thinks it's the chef
Win an argument with a very smug parrot|Receive a sincere apology from a rude elevator
Be haunted by the recipe you forgot to save|Be chased by the catchy tune you invented
Gain a magic cloak that adds dramatic wind indoors|Gain invisible boots that insist on tap dancing
Summon a heroic hamster by sneezing|Summon a nervous dragon by saying excuse me
Have a tiny brass band accompany every compliment|Have one very serious gong announce your bad jokes
Be captain of a ship crewed by squirrels|Be mayor of a town where every pigeon has a vote
Sleep on a cloud that critiques your pajamas|Eat at a table that reads restaurant reviews aloud
Receive fan mail from a doorstop|Be offered a management job by the coat rack
Choose magic glasses that translate cat insults|Choose a hat that translates dog compliments
Become invisible except for your shoelaces|Become silent except for the swish of your jacket
Own a robot that succeeds but takes a bow every time|Own a robot that fails politely with excellent excuses
Hide from an ogre inside a squeaky wardrobe|Cross a sleeping dragon's room in tap shoes
Have a fairy godparent who specializes in packed lunches|Have a genie who grants only weather-related wishes
Win free travel on a teleporting office chair|Ride anywhere on an embarrassingly sparkly unicorn
Have every joke you tell echoed by a mountain|Have every question answered by a magic eight-ball poet
Trade voices with the doorbell|Trade dance moves with the washing machine
Have your dreams reviewed by a committee of ducks|Have your lunch graded by four opinionated clouds
Be rescued by a knight in inflatable armor|Be rescued by a wizard still reading the handbook
Be crowned champion of an invisible sport|Be elected treasurer of an imaginary nation
Feed a vending machine compliments for snacks|Pay a parking meter by performing impressions
Dress a dragon for a job interview|Coach a mummy before a first day at camp
Be the guest on a ghost's dull podcast|Be a recurring character in a robot's bad sitcom
Unlock a dragon's treasure by telling an original pun|Cross a troll bridge by accepting a very bad pun without groaning
Get advice from a penguin who has read many books|Get advice from a dictionary that has briefly met a penguin
Be a haunted house's chief squeak inspector|Run a costume shop for ghosts who insist they are already dressed
Turn every sneeze into one soap bubble|Turn every hiccup into a tiny spotlight
Borrow wings that only work while you're telling jokes|Borrow roller skates that only work while you're complimenting strangers' gardens
Be able to summon a sandwich but never pick its filling|Be able to summon a filling but have to supply both slices
Keep a pet cloud that rains indoors on Tuesdays|Keep a pet puddle that follows visitors home
Get chauffeured around by a very nervous robot vacuum|Get directions from a pigeon that refuses to admit it is lost
Have a room that straightens pictures but rearranges socks|Have one that folds socks but rotates every picture slightly
Win an enchanted trophy that gives award speeches for you|Wear a magic ribbon that whispers your past victories
Be interviewed live by a trio of badly disguised foxes|Play a quiz show against a parrot with too much confidence
Spend Halloween as a ghost who's scared of sheets|Spend a snow day as a snowman who can't stand hats
Be a wizard whose spells all involve toast|Be an inventor whose gadgets all make excellent doorstops
Have a personal moonbeam that makes entrances dramatic|Have echoing footsteps wherever you try to sneak
Join a choir of time-traveling chickens|Drum in a band made entirely of sentient saucepans
Get mail from your most opinionated shoe|Receive weekly newsletters from the spider under your porch
Choose one superpower that only works at breakfast|Choose a weaker one that activates whenever a cat yawns
Work in a bubble factory for mermaids|Repair squeaky gates at a castle of very light sleepers
Ride a rocket powered by collective giggling|Steer a ship by persuading the wind to change its mind
Have your joke repeated by a thunderstorm|Have your quietest observation embroidered by a flock of moths
Attend a magic school where pencils grade the teachers|Attend one where the classroom pets lead field trips
Be the first human on a planet of confident bakers|Be a visiting diplomat to a kingdom that communicates through jam
Be the director of a film starring only shadows|Be a caption writer for a silent film starring thunder
Have a doorway that makes every outfit look fancy|Have a hallway that makes every walk look athletic
Sleep beneath a ceiling that tells very slow jokes|Wake to a bedside lamp giving an optimistic traffic report
` },
  { game: "would-you-rather", rating: "PG-13", group: "Everyday", lines: `
Send a crush the unedited voice note|Accidentally send the three practice versions
Meet your date's entire friend group first|Show up early and make small talk with their sibling
Have a great date with painfully awkward photos|Have perfect photos from a deeply average date
Tell someone you were flirting and they missed it|Ask if they were flirting and find out they weren't
Show someone the nickname you saved them under|Let them see the playlist titled with their initials
Receive an anonymous valentine with a typo|Receive a signed valentine with an absolutely awful pun
Get asked out during a team presentation|Ask someone out just before the bus arrives
Sit between two exes on a short ride|Share a long dinner with two people who deny they're dating
Have your profile written by your best friend|Have your profile pictures picked by a former teacher
Learn you're someone's school crush after graduation|Learn it during the longest assembly of the year
Share headphones with someone who skips every song|Trade playlists with someone who rates every track
Lose your nerve during a grand declaration|Commit to a tiny romantic gesture nobody understands
Have a date who arrives forty minutes early|Have a date who sends eight updates about being ten minutes late
Be a third wheel who gets the best seat|Be the wing person who gets all the awkward follow-up questions
Flash the perfect smile with food in your teeth|Tell a brilliant story with the wrong person's name
Find out your crush loves your least favorite show|Find out you're competing for the same fan-club role
Be rumored to be dating your debate rival|Be cast opposite them in a genuinely corny love scene
Ask out someone with plenty of confidence but no plan|Plan the perfect outing and ask in a complete whisper
Have a first date at a family-run café where everyone knows you|Go somewhere new and discover it's quiz finals night
Survive a long breakup monologue from a one-date acquaintance|Give a gentle rejection that takes four drafts to phrase
Wait for a nervous person to ask you out|Ask the question yourself and catch them mid-sandwich
Give up screenshots for a month|Let your friends give dating advice only in rhyming couplets
Show your most earnest old playlist|Read your most dramatic old review
Accidentally wear the same outfit as your crush|Accidentally dress like their favorite fictional villain
Get a sincere compliment at terrible volume|Get a wildly ambiguous compliment in a very sweet voice
Date someone who competes over absolutely everything|Date someone whose answer to every plan is “whatever you want”
Have your confident first message autocorrected into a recipe|Accidentally send the group chat your painstaking message analysis
Show a first date your first ever selfie|Hand them your current queue of saved-for-later videos
Have an ex-crush become your lab partner|Have a current crush become your strict debate judge
Be asked about your love life by an eerily observant child|Be interviewed by a dramatic friend pretending to host a podcast
Wear a couple's costume with a strictly platonic friend|Turn up in the same solo costume as your crush
Have a long meaningful conversation during a terrible film|Have an excellent film stop a promising conversation
Go out with someone who posts every shared snack|Go out with someone who never tells their friends you exist
Get recognized from an awkward local ad|Go unrecognized while trying to collect a prize you actually earned
Receive a heartfelt handwritten note with the wrong date|Get a beautifully edited video dedication that spells your name wrong
Have a group project with your favorite rival|Do a duet with someone whose flirting you cannot decipher
Be told immediately when you're being annoying|Receive gentle hints so subtle you miss half of them
Plan the perfect first-date outfit and forget your umbrella|Bring every practical item and discover you are dramatically overdressed
Get caught dancing to your own playlist before a date|Get caught practicing your relaxed greeting in a window reflection
Date a gifted improviser who cannot plan anything|Date a brilliant planner who needs notice before every joke
Have an absolute disaster date that becomes a great friendship|Have a flawless first date with no spark at all
Be famous in one friend's group chat|Be a total mystery to a whole room that somehow knows your nickname
Be surprised with a public serenade|Have to explain privately why serenades make you nervous
Make the first move every time|Have to wait while everyone else admits a crush first
Have a crush who dresses exactly like a younger you|Have one whose parents own the café you visit daily
Trade embarrassing voice notes to break the ice|Trade photos of your least successful cooking attempts
Let a well-meaning cousin choose your party outfit|Let a best friend pick the conversation starter
Be caught staring at a crush by their parent|Get mistaken for their partner by a very friendly stranger
Have all your best jokes sound a little rehearsed|Always tell honest stories with one terrible impression
Overhear a kind private compliment|Get a wild public compliment nobody quite understands
` },
  { game: "would-you-rather", rating: "PG-13", group: "Imaginary", lines: `
Have a glowing sign appear when you have a crush|Hear an orchestral swell whenever someone likes you back
See a compatibility score for every fictional date|Get one prediction about how any real friendship will grow
Get a redo of one awkward introduction|Get subtitles for one conversation you misread
Have a truth-telling hoodie that blushes for you|Have charm-enhancing shoes that squeak during flirting
Date a time traveler who spoils every finale|Date a mind reader who insists they never peek
Live through one week as the lead in a cheesy teen drama|Spend a month as the sarcastic best friend in the sequel
Give your reflection one veto over a text|Give your imaginary publicist one veto over an outfit
Get a hologram of your perfect comeback too late|Get a mysterious note that warns you when a pun won't land
Have every secret crush turned into a crossword clue|Have every failed flirt immortalized as abstract art
Attend a school where small talk is banned|Attend one where people announce their conversation goals
Own a rewind button for awkward waves|Own a mute button for accidentally oversharing
Have a tiny violin play whenever you feel jealous|Have confetti appear when you finally admit a crush
Get the charm of a fictional spy but their terrible cover stories|Get a poet's eloquence but only for apologies
Have your favorite sitcom cast stage your first date|Have a nature narrator describe the body language
Hear the next sentence someone hopes you'll say|Know precisely when they're ready to change the subject
Have a magical invitation to one person's dream picnic|Get a postcard from whoever next makes you blush
Be able to delete one group-chat message from memory|Be able to send one perfect anonymous compliment
Be followed by subtitles that overexplain your jokes|Be followed by stage directions for your awkward pauses
Win a flirting duel at a fantasy ball|Win an argument with a sentient dating algorithm
Let Cupid choose your karaoke duet|Let a mischievous fortune teller choose the date venue
Have a talking mirror hype up every outfit|Have a magical coat whisper when it's time to leave
See how each date would review the venue|See what title a film critic would give the date
Swap one embarrassing memory for a great dance move|Keep all the memories and get a standing invitation to leave the dance floor
Attend a prom for superheroes with strict secret identities|Attend a dance for ghosts who know every embarrassing local legend
Get a perfect apology from an imaginary rival|Offer a perfect apology to a character you rooted against
Have an arrow over your head point toward your crush|Have a little light switch on when somebody uses your nickname
Live in a musical where your internal monologue gets a solo|Live in a sitcom where everyone gets to hear your laugh track
Open a fortune cookie that tells you when your next awkward moment happens|Own a calendar that forecasts excellent hair days
Read a message from your first crush five years from now|Send your younger self one sentence before a big school dance
Be an apprentice Cupid with terrible aim|Be an expert advice columnist who can't tell when someone likes them
Have a magic pencil that improves pickup lines|Have a phone that warns you before an overlong explanation
Visit a parallel universe where you asked a crush out|Visit one where you joined a completely different friend group
Hear the soundtrack someone associates with your arrival|See the cover art for a playlist about your last hangout
Have a cape that flutters only when you feel awkward|Have shoes that sparkle whenever you tell a small social lie
Be able to pause a date to think of a question|Be able to rewind one attempt at saying goodbye
Win a year's worth of spotless group photos|Have one photo recover the feeling of an excellent night exactly
Buy gum that gives ten minutes of courage|Drink tea that makes any awkward silence feel peaceful
Get one text translated into plain intentions|Get your own subtly flirty message translated so nobody misses it
Know the perfect thoughtful gift for one mystery person|Know exactly who appreciated a gift you once worried about
Borrow a rom-com lead's wardrobe for a day|Borrow a fictional detective's ability to notice tiny details
Have butterflies literally flutter from your pockets|Have your cheeks play two seconds of dramatic music when you blush
Be able to choose the weather for one movie-style confession|Pick the perfect song for one shy dance
Meet your future self right after a disastrous date|Meet a past crush right before their own big confession
Have friends use a magic remote to cheer from afar|Have them send one very helpful subtitle during a tricky conversation
Be the star of a mockumentary about a school crush|Be the narrator who keeps misreading its obvious signs
Have an enchanted notebook list your five most charming traits|Have it cross out one habit that ruins your best conversations
Turn every awkward message into a beautiful tiny painting|Turn one intense argument into an extremely bad poem
Be gifted a pocket-sized cheering squad that sings off-key|Get one perfectly timed approving nod from a talking moon
Read the official subtitles for the conversation you missed|Receive a movie trailer for your next completely ordinary hangout
Find a telescope that only shows old school dances|Find a radio that plays unsent dedications from fictional couples
` },
];

// The existing all-ages pack remains intact, including IDs, parts and settings.
export const publicDecks: Record<string, Record<PublicRating, Entry[]>> = Object.fromEntries(
  ratedSlugs.map((slug) => [slug, { G: [...original[slug]], PG: [], "PG-13": [] }])
);
for (const block of blocks) {
  if (block.rating === "R") throw new Error("Unexpected rating in public social collection");
  publicDecks[block.game][block.rating].push(...socialCards(block));
}

import { banks as people } from "@/packs/people/content";
import { banks as bluffing } from "@/packs/private/content";
import type { Entry } from "@/lib/types";
import type { PublicRating } from "@/lib/ratings";
import { eventRows } from "./events-format";

export const publicDecks: Record<string, Record<PublicRating, Entry[]>> = {
  "draft-your-crew": {
    "G": [...people["draft-your-crew"], ...eventRows("draft-your-crew", "G", `
Restore a silent clock in the town square.|Clockmaker|Bell tuner|Ladder spotter
Guide a lost whale-shaped balloon home.|Wind reader|Ribbon wrangler|Landing scout
Make a museum exhibit that fits in a thimble.|Miniaturist|Magnifying guide|Exhibit historian
Run a seed library in a treehouse.|Seed sorter|Lending clerk|Tree caretaker
Translate a song found on an ancient shell.|Shell listener|Rhythm scholar|Coast guide
Open an inn for migrating butterflies.|Nectar chef|Flower gardener|Weather watcher
Design the first postcard from a moving cloud.|Sky artist|Roving poet|Mail pilot
Repair a stage before the school orchestra arrives.|Platform carpenter|Acoustic tester|Instrument mover
Build a lantern trail through a paper forest.|Lantern maker|Paper sculptor|Trail mapper
Print a newspaper for an island of friendly giants.|Field reporter|Big-type designer|Giant bicycle courier
Find the spring that fills a rainbow lake.|Watershed guide|Color recorder|Boat captain
Organize sports day for a family of tortoises.|Course planner|Snack steward|Patient commentator
Deliver a harp to a hilltop concert.|Harp carrier|Hill guide|String tuner
Construct a castle from giant book-shaped blocks.|Blueprint artist|Block crane driver|Library adviser
Teach an observatory to host daylight visitors.|Sun model builder|Tour guide|Shade planner
Map a walking route for toy robots.|Pavement scout|Battery planner|Miniature cartographer
Move a botanical garden into a glass train.|Plant porter|Humidity expert|Train driver
Celebrate a town's hundredth sunrise festival.|Banner painter|Sunrise caller|Breakfast captain
Stage a play in the windows of a dollhouse.|Set miniaturist|Voice actor|Window light operator
Start a choir inside a cave with five echoes.|Echo listener|Conductor|Trail guide
Pack a box of messages for a future village.|Message collector|Box builder|Archivist
Help a cloud find its shape for a portrait.|Cloud coach|Sky painter|Wind observer
Set up a family chess tournament in a park.|Bracket maker|Giant piece carver|Chess referee
Reopen an old mill as a bread classroom.|Mill engineer|Wheat grower|Baking teacher
Create a guidebook to imaginary birds.|Feather illustrator|Song transcriber|Trail expert
Arrange a picnic on a very long bridge.|Blanket coordinator|Crossing guide|Lunch packer
Bring a tiny theater to a mountain village.|Portable stage builder|Script reader|Journey navigator
Publish a map that can be read by touch.|Texture designer|Route surveyor|Reader tester
Open a workshop for instruments made of water.|Pitch tester|Bowl builder|Concert host
Teach a shy dragon to run a pottery kiln.|Clay artist|Flame coach|Glaze painter
Run a book exchange on a canal boat.|Bookkeeper|Canal pilot|Dock announcer
Present an awards show for helpful trees.|Tree naturalist|Award carver|Ceremony host
Collect recipes for a neighborhood cookbook.|Recipe interviewer|Test cook|Page designer
Paint an alphabet mural on a school fence.|Letter artist|Color mixer|Spacing scout
Take a group of ducks on a pretend train vacation.|Duck guide|Ticket puncher|Water stop planner
Run a village fair after the wind scatters every sign.|Sign tracker|Map reader|Visitor guide
Record a lullaby made only from outdoor sounds.|Field recordist|Sound arranger|Sleepy listener
Deliver ice sculptures to a winter lantern walk.|Ice carver|Cold storage keeper|Sled pilot
Restore the missing colors to a stained-glass window.|Glass artist|Color matcher|Window historian
Build a reading room in an old railway carriage.|Shelf carpenter|Rail historian|Book selector
Design a stamp for every season in one town.|Season observer|Stamp artist|Post office tester
Teach a friendly robot to host a tea party.|Table planner|Etiquette teacher|Teacup engineer
Organize a lighthouse message relay.|Light operator|Signal reader|Harbor watcher
Plant a maze shaped like a singing bird.|Hedge artist|Route mapper|Maze tester
Create a pop-up village from folded paper.|Origami builder|Town planner|Street storyteller
Set up a night garden for stargazers.|Dark-path guide|Night gardener|Sky narrator
Help a children's choir perform from a boat.|Choir director|Boat pilot|Floating stagehand
Send a pocket telescope around the neighborhood.|Lens caretaker|Borrowing organizer|Star guide
Build a miniature bridge that carries a parade of ants.|Ant observer|Bridge builder|Food route planner
Prepare a thank-you concert for a rainstorm.|Rain drummer|Shelter designer|Song arranger
Organize a field guide to little urban gardens.|Garden scout|Sketch artist|Local interviewer
Run a train station for travelers no taller than pencils.|Miniature conductor|Tiny porter|Platform announcer
Bring a lost constellation back to a planetarium.|Star historian|Projection artist|Narrator
Draw a children's map of sounds around a lake.|Shore walker|Sound namer|Map artist
Set up a shop trading stories for flower seeds.|Story listener|Seed curator|Shop sign painter
Turn a fallen branch into a neighborhood sculpture.|Wood inspector|Sculptor|Display designer
Launch a parade for a library's first birthday.|Float builder|Book character actor|Parade marshal
Get a group of puppets ready for a weather forecast.|Puppet handler|Cloud chart artist|Studio caller
Host a breakfast for visiting planets.|Orbit host|Space chef|Seat planner
Return three toy boats to the right pond.|Boat identifier|Pond navigator|Sail mender
Open a workshop teaching dragons to knit.|Needle maker|Pattern teacher|Yarn keeper
Hold a contest for the quietest musical instrument.|Instrument inventor|Sound judge|Silent announcer
Arrange a tea tasting for storybook owls.|Night host|Tea blender|Perch builder
Build a tiny train powered by wishes.|Wish collector|Track designer|Ticket poet
Paint a welcome sign for travelers arriving by balloon.|Sky spotter|Sign painter|Landing guide
Lead a museum field trip for curious dogs.|Canine guide|Exhibit interpreter|Treat keeper
Rebuild a clock face with pictures instead of numbers.|Picture artist|Clock technician|Time reader
Put on a play about the river that runs through town.|River historian|Stage designer|Story performer
Design a summer camp for migrating songbirds.|Flight planner|Nest builder|Song coach
Send an illustrated thank-you note to every cloud.|Cloud observer|Note artist|Sky postmaster
Transform a bus stop into a tiny poetry corner.|Bench builder|Poem curator|Reading host
Open a friendly help desk for misplaced toys.|Toy identifier|Message taker|Reunion host
Return a bell to a clockwork elephant.|Bell polisher|Gear specialist|Elephant guide
Build a traveling science show about shadows.|Light operator|Shadow actor|Experiment guide
Invite a choir of frogs to a pond-side recital.|Pond scout|Croak conductor|Program writer
Prepare a picnic feast for invisible guests.|Place setter|Menu maker|Invisible guest guide
Take a choir of tiny bells to a mountain festival.|Bell carrier|Trail navigator|Melody conductor
Organize a story exchange between two distant villages.|Story collector|Parcel keeper|Reading host
Create a gallery of hand-painted neighborhood tiles.|Tile artist|Wall planner|Opening guide
Help a village catch its first rainbow in a photograph.|Sky watcher|Camera operator|Hill scout
`)],
    "PG": eventRows("draft-your-crew", "PG", `
Stage a courtroom drama about a missing crouton.|Crumb detective|Salad attorney|Breadstick judge
Open a gym for extremely lazy sloths.|Nap scheduler|Stretch coach|Morale drummer
Produce a breaking-news show about a squeaky sneaker.|Shoe correspondent|Squeak analyst|News anchor
Teach a parrot enough manners to host an awards night.|Speech writer|Parrot coach|Award catcher
Save a birthday cake whose candles keep telling jokes.|Joke editor|Cake stabilizer|Ceremony wrangler
Run an escape room for guests who keep losing the key.|Puzzle builder|Key tracker|Hint giver
Get a noodle monster ready for its school photo.|Hair twirler|Sauce stylist|Photographer
Make a sports film about a marble that refuses to roll.|Marble coach|Ramp builder|Slow-motion director
Open a hotline for politely haunted furniture.|Ghost interviewer|Furniture expert|Call dispatcher
Organize a synchronized backward-walking parade.|Route spotter|Walk coach|March caller
Launch a pet-rock talent agency.|Rock scout|Glamour photographer|Talent booker
Put on a fashion show for inflatable dinosaurs.|Air pump chief|Runway wrangler|Fashion critic
Operate an amusement park where every ride is three inches tall.|Tiny engineer|Ticket artist|Miniature thrill tester
Deliver an enormous sandwich through a narrow hallway.|Bread planner|Door measurer|Filling catcher
Rename a school whose mascot is a shrugging turnip.|Mascot coach|Name inventor|School announcer
Stage a cooking show where the host can only whisper.|Quiet chef|Subtitle writer|Microphone operator
Launch a band made up entirely of toy kazoos.|Kazoo tuner|Hype manager|Lead soloist
Organize a featherweight pillow wrestling league.|Pillow referee|Cushion trainer|Ring announcer
Run an overbooked hotel for invisible friends.|Room finder|Imaginary guest liaison|Night clerk
Find out why a scarecrow keeps receiving fan mail.|Field reporter|Letter sorter|Scarecrow agent
Teach a rescue dog to quit stealing the closing scene.|Dog coach|Prop guardian|Patient director
Build a theme park for very nervous daredevils.|Gentle ride engineer|Courage coach|Quiet hype host
Put on a musical about a sock that shrank in the wash.|Sock actor|Washer percussionist|Costume stretcher
Open a drive-through restaurant for tricycles.|Trike traffic guide|Snack chef|Low-window engineer
Enter a sandcastle contest with a castle that looks like toast.|Crumb sculptor|Sand architect|Judge charmer
Repair a cardboard robot after it sits in pudding.|Cardboard medic|Pudding analyst|Robot movement coach
Market a perfume that smells faintly of trampoline.|Scent mixer|Ad poet|Bounce tester
Win back a school trophy from a competitive goat.|Goat negotiator|Prize transporter|Rules reader
Judge a fair where every ribbon was printed upside down.|Ribbon fixer|Exhibit judge|Upside-down announcement reader
Give a very self-important snowman a press conference.|Snow spokesperson|Question wrangler|Shade keeper
Launch a fake weather report for one particularly damp sock.|Sock meteorologist|Studio reader|Laundry correspondent
Train a snail for a sports commercial.|Snail coach|Action camera operator|Tiny sponsor rep
Put on a puppet show for an audience of puppets.|Audience wrangler|Puppet cast director|String detangler
Create a pizza-shaped hot-air balloon for a parade.|Slice designer|Balloon pilot|Topping painter
Run a detective agency for lost lunchbox snacks.|Lunch inspector|Snack witness interviewer|Trail reader
Host a cooking duel using only squeaky toy ingredients.|Toy chef|Squeak judge|Duel host
Sell tickets to a museum of things that rolled under the sofa.|Dust curator|Tiny item restorer|Museum barker
Organize a mini golf championship on a picnic blanket.|Crumb hazard builder|Putter coach|Blanket referee
Give a whoopee cushion its own prestige documentary.|Cushion historian|Sound recorder|Straight-faced narrator
Start a newspaper written by bored housecats.|Feline editor|Window reporter|Pawprint printer
Help a comic-book villain retire and open a bakery.|Logo redesign lead|Villain publicist|Pastry trainer
Get a giant rubber duck through its first passport photo.|Pose coach|Lens cleaner|Duck handler
Host a festival for the world's least impressive superpowers.|Talent scout|Tiny stage manager|Cheer captain
Organize a marching band entirely in slippers.|Quiet drummer|Slipper fitter|March director
Turn an overgrown lawn into a tribute to a potato.|Lawn artist|Spud historian|Aerial photographer
Run a snack stand at a championship staring contest.|Quiet server|Crunch control lead|Blink referee
Produce an opera about a stubborn jar lid.|Jar soprano|Twist choreographer|Kitchen conductor
Design an emergency escape route for a cake that grew legs.|Cake tracker|Frosting negotiator|Exit planner
Train a group of penguins to act like bored commuters.|Penguin director|Suitcase handler|Rush-hour coach
Launch a quiz show judged by a sleepy hamster.|Wheel operator|Question reader|Hamster interpreter
Convince a friendly giant to stop borrowing the school's seesaw.|Seesaw engineer|Giant diplomat|Playground advocate
Send a mascot to an event with no hint what sport it represents.|Mascot stylist|Sport guesser|Emergency cheerleader
Run a puppet newsroom during a glitter shortage.|Glitter correspondent|Puppet anchor|Emergency craft expert
Hold auditions for a talking fridge's new voice.|Voice director|Snack consultant|Cold reading actor
Make a music video with a lead dancer in flippers.|Flipper choreographer|Slip spotter|Music director
Help an inflatable crown win a royal fashion prize.|Crown pumper|Royal stylist|Award lobbyist
Repair a squeaky floor before a silent disco rehearsal.|Floor finder|Sneaker tester|Silent DJ
Create a motivational poster for a very bored traffic cone.|Cone coach|Poster model|Headline writer
Plan a parade celebrating almost finishing things.|Half-float designer|Nearly-ready caller|Cleanup finisher
Reopen a clown car as a tiny community center.|Seat planner|Honk tuner|Activity host
Host a serious design conference about noodle shapes.|Noodle researcher|Model builder|Panel moderator
Recover a garden gnome's missing first-place medal.|Gnome detective|Garden scout|Metal polisher
Organize a marathon for wind-up toys.|Wind-up mechanic|Toy lane marshal|Finish camera judge
Make a film starring a sandwich bag caught in the breeze.|Bag wrangler|Wind reader|Nature narrator
Prepare a theme dinner for dragons afraid of spicy food.|Flame-proof menu planner|Cool dessert chef|Dragon host
Run a shoe store for centipedes with different tastes.|Size measurer|Lace expert|Style diplomat
Host a live radio play in a bakery full of loud mixers.|Mixer silencer|Voice actor|Foley baker
Build a giant accordion for a frog folk band.|Bellows maker|Frog conductor|Stage engineer
Run a beauty pageant for remarkably ordinary pebbles.|Pebble judge|Sparkle spotter|Pageant host
Hold a job fair for monsters with poor timing.|Monster recruiter|Clock coach|Interview partner
Package a board game all about getting the packaging open.|Box designer|Rule breaker|Unwrapping tester
Host a cloud-watching competition with no clouds.|Imagination coach|Sky commentator|Patient judge
Produce sports commentary for a very slow escalator.|Escalator analyst|Play-by-play host|Slow-motion camera lead
Help a magician's hat get a solo show.|Hat agent|Rabbit understudy|Stagehand
Run a relay race where the baton is an imaginary spoon.|Spoon mime|Handoff coach|Honor-system referee
Put together an emergency backup band for a wind-up monkey.|Cymbal specialist|Toy mechanic|Show promoter
Design a museum where every exhibit is mildly wobbly.|Wobble curator|Balance engineer|Visitor guide
Promote a holiday honoring rolled-up sleeves.|Sleeve stylist|Calendar editor|Poster designer
Stage a cooking contest with judges wearing oven mitts.|Mitted judge guide|Plating chef|Score reader
Create a map of the best echo spots for terrible jokes.|Echo scout|Pun tester|Map designer
Sell cinema tickets to a documentary about waiting for toast.|Toast critic|Lobby host|Trailer editor
Teach an invisible athlete to pose for a team photo.|Pose caller|Uniform arranger|Patient photographer
Run a lost-and-found for objects nobody remembers losing.|Object namer|Memory coach|Receipt keeper
Build a quiet drum kit for late-night mouse rehearsals.|Drum muffler|Mouse arranger|Volume inspector
Carry a pudding sculpture through a bouncy castle.|Bounce reader|Pudding stabilizer|Door wrangler
Create a shop selling souvenirs from trips never taken.|Fake postcard writer|Odd souvenir buyer|Story consultant
Hold a serious debate on whether soup deserves pockets.|Soup advocate|Pocket expert|Debate moderator
Put on a talent show in a hallway full of hiccups.|Hiccup conductor|Timing coach|Unflappable host
Teach a robot to say “ta-da” convincingly.|Voice coach|Grand gesture designer|Surprise tester
Prepare an octopus for a knitting race.|Needle distributor|Tentacle coordinator|Stitch referee
Plan the launch of a restaurant that serves dessert first and last.|Dessert architect|Queue organizer|Menu poet
Host a pet talent night for toys that cannot move.|Toy voice actor|Talent narrator|Stage mover
Produce an album of extremely polite honking.|Horn soloist|Politeness coach|Recording engineer
Get a fog machine cast as a romance movie lead.|Fog agent|Lighting designer|Love scene director
Guide an alien through a discount costume warehouse.|Earth fashion translator|Bargain scout|Costume fitter
Organize the first International Lint Games.|Lint collector|Tiny athlete trainer|Games announcer
Run a winter sports clinic for gingerbread people.|Cookie coach|Icing repair tech|Tiny ski fitter
Launch a delivery service powered by escaped birthday balloons.|Ribbon dispatcher|Wind navigator|Landing catcher
Open an etiquette school for party poppers.|Timing teacher|Streamer wrangler|Surprise host
Award a medal for the town's most confusing roundabout.|Traffic observer|Medal designer|Bewildered guide
`),
    "PG-13": eventRows("draft-your-crew", "PG-13", `
Rescue prom after the slow-dance playlist becomes doorbell sounds.|Backup DJ|Doorbell remixer|Dance-floor host
Turn an accidental vague post into a movie teaser.|Caption editor|Rumor manager|Trailer director
Stage a fictional reunion between rival fan accounts.|Truce broker|Receipt librarian|Livestream host
Get two shy protagonists through a silent first date.|Gesture coach|Date planner|Awkwardness interpreter
Find which fictional classmate sent the anonymous hallway serenade.|Lyric detective|Hallway scout|Secret admirer confidant
Launch a school paper without printing anyone's crush.|Privacy editor|Gossip filter|Advice columnist
Rehearse a dramatic exit in a room with a revolving door.|Exit coach|Door wrangler|Dignity restorer
Give an ancient statue a convincing dating bio.|Profile writer|Statue photographer|Match screener
Help an alien recognize when a fictional text is flirting.|Emoji linguist|Human dating adviser|Alien tutor
Design a dance for people who regret their outfit together.|Costume rescuer|Comfort DJ|Photo booth director
Save two rival clubs from wearing identical costumes to the fair.|Costume remixer|Club diplomat|Fair announcer
Stage a very tense debate over who gets the aux cord.|Playlist advocate|Diplomatic DJ|Clock referee
Pitch a musical about accidentally liking an old picture.|Chorus writer|Panic choreographer|Phone prop maker
Break up a fictional love triangle between three chess pieces.|Board mediator|Romantic historian|Move analyst
Create a breakup playlist for two rival ice cream shops.|Flavor correspondent|Song curator|Truce publicist
Launch a dating show where contestants can only send stickers.|Sticker artist|Message interpreter|Show host
Organize a secret admirer note delivery system with read receipts.|Note carrier|Receipt keeper|Privacy guardian
Turn a truly awful school portrait into an album cover.|Cover artist|Embarrassment coach|Track namer
Arrange an apology tour for a fictional spoiler king.|Apology writer|Fan liaison|Tour coordinator
Help a teen vampire attend a daylight picnic date.|Shade engineer|Picnic stylist|Vampire wingman
Create a fake crush to distract an imaginary tabloid.|Fiction writer|Decoy stylist|Rumor analyst
Bring three fandoms together for a spoiler-free festival.|Spoiler censor|Fan diplomat|Schedule planner
Produce a movie about the wrong note in the wrong locker.|Locker prop master|Note writer|Rom-com director
Guide two fictional rivals through a class presentation.|Slide editor|Peacekeeper|Presenter coach
Run an outfit rescue station outside a costume dance.|Hem fixer|Style counselor|Mirror attendant
Teach a nervous robot how to deliver a non-weird compliment.|Compliment writer|Tone coach|Robot programmer
Publish a field guide to all the meanings of “sure”.|Text analyst|Tone illustrator|Context editor
Host an awards show for unused first-message drafts.|Draft curator|Reenactment actor|Trophy presenter
Reintroduce two fictional characters who have forgotten each other's names.|Name detective|Conversation starter|Discreet prompter
Create an escape room about getting out of a bad first date.|Date scenario writer|Clue builder|Escape referee
Fix a photo booth that captions every pose “awkward”.|Caption engineer|Pose director|Calm spokesperson
Plan a double date for two rival superhero teams.|Identity keeper|Neutral venue scout|Superpower referee
Undo a fictional wizard's accidentally romantic spell on a greeting card.|Spell reader|Card designer|Wordsmith
Turn an accidentally overheard crush confession into a radio play.|Privacy editor|Voice actor|Sound designer
Run a seminar on disagreeing without starting a fandom war.|Comment moderator|Hot-take translator|Peace summit host
Launch a perfume line inspired by missed signals.|Scent chemist|Signal decoder|Ad copywriter
Guide a movie character through meeting seven protective best friends.|Friendship diplomat|Memory coach|Snack liaison
Find out who switched the breakup song with the pep rally anthem.|Playlist detective|Rally coordinator|Backup anthem singer
Save a class trip from an extremely revealing seating plan.|Seat swapper|Friendship mapper|Bus captain
Plan an ironic school dance so sincere everybody actually has fun.|Irony editor|Decor designer|Dance captain
Create a fictional dating reality show for historical punctuation.|Comma stylist|Question mark coach|Show narrator
Run an advice line for fictional characters stuck in bad love triangles.|Plot therapist|Trope detective|Call handler
Help a mascot confess a harmless crush without removing its giant head.|Sign writer|Mascot gesture coach|Wingman
Win a pretend election for Least Awkward Wingman.|Campaign poet|Compliment tester|Debate coach
Rebuild a surprise party after the invitation lands in the wrong chat.|Cover story writer|Guest herder|Surprise restorer
Write a crisis plan for the world's first emoji misunderstanding museum.|Exhibit translator|Apology curator|Tour host
Create a romance comic using only signs on public transport.|Sign collector|Panel artist|Story editor
Debut a fictional band's apology single after a prank goes flat.|Lyric writer|Producer|Skeptical fan
Host a workshop for imaginary teens who only communicate in dramatic sighs.|Sigh interpreter|Gesture coach|Drama facilitator
Bring a school dance floor back from the dreaded empty circle.|First dancer|Friendly DJ|Circle breaker
Build a time machine to take back one unfortunate yearbook quote.|Quote editor|Time navigator|Timeline guard
Run a library where you can borrow a smooth comeback for tomorrow.|Comeback librarian|Timing adviser|Loan clerk
Save the student council debate when both speeches are about the same crush.|Speech coach|Subject changer|Debate host
Film a first date at a carnival where every win is a giant plushie.|Prize carrier|Date director|Ride coordinator
Plan a public reveal for two superheroes secretly dating.|Identity adviser|Reveal choreographer|Hero publicist
Resolve a fake feud between the school DJ and a playlist algorithm.|DJ advocate|Algorithm translator|Music judge
Turn an awkward wave at a stranger into a dance trend.|Wave choreographer|Video editor|Trend skeptic
Design a yearbook cover that won't launch a rumor.|Cover artist|Rumor spotter|Caption editor
Arrange a blind date for two fictional detectives who vet everyone.|Alibi matchmaker|Clue menu planner|Suspicion referee
Cast a teen drama entirely from objects inside a locker.|Casting director|Locker stylist|Drama writer
Create a competition for giving the least awkward compliment.|Compliment coach|Cringe judge|Contest emcee
Run a carnival booth where awkward texts become tiny poems.|Text poet|Rhythm reader|Booth barker
Rescue a fictional study group after the homework turns into dating advice.|Problem setter|Advice filter|Group chair
Make a documentary about a hoodie borrowed for three school years.|Hoodie historian|Borrower interviewer|Continuity editor
Turn matching outfits from a disaster into an intentional band debut.|Outfit coordinator|Band namer|Surprise publicist
Host a debate on whether eyeball emojis are legally flirting.|Emoji advocate|Skeptical witness|Debate moderator
Choreograph two fictional exes dodging each other at a tiny party.|Room mapper|Movement coach|Exit caller
Organize a crush-free night for a fairy godparent on vacation.|Spell blocker|Activity planner|Fairy guide
Help a karaoke singer recover after dedicating the song to the wrong character.|Dedication editor|Backup singer|Audience charmer
Invent a school hallway etiquette guide for time travelers.|Hallway guide|Slang interpreter|History checker
Create a celebrity romance rumor about two perfectly boring pencil cases.|Pencil publicist|Tabloid writer|Denial specialist
Host a celebration for characters finally leaving their talking stage.|Celebration planner|Milestone announcer|Awkward toast giver
Save a confession scene after the school bell refuses to stop ringing.|Bell technician|Scene director|Message carrier
Rebrand a week-old inside joke before it becomes a meme no one understands.|Context keeper|Meme editor|Joke archivist
Teach a fictional prince to ask for a date without issuing a royal decree.|Protocol editor|Flirting tutor|Royal adviser
Run a cleanup crew after a fictional oversharer commandeers the announcements.|Apology editor|Privacy lead|Announcement producer
Give a shy ghost a social presence without revealing its haunted address.|Ghost photographer|Privacy stylist|Bio writer
Turn an accidental-like story into a courtroom comedy.|Double-tap witness|Comedy attorney|Evidence illustrator
Host a school dance where everyone only knows the chorus.|Chorus DJ|Dance teacher|Lyric prompter
Coach a fictional third wheel for a very dramatic love story finale.|Exit planner|One-liner writer|Camera wrangler
Create a gift exchange between two rival group chats.|Gift matcher|Neutral courier|Truce coordinator
Rewrite a film's clumsy breakup to keep both characters' dignity.|Dialogue editor|Emotional continuity lead|Scene director
Stage an honest fashion show for outfits people wore to impress a crush.|Outfit historian|Confidence coach|Runway announcer
Organize an award for the most harmless petty grudge in fiction.|Grudge researcher|Trophy designer|Peace referee
Get a diary back to its fictional author without reading it.|Cover identifier|Safe courier|Meeting coordinator
Direct a silent film about being accidentally added to a group chat.|Expression coach|Title card writer|Typing sound artist
Invent a dating etiquette course for two fictional rival mascots.|Mascot tutor|Costume translator|Roleplay partner
Run a check-in desk for people escaping a very awkward scene.|Exit greeter|Quiet corner planner|Cover story writer
Coordinate the friendship bracelet handoff before three fake crushes see it.|Bracelet maker|Timing scout|Handoff captain
Save a homecoming photo archive from absolutely terrible captions.|Photo sorter|Caption rescuer|Names verifier
Get a fictional rom-com's sidekick fairly credited for the whole plot.|Sidekick agent|Plot historian|Awards voter
Set up a fake advice desk for mixed messages from outer space.|Signal reader|Flirtation skeptic|Alien pen pal
Organize a theme week dedicated to embarrassing but harmless old usernames.|Username curator|Theme stylist|Privacy editor
Adapt a rumor mill into a theater that only performs fictional gossip.|Gossip playwright|Fiction sign painter|Story performer
Bring peace to two characters who hate-watch each other's shows.|Episode negotiator|Spoiler referee|Watch-party host
Host a fictional celebration for finally sending a long-delayed reply.|Reply editor|Confetti wrangler|Calendar historian
Prepare a pop-up gallery of items returned after fictional friend breakups.|Object curator|Neutral label writer|Gallery diplomat
Design an emergency toolkit for meet-cutes with bad timing.|Kit inventor|Timing coach|Romance tester
Teach an embarrassed monster how to appear mysterious in a school photo.|Mist technician|Posture coach|Yearbook photographer
Stage a game show where fictional crushes guess each other's snack orders.|Menu editor|Guess referee|Game-show host
`),
  },
  "alibi": {
    "G": [...bluffing["alibi"], ...eventRows("alibi", "G", `
You sorted seed packets for a botanical garden.|Which plant needed the most packets?|What color label did you use?|Which packet tore?
You helped open a small toy train station.|What was the first train called?|Who rang the bell?|Which platform was painted?
You repaired a wooden whale at a playground.|Which part was loose?|What color did you repaint it?|What did the plaque say?
You delivered a box of instruments to a school concert.|Which instrument stuck out?|What was on the label?|Who met you backstage?
You counted ducks for a pond survey.|How many were there?|Which duck had a mark?|Where did you stand?
You hung signs for a poetry walk.|What shaped the first sign?|Which line was hardest to hang?|Where did the walk finish?
You built a cardboard city for a classroom.|What tower was tallest?|Which street had a bridge?|What did you use as buses?
You tested a little weather station.|Which gauge was stuck?|What did the wind do?|Where did you place it?
You recorded a bedtime story for a library.|Which animal starred?|What made the door sound?|Who read the final line?
You sheltered plants during unexpected hail.|Which plant was tallest?|Where did you carry it?|What covered the seedlings?
You mended a curtain at a tiny theater.|Where was the tear?|Which thread matched?|What was behind the curtain?
You guided a new puppy around a garden.|What was its name?|Which smell distracted it?|Where did it settle?
You packed a time capsule at a picnic.|Which photo went in first?|What did you leave out?|What year was on the note?
You tested a wheelchair-friendly nature trail.|Which surface felt smoothest?|Where was the steep bend?|What sign did you suggest?
You taped a school radio show about birds.|Which bird opened the show?|How did you imitate it?|What was the sign-off?
You helped launch a hand-carved toy boat.|What was it named?|How did you mark the bow?|Where did it reach shore?
You arranged flowers for a community dinner.|Which color went in first?|What served as a vase?|Which table got the short bunch?
You spent a morning at a pottery studio.|What did you shape?|Which glaze did you choose?|Where did it dry?
You cleaned a faded village milestone.|Which number emerged?|What plant hid it?|Which direction did it point?
You ran a stall trading picture books.|What animal was on your banner?|Which book went first?|What did you receive in trade?
You took apart a broken music box.|What tune did it play?|Which piece was loose?|Where did you keep the screws?
You baked rolls for a volunteer lunch.|What shape were they?|What topping did you add?|How many fit on the tray?
You helped release a repaired kite from a hill.|What color was the tail?|Which knot came loose?|Where did the shadow land?
You led a listening walk by a stream.|What was the first sound?|Where did you pause?|Which animal interrupted?
You painted stepping-stones for a courtyard.|What pattern repeated?|Which stone had a star?|Where did the path turn?
You ran the lemonade station at a concert.|Which flavor ran out?|What was drawn on the cups?|What song closed the show?
You set up a tent for a reading festival.|Which pole was too short?|What color was the tent?|Which book opened the event?
You visited a telescope workshop.|Which lens did you hold?|What object did you focus on?|How was the telescope packed?
You carried a birthday banner through a windy park.|What did the banner say?|Which corner got loose?|What caught it?
You arranged pebbles into a map.|What marked the river?|Which building used a white stone?|What did you use for roads?
You helped decorate a winter market stall.|What did the sign sell?|Which ornament fell?|What kept the stall warm?
You assembled a small bird feeder.|Which seed did you use?|Where did it hang?|Which bird came first?
You checked the tags on a tree trail.|Which tree lost its tag?|What color was the new ribbon?|Which number was missing?
You repaired the wheels of a library cart.|Which wheel squeaked?|What fell from the bottom shelf?|Where did you test it?
You rehearsed a shadow play.|What made the largest shadow?|Who moved the lamp?|Which scene came last?
You planted bulbs outside a station.|What shape was the flowerbed?|How deep did you plant them?|What did the label promise?
You entered a snow sculpture exhibition.|What did you sculpt?|Which detail melted first?|What number was your entry?
You wrote a two-person weather announcement.|Which town was named?|What weather came tomorrow?|What phrase ended it?
You borrowed a tandem bicycle.|What color were the baskets?|Who sat in front?|Where did you stop first?
You photographed shapes on a beach.|What made a spiral?|Which photo blurred?|What was your last picture?
You helped an artist frame a landscape.|What was in the foreground?|Which frame fit?|Where did it hang?
You packed art kits for a holiday club.|What color were the folders?|What supply ran short?|Which shape was on the label?
You tested a new school bell tune.|How many notes were there?|Which note repeated?|Where did you listen from?
You carried water to a small rooftop garden.|What plant wilted?|Which can leaked?|Where did you leave the hose?
You helped price handmade bookmarks.|What motif cost most?|What ribbon was attached?|How many went in each pack?
You lined up model cars for a museum photograph.|Which car led?|What made the road?|Which car faced backwards?
You set a table for a pancake breakfast.|Which jam was offered?|Where were the napkins?|What shape were the pancakes?
You wrapped a very odd-shaped gift.|What was inside?|What color paper did you use?|Where did the bow go?
You installed a signpost on a story trail.|Which way was the longest walk?|What was at the other end?|What symbol topped the post?
You filmed the opening of a community bakehouse.|Which loaf was first?|Who cut the ribbon?|What was the oven called?
You painted scenery for a model railway.|Which hill had a tunnel?|What color was the station roof?|Where did you add a cow?
You restored a picture in a family album.|Which place did it show?|What was written on the back?|Which corner needed repair?
You tuned a small instrument for a concert.|Which instrument was it?|Which note sounded wrong?|Who tested the final tune?
You returned a lost pair of binoculars.|What was on the strap?|Where did you find them?|Which bird was the owner watching?
You made a welcome box for a new neighbor.|What snack did you add?|What message topped the box?|Where did you leave it?
You set up an indoor cloud exhibit.|What made the clouds?|Which one looked like an animal?|What made the thunder sound?
You tried weaving cloth on a workshop loom.|Which color came first?|What pattern appeared?|Which thread broke?
You taught a robot to sort wooden blocks.|Which shape confused it?|What did it say?|Where did it put the red block?
You worked behind the scenes at a folk dance.|Which tune opened?|How did you mark the floor?|Who announced the last dance?
You picked apples for a community pie.|Which basket was fullest?|What color were the apples?|What spice did you suggest?
You played a bell duet from a balcony.|Which bell rang first?|How many chimes ended it?|What could you see below?
You signed up for a family map-reading walk.|Which symbol marked the start?|What landmark confused you?|Where was the last checkpoint?
You arranged blankets for a storytelling night.|What pattern was largest?|Where was the lantern?|Who brought the cushion?
You cleaned a dusty trophy case.|Which trophy was tallest?|What year was engraved?|What did you find behind it?
You folded paper birds for a window display.|Which color was rarest?|How were they attached?|What shape did the flock make?
You measured a mural before repainting it.|What was its main subject?|Which section needed a ladder?|What did you paint first?
You collected shells for a science lesson.|Which one had a hole?|What color was the smallest shell?|Which container held them?
You guided visitors round a tiny observatory.|Which star pattern did you point to?|What was on the ceiling?|When did the roof close?
You made a giant friendship card.|What was on the cover?|Who supplied the markers?|What was the last signature?
You reconnected two halves of a wooden puzzle.|What picture appeared?|Where was the missing peg?|Which shape locked last?
You helped park volunteers paint benches.|Which bench dried first?|What shade did you mix?|What warning did your sign give?
You watched a blacksmith make a garden hook.|What shape was the end?|Which tool flattened it?|What cooled it down?
You delivered a basket of peaches by bicycle.|What covered the basket?|Where did you pause?|Who accepted the delivery?
You hung a set of wind chimes at a craft stand.|What were they made of?|Which one rang lowest?|Where did you tie the knot?
You rehearsed a welcome ceremony for a school.|What was the first word?|Who held the banner?|Which cue ended the rehearsal?
You helped pack a field scientist's sample tray.|Which sample was brightest?|What marked the slots?|What did you wrap separately?
You sorted ribbons at a horse show.|What color was first place?|Which pony got a special prize?|Where were the rosettes pinned?
You toured a workshop making snow globes.|What was inside the first globe?|What stood in for snow?|What color was its base?
You prepared a puppet stage in a park shelter.|Which puppet opened?|Where did the curtain stick?|What did you use for a mountain?
You repaired a welcome sign at the harbor.|Which letter was faded?|What picture replaced the old arrow?|Which boat passed as you finished?
`)],
    "PG": eventRows("alibi", "PG", `
You auditioned for a musical about a nervous potato.|Which role did you want?|What line did you forget?|Who played the oven?
You delivered a birthday cake to the wrong mascot.|What animal answered?|What was the cake shaped like?|How did you find the right party?
You judged a rubber-duck beauty show.|What was the first category?|Which duck won?|What was the prize?
You worked backstage at a talent show for houseplants.|Which plant won?|What was its talent?|What was on the trophy?
You trialed a squeaky-shoe alarm at a pretend museum.|Which step squeaked first?|What set off the alarm?|How did you silence it?
You helped a magician locate an embarrassed rabbit.|Where had it hidden?|What was stuck to its ear?|What brought it back?
You built a castle entirely out of toast props.|Which room collapsed?|What held up the gate?|What flew from a tower?
You ran a shop for pretend superhero capes.|Which cape was longest?|What did its label promise?|Who tried it on?
You judged an imaginary pet rock race.|What was the winner named?|How did it move?|What marked the finish?
You repaired a classroom robot stuck on applause mode.|What triggered the clapping?|Which button jammed?|What happened after the fix?
You drove a float shaped like a giant slipper.|What color was the toe?|What squeaked on turns?|Who waved from inside?
You opened a fake detective agency for lost crisps.|Which flavor vanished?|What clue did you find?|Where was the packet?
You hosted a contest for the worst invented sport.|Which sport won?|What equipment did it use?|What did the referee shout?
You recorded an album of household sound effects.|Which object was the drum?|What ruined the first take?|What was track one called?
You fitted a cardboard crown to a moody garden gnome.|What was the jewel made of?|Why didn't it fit?|Where did the gnome sit?
You filmed a chase scene on toy scooters.|What were you chasing?|Which prop blocked the road?|How did the scene end?
You coached a parrot to announce lunch.|Which dish did it misname?|What word did it repeat?|How did you reward it?
You operated a claw machine for giant marshmallow props.|Which prize stuck?|What color was the claw?|What sound played on a win?
You staged a mystery dinner about a missing pickle.|Who was the detective?|What was the first clue?|Where was the pickle found?
You competed in an imaginary hat-stacking final.|How many hats stayed up?|What was the top hat shaped like?|What knocked them down?
You trained a goat mascot to stand for a portrait.|What backdrop did you use?|What was on its collar?|Which pose survived?
You explored a maze made from cardboard cereal boxes.|Which box marked the entrance?|What was at the dead end?|How did you mark the exit?
You worked at a pop-up shop selling ridiculous pencils.|Which pencil bent?|What was on its eraser?|What was the slogan?
You put on a miniature opera for rubber ducks.|Which duck sang highest?|What was the plot?|What made the curtain rise?
You tasted imaginary ice cream flavors for a poster.|Which flavor sounded worst?|What color was the winning scoop?|What topped the cone?
You photoshopped nothing but socks for a school art joke.|What was the main sock doing?|Which color was missing?|What caption won?
You repaired the squeak in a pirate ship stage prop.|Which plank squeaked?|What was in the fake chest?|How did the captain thank you?
You hosted a barn dance for toy robots.|What tune malfunctioned?|Which robot spun around?|What ended the dance?
You built an enormous fake sandwich for a window.|What made the tomato?|Which layer slipped?|What held it upright?
You gave a pep talk to a fictional snail team.|What was the team name?|What phrase did you chant?|Where was the finish line?
You opened a one-minute museum of burnt breakfasts.|Which exhibit smelled funniest?|What was on the first label?|What was in the gift shop?
You helped a puppet weather reporter forecast pudding rain.|What flavor was forecast?|What protected the camera?|How long did the shower last?
You managed a costume booth that sold only left gloves.|Which costume needed one?|What did your sign say?|What color sold quickest?
You prepared food props for a giant's tiny café.|Which plate was smallest?|What served as a spoon?|What was on the chalkboard?
You ran a workshop on drawing eyebrows on fruit stickers.|Which fruit looked shocked?|What shape were its brows?|Who took the first sticker?
You staged a parade for an extremely ordinary pebble.|What was the pebble called?|What carried it?|What did the crowd chant?
You tested a practice dragon's fake smoke machine.|What color was the smoke?|Which switch was mislabeled?|What did the dragon sneeze?
You covered a badminton final for imaginary hedgehogs.|What was used as a net?|Which player sneezed?|What decided the point?
You opened a lost-and-found for cartoon villains.|Which item hummed?|What label was attached?|Who collected it?
You designed a snack break for puppets with no mouths.|What did you serve?|Who pretended to chew?|What was the cleanup trick?
You entered a slow-motion dance race.|What move started it?|Which shoe squeaked?|How was the winner chosen?
You recorded a public apology from a noisy chair.|What did it apologize for?|Which voice did you give it?|Where was the microphone?
You joined a contest for the fanciest napkin fold.|What shape did you choose?|How many corners stuck up?|What name was on the ribbon?
You hosted a sports interview with a very shy mascot.|What animal was inside?|Which question got a nod?|What ended the interview?
You formed a band that played only kitchen timers.|What was its name?|Which timer chimed first?|How long was the encore?
You decorated a fake lighthouse for a snail harbor.|What was the beam made of?|Which shell was over the door?|Where did you put the flag?
You produced a puppet rescue scene for a lost shoe.|Which puppet found it?|Where was it stuck?|How was it lifted out?
You ran a food-styling course for toy hamburgers.|Which topping refused to sit flat?|What was the plate color?|What did the camera focus on?
You tested a pencil box with a secret silly sound.|What triggered the sound?|Which sound did it make?|What hid the speaker?
You coached a balloon animal for an awards speech.|What animal was it?|What did it thank first?|Which word squeaked?
You turned a classroom into a fake airport for pencils.|What was the gate called?|Which pencil was delayed?|What was on the boarding pass?
You were judges in the grand tiny-cookie contest.|What was the tiniest shape?|How did you measure it?|What was on the judge's badge?
You rehearsed a storm scene with only stationery.|What made the thunder?|What served as rain?|Who called the final gust?
You posed a toy dinosaur for a vacation brochure.|What hat did it wear?|What made the beach?|What was the brochure headline?
You ran a practice debate over whether toast is a plate.|Who argued first?|What example got a laugh?|What was the final vote?
You dressed a scarecrow for a pretend job interview.|Which tie did it wear?|What job did it want?|What was in its pocket?
You designed an awkward greeting card for a cactus.|What was on the front?|What did the inside say?|What stuck to the envelope?
You helped deliver an inflatable trophy across town.|What shape was it?|Where did it catch the wind?|How did you anchor it?
You directed a mystery film starring three potato puppets.|Which one wore glasses?|What went missing?|What clue solved it?
You operated a snack cart at a pretend moon carnival.|What floated away?|What was the best seller?|What name was painted on the cart?
You rehearsed a dance team of four hand puppets.|Which puppet led?|What was the signature move?|Which costume slipped?
You built a tiny cinema for a mouse village.|Which snack did it sell?|What served as a screen?|What was the film called?
You helped design a bus timetable for sleepy sloths.|When was the first stop?|What shape was the bus sign?|How late was allowed?
You ushered guests into a pretend noodle art gallery.|Which noodle made a portrait?|Which picture was crooked?|What was the gallery called?
You ran a fake news segment about runaway bubble wrap.|What headline opened?|Where was it spotted?|What made the reporter laugh?
You built a harmless monster mask from leftovers of a craft kit.|What made the nose?|Which color was one eyebrow?|What name did you give it?
You conducted an orchestra of squeaky toys.|Which toy began?|How did you signal quiet?|What was the last note?
You held a tiny election for best lunchbox accessory.|What were the two finalists?|What slogan won?|Where was the ballot box?
You sold imaginary donkey rides on a cardboard rocket.|What was the rocket named?|Where was its first stop?|What color was the ticket?
You ran a sudden-death round of cushion sculpture.|What did you build?|Which cushion collapsed?|What did the judge call it?
You attended an improv class for nervous statues.|What pose began the class?|Which word broke the silence?|What was the final exercise?
You opened a desk for complaints from cartoon food.|Which food arrived first?|What was its complaint?|What remedy did you suggest?
You carried a pretend birthday crown for the school hamster.|What color was its lining?|What was the party theme?|Who read the toast?
You managed the props for a mock trial of a banana peel.|Who was the witness?|What was Exhibit A?|What was the verdict?
You held a fake concert for paper bag fans.|What image was on their shirts?|What song began?|How did the stage light work?
You helped a kite shaped like a sock win a silly prize.|What pattern was on it?|Which gust nearly landed it?|What did the prize say?
You presented a travel show filmed entirely under a table.|What was the main landmark?|Which cushion was the mountain?|What was the sign-off?
You made a costume that looked like a leaking tap.|What made the droplets?|What color was the handle?|What squeaked when you turned?
You worked at a pretend academy for dramatic sighs.|What was lesson one?|How was a sigh graded?|Which one won?
You built a pretend vending machine that dispensed compliments.|What was button B called?|What did the first slip say?|What jammed the slot?
You practiced welcoming a royal family of rubber frogs.|What title did their leader use?|What was the royal color?|What went on the banner?
You organized a cheese-themed scavenger hunt using paper clues.|Where was clue one?|Which drawing marked the finish?|What was the prize called?
You auditioned toy umbrellas for a dance sequence.|Which color led?|What was the final pose?|Which rib caught a ribbon?
You ran a game where every buzzer sounded like a sneeze.|What was the first category?|Whose buzzer stuck?|What did the host say?
You improvised a late-night speech by an imaginary goat mayor.|What policy was announced?|Which object was the microphone?|How did it end?
You built a fake obstacle course for a clumsy wizard.|What was obstacle one?|Which spell misfired?|What was at the finish?
You helped a cartoon chef name their worst invention.|What two foods were combined?|What shape was it?|What name did you choose?
You ran an art lesson for robots that only draw elbows.|Which color did you start with?|What scene did you assign?|How did the robot sign it?
You borrowed props for a secret agent hamster shoot.|What was its disguise?|Which prop was too big?|Where did the scene take place?
You wrote a school jingle for a pencil sharpener.|What word rhymed with sharp?|What kept the beat?|How many lines were there?
You tested a sandwich-shaped paddleboat at a toy fair.|Which filling was on the bow?|What made it move?|Where did it drift?
You hung awards on a pretend hall of mildly famous hats.|Which hat was newest?|What did its plaque say?|Which one fell down?
You staffed a lost-tooth fairy's pretend reception desk.|What stamp did you use?|What was the first complaint?|What did the waiting room play?
You ran a puppet workshop on sneaking quietly in flippers.|What floor did you use?|What made the loudest sound?|What was the final tip?
You worked as judges for an air-guitar duet contest.|What was the duet named?|Which invisible chord ended it?|What score did you agree on?
You created a hurried menu for a fictional raccoon café.|What was today's special?|What counted as payment?|What picture was on the sign?
You gave an imaginary tour of the world's smallest amusement park.|Which ride broke first?|How tall was the entrance?|What did the souvenir cost?
You rehearsed a fake dramatic reveal using a tea towel.|What was hidden underneath?|What was the cue word?|Which way did the towel fly?
You staged an awards ceremony for polite fictional dinosaurs.|Who gave the welcome?|Which award came first?|What was the trophy shaped like?
You made a travel documentary about a toy duck going nowhere.|Where did it begin?|What was its “biggest adventure”?|What did the closing credits thank?
`),
    "PG-13": eventRows("alibi", "PG-13", `
You helped fix a fictional crush's mangled prom poster.|What word was misspelled?|What did you cover it with?|Where was it displayed?
You supervised a silent disco for rival student clubs.|Which clubs came?|Which playlist failed?|What signal ended the night?
You organized an apology tour for an unpopular fictional mascot.|What had it done?|Where was the first stop?|Who wrote the apology?
You helped a fictional teenager retrieve an unsigned love letter.|What color was the envelope?|Where was it stuck?|How was it signed?
You ran a photo booth for a dance with an awkward theme.|What was the theme?|Which prop did nobody use?|What caption printed by mistake?
You judged fake profiles for a rom-com casting session.|What username won?|Which line gave you pause?|What background was in the photo?
You restored a playlist deleted before a double date.|What song opened it?|What was the playlist called?|Which track got skipped?
You covered a debate between rival school fan clubs.|Which clubs argued?|What was on the banner?|What settled the debate?
You taught a fictional prince to give a normal compliment.|What phrase did he practice?|What royal word was banned?|Who played the date?
You organized a surprise party after the invite leaked.|Who saw the leak?|Where did you move the party?|What excuse covered the move?
You translated a cryptic text for a fictional robot with a crush.|Which emoji appeared twice?|What did the robot think it meant?|What reply was sent?
You directed a hallway scene ruined by repeated sneezes.|Which character sneezed?|What line came before it?|How many takes worked?
You designed a disguise for a fictional celebrity attending prom.|Which accessory hid the face?|What fake name was used?|Who recognized the shoes?
You paired costumes for rival mascots at an awkward gala.|What were the costumes?|Which detail matched?|What song brought them together?
You hosted an advice column reading for fake secret admirers.|What pseudonym opened?|Which letter was read twice?|What sign-off did you use?
You rehearsed a breakup scene with two sock puppets.|What color was each one?|Which sock kept the scarf?|What was the final line?
You judged pitches for a teen drama about a class group chat.|What was the show called?|Who sent the mystery message?|What was the cliffhanger?
You conducted a survey of fictional first-date disasters.|Which disaster was most common?|What question ended the form?|Where did you set up?
You helped a fictional crush replace a gift with the wrong initials.|What was the gift?|Which letters were printed?|Where did you hurry?
You staffed a stall selling dramatic emergency apology cards.|What did the best seller say?|What illustration was on it?|Who bought the first one?
You staged a mock trial over spoiling a series finale.|Which fictional show was spoiled?|What was the key evidence?|What penalty did the judge invent?
You created a fashion shoot for regrettable yearbook looks.|Which hairstyle stood out?|What background did you use?|What caption won?
You attended an acting workshop about pretending not to notice a crush.|What prop were you holding?|What cue made you look up?|What note did the coach give?
You solved a puzzle written on friendship bracelets.|What color started the code?|Which word did it spell?|Where was the final bracelet?
You planned a fake school dance for time travelers.|Which decade got the first song?|What outfit caused a mix-up?|When did the dance end?
You delivered an anonymous valentine to the wrong film character.|Who got it?|What did the sketch show?|How was it redirected?
You ran a crash course for a cartoon villain pretending to be charming.|Which opener flopped?|What did the villain wear?|What got a genuine smile?
You worked a fictional influencer's extremely minor apology shoot.|What was the supposed offense?|Which prop looked too serious?|What was the first take's mistake?
You produced a documentary about a famous borrowed hoodie.|Which initials were sewn in?|Where did you film first?|What was in the pocket?
You gave a tour of spots used in an awkward school romance.|Where was the first meeting?|Which scene used a vending machine?|What did the last sign say?
You hosted a debate over typing dots and social etiquette.|What color was the timer?|Which example split the room?|What ruling closed it?
You followed clues to find the anonymous DJ at a dance.|What sound tag did they use?|What was under the mixing desk?|What song revealed them?
You coached a fictional third wheel for their own rom-com.|Where did the date happen?|What exit line did you rehearse?|What object did they carry?
You held auditions for an incredibly awkward karaoke dedication.|Which song won?|Whose name was mispronounced?|How did the singer recover?
You ran a mock fashion hotline for fictional first dates.|What was the first outfit?|Which item got vetoed?|What advice ended the call?
You tried to save a movie meet-cute after the wrong train arrived.|Which platform was planned?|What clue identified the lead?|Where was the backup meeting?
You filmed a fake break-up announcement between two mascots.|What background did you choose?|Which mascot kept waving?|What did the final sign say?
You ran a secret fan club meeting about a fictional side character.|What was the password?|What was pinned to the wall?|Who was voted MVP?
You judged a fictional award for the most confusing DM.|What did the winning message say?|Which emoji sealed it?|What was the prize?
You helped two theater characters avoid each other at the same table.|Which seats were reserved?|What blocked the sightline?|Who moved first?
You designed cover art for a playlist called Probably Fine.|What item was in the photo?|What color was the title?|Which artist name did you invent?
You wrote a pep talk for a fictional intern meeting their crush's friends.|What name did they forget?|What was your backup topic?|How did the talk end?
You staged a mock graduation speech for overthinkers.|What was the opening question?|Which detail got revised?|What was the final word?
You tracked a rumor spreading around a fictional art school.|What started it?|What object was misunderstood?|Who corrected it?
You ran a tiny dating service for cartoon sound effects.|Which two sounds matched?|What was their first venue?|How did you announce the match?
You organized a fictional debate over posting a couple photo.|What was in the background?|Which caption was suggested?|What compromise won?
You tested a board game about avoiding a bad school introduction.|Which square sent you back?|What was the token shaped like?|How did you win?
You helped recut a school commercial after a background actor winked.|Which product was advertised?|Who noticed the wink?|What replaced the shot?
You produced a heartbreak anthem for two characters who dated for one day.|What was the song title?|Where did the breakup happen?|What object inspired the chorus?
You drew a cartoon about the friend who gets every reference wrong.|Which reference started it?|What did the friend call it?|Where did the cartoon end?
You ran a theme night for people dressed as embarrassing old usernames.|Which costume won?|What was on the nametag?|What was the theme song?
You delivered a fictional apology disguised as a lunch order.|What was the order?|Where was the note?|What word did the chef misread?
You choreographed a dance that starts as an accidental wave.|Which hand waved first?|How many steps followed?|What object ended the routine?
You solved a mock mystery about a suddenly private group chat.|What was its old name?|Which clue was a typo?|What turned out to be the reason?
You held an exhibition of fictional texts nobody sent.|What was on the first label?|Which draft got framed?|How did visitors leave a note?
You wrote captions for a parody guide to online dating poses.|What pose opened the guide?|Which backdrop was overused?|What warning ended it?
You staged a school election drama with two equally secret crushes.|What was the slogan?|Which poster got swapped?|Who read the results?
You acted as neutral judges in a fictional fandom friendship dispute.|What episode caused it?|What snack was offered?|Which rule solved it?
You supervised a fake interview between rivals after a dance-off.|Which move was disputed?|Who spoke first?|Which question united them?
You planned a hangout where two fictional characters thought it was a date.|Where was it set?|What did each bring?|What gave away the misunderstanding?
You prepared advice cards for a fictional shy superhero.|What power made dating hard?|What did card one say?|Which card went missing?
You organized a teen movie trailer about a message to the wrong group.|What was in the message?|What sound started the trailer?|What title appeared?
You built a pretend machine to detect romantic subtext.|What did it look like?|Which word triggered it?|What error did it display?
You painted the set for a breakup scene inside a roller rink.|What color were the lights?|Which mural was in shot?|What sign ended the scene?
You booked a fictional couple into an extremely unromantic restaurant.|What was it named?|What was the house special?|What music was playing?
You worked on costumes for a drama about two friends pretending to date.|What matched on day one?|What accessory slipped?|Which outfit convinced the class?
You edited a video of a nervous character rehearsing an introduction.|Where did they rehearse?|Which phrase repeated?|What sound spoiled the take?
You played advice-column detectives tracking an anonymous question.|What was the question about?|Which word identified the school?|What alias signed it?
You hosted a pretend quiz about a fictional celebrity's old posts.|Which post was oldest?|What did the bonus question ask?|What was the prize?
You rescued an awkward movie confession when the prop door wouldn't open.|What was behind the door?|What phrase was the cue?|How did the actor get through?
You designed matching band shirts worn by two fictional ex-best friends.|What was the band called?|What color clashed?|What did the sleeve say?
You ran a group photo shoot for the fictional League of Third Wheels.|Who stood in front?|What prop did you use?|What was the group motto?
You covered a fake rumor about a haunted school locker sending DMs.|Which locker was it?|What did the first message say?|What was the explanation?
You tested a school radio hotline about awkward silences.|What greeting opened it?|What was the longest pause?|What sound ended the call?
You planned a fake blind date for a detective and a romance writer.|Which book was the signal?|What clue did the detective leave?|Where did they meet?
You judged an award for the most unnecessary dramatic exit.|Which exit won?|What music accompanied it?|What did the winner forget?
You recorded a teen podcast about petty fictional rivalries.|What was the rivalry?|Whose side spoke first?|What did you agree to ban?
You filmed a rom-com extra who kept stealing the scene.|What was the extra doing?|Which prop drew attention?|How did the director fix it?
You prepared a fictional playlist for getting over a crush on a villain.|What was track one called?|What emblem was on the cover?|Which sound ended the playlist?
You rewrote a film scene after a secret note became impossible to read.|What blurred it?|Which word survived?|How did the lead recover the meaning?
You coached a pretend celebrity for an interview with their old rival.|Which topic was off limits?|What prop showed up?|Which question got a laugh?
You worked a kiosk selling fake school spirit for a made-up rivalry.|What mascot was printed?|Which color sold out?|What chant did you invent?
You planned a fictional Valentine's treasure hunt with a bad clue.|Where did the clue point?|What word was ambiguous?|What was the real prize?
You hosted a drama club exercise about misreading a compliment.|What was the compliment?|What did the character think it meant?|Who clarified it?
You organized a costume party for characters who all had the same crush.|What theme disguised it?|Which prop gave it away?|Who called the truce?
You turned a fictional karaoke disaster into a school yearbook spread.|What was the headline?|Which frame did you pick?|What quote made it in?
You promoted a fake app for borrowing a comeback after the fact.|What was it named?|Which comeback was in the demo?|What was the free trial limit?
You performed a scene about accidentally meeting a date's whole family.|Which relative opened the door?|What did the date bring?|What meal was being served?
You worked as judges at a strictly fictional battle of bad flirting advice.|Which entry was funniest?|What was the theme?|Which piece of advice was banned?
You rewrote a stage direction after a character's dramatic wink failed.|What was the cue word?|Who saw the wink?|What movement replaced it?
You opened a fan convention's booth for misunderstood villains.|Which villain was pictured?|What was the slogan?|What question did visitors answer?
You organized a faux campaign to get two cartoon students to stop vague-posting.|What mascot led it?|Which phrase was on the poster?|What was the suggested replacement?
You choreographed a school dance where characters swap partners by mistake.|Which song was playing?|What signal triggered the swap?|Which scarf identified the lead?
You judged the fake excuses in a script about missing an awkward party.|Which excuse involved a pet?|Which excuse did you cut?|What was the final line?
You ran a fictional mixer for people who only speak in movie titles.|Which title opened it?|Who ran out of answers?|What title ended the night?
You rewrote a rom-com ending when the bus to the airport was canceled.|Where did the lead meet instead?|What sign did they hold?|Who was driving the replacement?
You assembled a display of embarrassing fictional band merchandise.|What was the band name?|Which item looked worst?|What slogan sold out?
You organized a screening where the wrong ending of a teen drama played.|What was the intended ending?|Which character appeared instead?|What did the host announce?
You filmed a fictional class reunion for superheroes' former sidekicks.|Which name tag was missing?|What was the awkward topic?|Who called for a group photo?
You guided two shy actors through a fake first date at a planetarium.|Which star was the cue?|What question started it?|What happened when the lights rose?
`),
  },
};

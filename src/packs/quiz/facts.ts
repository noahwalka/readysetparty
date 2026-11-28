// Reviewed against Natural Earth's populated places and the named OpenStax Astronomy 2e sections.
const places =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_populated_places_simple.geojson";
const astronomy = (id: string) =>
  `https://raw.githubusercontent.com/openstax/osbooks-astronomy/main/modules/${id}/index.cnxml`;
export const reviewed = "2026-11-27";
type Fact = [string, string, string, string];

const questions: Fact[] = [
  [
    "Sydney gets the postcards. Which city gets to be Australia's capital?",
    "Canberra",
    "Canberra is the national capital, inland from the southeast coast.",
    places,
  ],
  [
    "What giant planet wears a storm known as the Great Red Spot?",
    "Jupiter",
    "That spot is an enormous storm in Jupiter’s atmosphere.",
    astronomy("m59859"),
  ],
  [
    "If you wake up in Lima, which country's capital are you exploring?",
    "Peru",
    "Lima is the capital of Peru, on the Pacific side of South America.",
    places,
  ],
  [
    "What lies between the orbits of Mars and Jupiter: the main asteroid belt or Saturn's rings?",
    "The main asteroid belt",
    "This region of the solar system holds most of its asteroids.",
    astronomy("m59866"),
  ],
  [
    "Hanoi and Bangkok are both capitals. Which one belongs to Vietnam?",
    "Hanoi",
    "Bangkok is in Thailand; Hanoi is in Vietnam.",
    places,
  ],
  [
    "Which moon orbits Saturn: Titan, Triton or our Moon?",
    "Titan",
    "Titan orbits Saturn, while Triton belongs to Neptune.",
    astronomy("m59863"),
  ],
  [
    "Heading south from Ottawa, which line would you meet first: the equator or the Arctic Circle?",
    "The equator",
    "Ottawa sits at about 45° north, south of the Arctic Circle and north of the equator.",
    places,
  ],
  [
    "When the illuminated part of the Moon grows from night to night, is it waxing or waning?",
    "Waxing",
    "Waxing means the lit portion we see from Earth is getting bigger.",
    astronomy("m59788"),
  ],
  [
    "Which capital is farther north: Helsinki, Oslo or Stockholm?",
    "Helsinki",
    "Helsinki is near 60.2° N, just north of Oslo at 59.9° N and Stockholm at 59.4° N.",
    places,
  ],
  [
    "All four giant planets have something wrapped around them. What is it?",
    "Rings",
    "Jupiter, Saturn, Uranus and Neptune each have a ring system.",
    astronomy("m59861"),
  ],
  [
    "Which of these capitals is almost on the equator: Cairo, Quito or Athens?",
    "Quito",
    "Ecuador’s capital is only about 0.2 degrees south of the equator.",
    places,
  ],
  [
    "Which gas fills most of Titan's atmosphere and most of Earth's?",
    "Nitrogen",
    "Titan has a dense, nitrogen-rich atmosphere despite its cold surface.",
    astronomy("m59863"),
  ],
  [
    "Seoul or Tokyo: which capital lies farther east?",
    "Tokyo",
    "Tokyo sits near 140° E, while Seoul is near 127° E.",
    places,
  ],
  [
    "A comet's ion tail is a celestial windsock. Does it point toward or away from the Sun?",
    "Away from the Sun",
    "Charged particles in the solar wind sweep the ion tail outward.",
    astronomy("m59868"),
  ],
  [
    "Brasília, Rio de Janeiro or São Paulo: which is Brazil's capital today?",
    "Brasília",
    "The federal capital is Brasília, in the country's interior.",
    places,
  ],
  [
    "Name either of the two light elements that make up most of Jupiter and Saturn.",
    "Hydrogen or helium",
    "Hydrogen and helium account for most of the mass of these giant planets.",
    astronomy("m59819"),
  ],
  [
    "Which capital would put you farther south: Wellington or Canberra?",
    "Wellington",
    "New Zealand's capital is around 41° S, Australia's around 35° S.",
    places,
  ],
  [
    "Which planet has a lower average density than liquid water: Earth or Saturn?",
    "Saturn",
    "Saturn averages roughly 0.7 grams per cubic centimeter. Liquid water is about 1.",
    astronomy("m59858"),
  ],
  [
    "You land in Reykjavík. Which island country are you visiting?",
    "Iceland",
    "Reykjavík is Iceland’s capital, at about 64° north.",
    places,
  ],
  [
    "What word names the visible layer of the Sun we usually think of as its surface?",
    "Photosphere",
    "The photosphere is where most of the Sun's visible light escapes.",
    astronomy("m59877"),
  ],
];
const statements: Fact[] = [
  [
    "South Korea's capital is Seoul.",
    "True",
    "Seoul is the national capital of South Korea.",
    places,
  ],
  [
    "Only Saturn has rings.",
    "False",
    "All four of our solar system’s giant planets have rings.",
    astronomy("m59861"),
  ],
  [
    "The capital of Ecuador is south of the equator.",
    "True",
    "Quito sits very slightly south, at about 0.2° S.",
    places,
  ],
  [
    "The visible part of the Moon shrinks while it is waxing.",
    "False",
    "Waxing describes a growing lit portion; waning describes a shrinking one.",
    astronomy("m59788"),
  ],
  [
    "Santiago, Chile, and Cairo, Egypt, are in the same hemisphere relative to the equator.",
    "False",
    "Santiago is south of the equator and Cairo is north.",
    places,
  ],
  [
    "The giant planet Neptune orbits farther from the Sun than Uranus.",
    "True",
    "Their average orbital distances are about 30 and 19 astronomical units, respectively.",
    astronomy("m59858"),
  ],
  [
    "Lisbon is west of the zero-degree longitude line.",
    "True",
    "Portugal’s capital sits near 9° west longitude.",
    places,
  ],
  [
    "The Great Red Spot is a solid feature on Jupiter's surface.",
    "False",
    "The spot is a long-lived storm in the planet’s atmosphere.",
    astronomy("m59859"),
  ],
  [
    "Oslo is the capital of Sweden.",
    "False",
    "Oslo is Norway's capital. Sweden's capital is Stockholm.",
    places,
  ],
  [
    "The main asteroid belt is farther from the Sun than Earth is.",
    "True",
    "The main belt runs between Mars and Jupiter, beyond Earth's orbit.",
    astronomy("m59866"),
  ],
  [
    "Bangkok is closer to the equator than Beijing is.",
    "True",
    "Bangkok sits about 14° north; Beijing is about 40° north.",
    places,
  ],
  [
    "Triton and Titan both orbit Saturn.",
    "False",
    "Titan orbits Saturn and Triton orbits Neptune.",
    astronomy("m59863"),
  ],
  [
    "The capital of Canada is Toronto.",
    "False",
    "Ottawa is the national capital.",
    places,
  ],
  [
    "A full turn of Jupiter takes less than half an Earth day.",
    "True",
    "Its rotation period is just under ten hours.",
    astronomy("m59858"),
  ],
  [
    "Kenya’s capital lies north of the equator.",
    "False",
    "Nairobi is roughly 1.3° south.",
    places,
  ],
  [
    "We usually see the same side of the Moon because it rotates as it orbits Earth.",
    "True",
    "Its rotation and orbit take the same amount of time.",
    astronomy("m59788"),
  ],
  [
    "The capital of Hungary is Budapest.",
    "True",
    "Budapest is the national capital of Hungary.",
    places,
  ],
  [
    "A comet’s ion tail always trails directly behind it along its orbit.",
    "False",
    "The solar wind pushes the ion tail away from the Sun.",
    astronomy("m59868"),
  ],
  [
    "Greece's capital is farther north than Iceland's.",
    "False",
    "Athens is near 38° N and Reykjavík is near 64° N.",
    places,
  ],
  [
    "Helium is present in Jupiter's atmosphere.",
    "True",
    "Hydrogen and helium dominate the outer layers of Jupiter.",
    astronomy("m59858"),
  ],
];
const factBank = (rows: Fact[], slug: string) =>
  rows.map(([text, answer, explanation, source], i) => ({
    id: `${slug}-${i + 1}`,
    text,
    answer,
    explanation,
    source,
    reviewed,
  }));
export const trivia = factBank(questions, "trivia");
export const trueFalse = factBank(statements, "tf");
export const sources = { places, astronomy };

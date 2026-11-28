import { reviewed } from "./facts";
type Quantity = [string, number, string, string, string?];
const estimates: Quantity[] = [
  [
    "How many degrees south of the equator is Quito's mapped city center, to the nearest hundredth of a degree?",
    0.21,
    "degrees south",
    "Natural Earth places Quito at latitude −0.213042°. Its distance south of the equator rounds to 0.21°.",
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_populated_places_simple.geojson"
  ],
  [
    "What is the diameter of Jupiter's moon Callisto, to the nearest ten kilometers?",
    4820,
    "km",
    "OpenStax lists Callisto's diameter as 4,820 km, compared with 3,476 km for Earth's Moon.",
    "https://raw.githubusercontent.com/openstax/osbooks-astronomy/main/modules/m59862/index.cnxml"
  ],
  [
    "A year on Venus lasts what percentage of an Earth year, rounded to a whole percent?",
    62,
    "percent of an Earth year",
    "OpenStax gives Venus's orbital period as 0.62 Earth years. Multiply by 100 to put it in percent.",
    "https://raw.githubusercontent.com/openstax/osbooks-astronomy/main/modules/m59816/index.cnxml"
  ],
  [
    "Using their mapped city centers, how many degrees of longitude farther east is Toronto than Vancouver, to the nearest whole degree?",
    44,
    "degrees of longitude",
    "Natural Earth gives Vancouver 123.123590° W and Toronto 79.389459° W. Toronto is about 43.73° farther east.",
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_populated_places_simple.geojson"
  ],
  [
    "At a theater, 48 seat backs have a bird sticker and 35 have a moon sticker. Exactly 12 seats have both. How many seats have at least one sticker?",
    71,
    "seats",
    "Adding both sticker counts gives 83, but the 12 seats with both are in that total twice. Subtract 12."
  ],
  [
    "How many different mixes of dimes and quarters total exactly 180 cents? Count each mix once, regardless of order, and allow either kind of coin on its own.",
    4,
    "mixes",
    "Only an even number of quarters leaves a multiple of ten cents. With 0, 2, 4 or 6 quarters, use 18, 13, 8 or 3 dimes respectively."
  ],
  [
    "An elevator goes from floor 1 to floor 12. It takes exactly 5 seconds between floors and stops for 7 seconds at each intermediate floor. How many seconds from departure to arrival, before stopping time on floor 12?",
    125,
    "seconds",
    "There are 11 travel intervals and 10 middle-floor stops. Add 11 × 5 seconds and 10 × 7 seconds."
  ],
  [
    "A rectangular jigsaw puzzle is 17 pieces by 23 pieces. How many pieces touch the outside border, counting each corner once?",
    76,
    "pieces",
    "The top and bottom edges contribute 23 pieces each. The two sides contribute 15 more each after omitting the corners already counted."
  ],
  [
    "The first echo of a clap arrives 0.625 seconds after the clap. Each next echo arrives exactly 0.375 seconds after the previous one. At what time after the clap does the fifth echo arrive?",
    2.125,
    "seconds",
    "Four gaps follow the first echo. Add 0.625 to four times 0.375 to get 2.125 seconds."
  ],
  [
    "Two battery-powered toy cars start 64 centimeters apart and drive straight toward each other, one at 6 cm per second and one at 10 cm per second. How many seconds until they meet?",
    4,
    "seconds",
    "They close the gap by 16 cm each second. Divide the initial 64 cm by 16 cm per second."
  ],
  [
    "A project runs for 100 consecutive calendar dates, starting on a Friday and counting that Friday as day 1. How many of those dates are Saturdays or Sundays?",
    29,
    "weekend days",
    "The first 98 days are 14 full weeks, with two weekend dates each. The extra dates are Friday and Saturday, adding one more."
  ],
  [
    "Sixteen bulbs are equally spaced around a ring. Start on one bulb, then move forward three bulb positions every hop. After how many hops do you first return to the starting bulb?",
    16,
    "hops",
    "Returning means moving a multiple of 16 positions. The first positive multiple of both 3 and 16 is 48, reached after 16 hops."
  ],
  [
    "Seven identical bottles hold 0.8 liters each when full. Four are full and three are exactly half full. How many liters are in the bottles altogether, to the nearest tenth?",
    4.4,
    "liters",
    "The four full bottles hold 3.2 liters. The other three hold 0.4 liters each, adding 1.2 liters."
  ],
  [
    "Thirty identical solid beads are fully submerged in a measuring cup. They raise the reading from 500 mL to 725 mL. How many milliliters does each bead displace, to the nearest tenth?",
    7.5,
    "mL",
    "The beads displace 225 mL together. Divide that increase by 30 to get 7.5 mL per bead."
  ],
  [
    "You walk 900 meters uphill at exactly 2 km per hour and return the same way at exactly 3 km per hour. With no stops, how many whole minutes does the trip take?",
    45,
    "minutes",
    "Going up takes 0.9 ÷ 2 hours, or 27 minutes. Returning takes 0.9 ÷ 3 hours, or 18 minutes. Together they take 45 minutes."
  ],
  [
    "A lamp costs $38. A voucher takes $7 off first, then a sale takes 20% off the remaining price. With no taxes or fees, what do you pay to the nearest cent?",
    24.8,
    "dollars",
    "After the voucher, the price is $31. Paying 80% of $31 gives $24.80."
  ],
  [
    "A flag maker has five different colors and makes one flag for every choice of three colors. The order of the colors doesn't count and no color can repeat on a flag. How many flags are made?",
    10,
    "flags",
    "There are 5 × 4 × 3 ordered choices. Each three-color group appears in six different orders, so divide 60 by 6."
  ],
  [
    "A 38-second recording plays at 80% of its normal speed. How many seconds does playback take, to the nearest tenth?",
    47.5,
    "seconds",
    "At 80% speed, each real second plays 0.8 seconds of the recording. Divide 38 by 0.8."
  ],
  [
    "Two signal lights blink together at time zero. One blinks every 9 seconds and the other every 14 seconds. How many seconds pass before they blink together again?",
    126,
    "seconds",
    "We need the first positive multiple of both 9 and 14. They have no factors in common other than 1, so it is 9 × 14."
  ],
  [
    "A fair trades four paper badges for three wooden tokens, then three wooden tokens for two prizes. You bring 71 paper badges and make every full trade you can. How many prizes do you get?",
    34,
    "prizes",
    "Seventeen groups of four badges yield 51 wooden tokens, with three badges left over. Those 51 tokens make seventeen full groups of three, each worth two prizes."
  ]
];
export const numeric = estimates.map(
  ([text, value, unit, explanation, source], i) => ({
    id: `estimate-${i + 1}`,
    text,
    value,
    unit,
    explanation,
    source,
    reviewed,
    verification: source ? "source" : "calculation",
  }),
);
type Comparison = [string, number, string, number, string, string, string?];
const comparisons: Comparison[] = [
  [
    "Tokyo's mapped latitude north, to the nearest tenth",
    35.7,
    "Seoul's mapped latitude north, to the nearest tenth",
    37.6,
    "degrees north",
    "Natural Earth gives Tokyo about 35.687° N and Seoul about 37.568° N. Seoul lies farther north.",
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_populated_places_simple.geojson"
  ],
  [
    "Degrees south at Auckland's mapped city center, to the nearest tenth",
    36.8,
    "Degrees south at Sydney's mapped city center, to the nearest tenth",
    33.9,
    "degrees south",
    "Natural Earth places Auckland at about 36.848° S and Sydney at about 33.871° S. Sydney is closer to the equator.",
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_populated_places_simple.geojson"
  ],
  [
    "One rotation of Uranus, to the nearest tenth of an hour",
    17.2,
    "One rotation of Neptune, to the nearest tenth of an hour",
    16.1,
    "hours",
    "OpenStax lists a rotation period of 17.2 hours for Uranus and 16.1 hours for Neptune. Neptune takes less time to spin, even though its orbit is farther out.",
    "https://raw.githubusercontent.com/openstax/osbooks-astronomy/main/modules/m59858/index.cnxml"
  ],
  [
    "Venus's diameter, to the nearest kilometer",
    12120,
    "Earth's diameter, to the nearest kilometer",
    12756,
    "km",
    "OpenStax's planetary table gives Venus about 12,120 km across and Earth about 12,756 km across.",
    "https://raw.githubusercontent.com/openstax/osbooks-astronomy/main/modules/m59816/index.cnxml"
  ],
  [
    "Mean of three lengths: 8 m, 11 m and 17 m",
    12,
    "Mean of three lengths: 6 m, 11 m and 19 m",
    12,
    "meters",
    "Both triples add to 36 m. Dividing each sum by three gives the same mean of 12 m."
  ],
  [
    "Paper needed for thirty-two 7 cm by 7 cm squares, with no trimming waste",
    1568,
    "Paper needed for twenty-eight 8 cm by 8 cm squares, with no trimming waste",
    1792,
    "square centimeters",
    "Multiply the area of one square by its quantity. The first batch needs 32 × 49 cm². The second needs 28 × 64 cm²."
  ],
  [
    "Distance for seven and a half laps of a 400 m track",
    3000,
    "Distance for eight laps of a 365 m track",
    2920,
    "meters",
    "Seven and a half laps of the longer track cover 3,000 m. Eight laps of the shorter track cover 2,920 m."
  ],
  [
    "Water in thirty-six full 250 mL bottles",
    9000,
    "Water in twelve full 0.75-liter bottles",
    9000,
    "mL",
    "Thirty-six bottles at 250 mL hold 9,000 mL. Twelve bottles at 750 mL each hold exactly the same volume."
  ],
  [
    "Two plays of a 75-second clip, with a single 10-second silence between them",
    160,
    "Three plays of a 54-second clip, with no silence between them",
    162,
    "seconds",
    "The first sequence takes 75 + 10 + 75 = 160 seconds. The second takes 3 × 54 = 162 seconds."
  ],
  [
    "Pages left after reading the first 100 pages of a 160-page book",
    60,
    "Pages left after reading the first 76 pages of a 132-page book",
    56,
    "pages",
    "The remaining counts are 160 − 100 = 60 and 132 − 76 = 56."
  ],
  [
    "Price for nine erasers at 24 cents each",
    216,
    "Price for eight erasers at 27 cents each",
    216,
    "cents",
    "Both 9 × 24 and 8 × 27 equal 216 cents before any taxes or fees."
  ],
  [
    "Total perimeter of two separate squares with 5 cm sides",
    40,
    "Outside perimeter after joining those squares edge to edge",
    30,
    "centimeters",
    "The separate squares have eight 5 cm sides in the total. The joint removes two sides from the outside edge, giving a 5 cm by 10 cm rectangle."
  ],
  [
    "The size of the temperature change from −7°C to 6°C",
    13,
    "The size of the temperature change from 20°C to 8°C",
    12,
    "degrees Celsius",
    "Measure how far apart the temperatures are. Crossing zero from −7 to 6 moves 13 degrees. Cooling from 20 to 8 moves 12."
  ],
  [
    "Total turning angle for sixteen consecutive 22.5° turns in one direction",
    360,
    "Total turning angle for nine consecutive 40° turns in one direction",
    360,
    "degrees",
    "Sixteen 22.5° turns make exactly 360°. Nine 40° turns also make 360°."
  ],
  [
    "Share of the marbles that are blue in a bag with 3 blue marbles out of 8",
    37.5,
    "Share of the marbles that are blue in a bag with 9 blue marbles out of 20",
    45,
    "percent",
    "Three eighths is 37.5%. Nine twentieths is 45%, so the second bag has a greater proportion of blue marbles."
  ],
  [
    "Mass of four bags of dried fruit weighing 375 grams each",
    1500,
    "Mass of twenty packets weighing 74 grams each",
    1480,
    "grams",
    "Four 375 g bags weigh 1,500 g altogether. Twenty 74 g packets weigh 1,480 g."
  ],
  [
    "Average speed after covering 4.5 km in 15 minutes",
    18,
    "Average speed after covering 7.5 km in 25 minutes",
    18,
    "km per hour",
    "Both trips cover 0.3 km per minute. At 60 minutes per hour, that is 18 km per hour."
  ],
  [
    "Volume of a cube measuring 11 cm on each edge",
    1331,
    "Volume of a rectangular box measuring 13 cm by 9 cm by 12 cm",
    1404,
    "cubic centimeters",
    "Multiply the three dimensions: 11 × 11 × 11 = 1,331. The rectangular box holds 13 × 9 × 12 = 1,404 cubic centimeters."
  ],
  [
    "The difference between 1,000 and 641",
    359,
    "How many whole numbers are there from 214 through 573 inclusive?",
    360,
    "whole units",
    "The first subtraction gives 359. The distance from 214 to 573 is also 359, but counting both endpoints adds one."
  ],
  [
    "Sum of the first five positive odd numbers",
    25,
    "The number of unit squares in a 5-by-5 grid",
    25,
    "units",
    "The first five positive odd numbers add to 1 + 3 + 5 + 7 + 9 = 25. The grid also has 5 × 5 = 25 unit squares."
  ]
];
export const comparison = comparisons.map(
  ([left, a, text, b, unit, explanation, source], i) => ({
    id: `compare-${i + 1}`,
    left,
    a,
    text,
    b,
    unit,
    explanation,
    source,
    reviewed,
    verification: source ? "source" : "calculation",
  }),
);

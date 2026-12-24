/*
  THE PAINTINGS LIST (shown in Works)
  ------------------
  To add a painting: copy one block from { to }, paste it, and change the details.
  Put the photo in images/paintings/ (or images/commissions/) and write the folder and file name in "image",
  for example "paintings/sunset.jpg". Leave size as "" to leave it off. Prices are not shown on the site; visitors contact Mark.
  A painting that is on the Works For Sale list should not be listed here too.
  title and size can be "" when unknown. alt describes the picture for people who use a screen reader; it does not show on the page.
  To mark a painting sold: change status to "sold". To hide it: delete its block.
  Sizes are image size (width × height, in inches), then the framed outside size.
*/
/* The pull-down menu categories. A painting's "category" must match one of the short names on the left.
   To show a painting in two categories, put a space between them: "architecture lighthouses". */
const CATEGORIES = {
  "portraits": "Portraits",
  "petraits": "Petraits",
  "wildlife": "Wildlife",
  "lighthouses": "Lighthouses",
  "botanical": "Botanical",
  "land-and-sea-scape": "Land and Sea Scape",
  "architecture": "Architecture",
};

const PAINTINGS = [
  {
    title: "",
    category: "portraits",
    image: "works/portraits-01.webp",
    size: "",
    shape: 1.307,
    alt: "Two young brothers laughing together"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-02.webp",
    size: "",
    shape: 0.702,
    alt: "Smiling child in a white sun hat"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-03.webp",
    size: "",
    shape: 1.293,
    alt: "Rescue crew working around a wrecked truck among rocks"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-04.webp",
    size: "",
    shape: 1.266,
    alt: "Three smiling brothers in blue shirts"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-05.webp",
    size: "",
    shape: 1.211,
    alt: "Two brothers hugging"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-06.webp",
    size: "",
    shape: 0.686,
    alt: "Girl leaning on a tree branch"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-07.webp",
    size: "",
    shape: 1.392,
    alt: "Girl and boy smiling at each other"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-09.webp",
    size: "",
    shape: 1.275,
    alt: "Two boys with their black dog"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-10.webp",
    size: "",
    shape: 0.720,
    alt: "Baby wearing a pink bow"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-11.webp",
    size: "",
    shape: 1.251,
    alt: "Boy hugging a golden Labrador"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-12.webp",
    size: "",
    shape: 0.776,
    alt: "Young rider with a white horse"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-13.webp",
    size: "",
    shape: 0.730,
    alt: "Laughing baby in green pajamas"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-14.webp",
    size: "",
    shape: 0.775,
    alt: "Girl on a swing in a denim jacket"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-01.webp",
    size: "",
    shape: 0.760,
    alt: "Dark long-haired dog in profile"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-02.webp",
    size: "",
    shape: 0.806,
    alt: "Tabby cat beside a wicker basket"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-03.webp",
    size: "",
    shape: 1.350,
    alt: "Three Australian shepherds"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-04.webp",
    size: "",
    shape: 1.381,
    alt: "Black and white cat beside an orange and white cat"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-05.webp",
    size: "",
    shape: 1.372,
    alt: "Long-haired cat lying on a wood floor"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-06.webp",
    size: "",
    shape: 0.726,
    alt: "Mastiff against a blue sky"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-07.webp",
    size: "",
    shape: 1.333,
    alt: "Three Westies and a white poodle"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-08.webp",
    size: "",
    shape: 0.744,
    alt: "Smiling husky with blue eyes"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-09.webp",
    size: "",
    shape: 0.780,
    alt: "Small long-eared black dog"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-10.webp",
    size: "",
    shape: 1.337,
    alt: "Four dogs on a sofa"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-11.webp",
    size: "",
    shape: 0.767,
    alt: "Two tabby cats"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-12.webp",
    size: "",
    shape: 1.162,
    alt: "Black and white cat with one paw over the mat"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-13.webp",
    size: "",
    shape: 1.266,
    alt: "Two dogs on the beach"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-14.webp",
    size: "",
    shape: 0.816,
    alt: "White dog on a leather chair"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-15.webp",
    size: "",
    shape: 1.105,
    alt: "Dog resting on a ladybug pillow"
  },
  {
    title: "Pet portrait",
    category: "petraits",
    image: "commissions/pet-huskies.webp",
    size: '24" × 36"',
    framed: "",
    shape: 1.397,
    status: "commission",
    description: "A commissioned watercolor portrait of two huskies."
  },
  {
    title: "Pet portrait",
    category: "petraits",
    image: "commissions/pet-bulldog.webp",
    size: '16" × 24"',
    framed: "",
    shape: 0.766,
    status: "commission",
    description: "A commissioned watercolor portrait of a bulldog."
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-01.webp",
    size: "",
    shape: 0.737,
    alt: "Bobcat on a rocky ledge"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-02.webp",
    size: "",
    shape: 0.727,
    alt: "Raccoon and her kit in a tree"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-03.webp",
    size: "",
    shape: 1.226,
    alt: "Mountain lion on a fallen branch"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-04.webp",
    size: "",
    shape: 0.746,
    alt: "Wolf and pup howling"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-05.webp",
    size: "",
    shape: 1.260,
    alt: "Orcas at sunset"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-06.webp",
    size: "",
    shape: 0.689,
    alt: "Quail family among pine cones"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-07.webp",
    size: "",
    shape: 1.327,
    alt: "Lion family with two cubs"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-08.webp",
    size: "",
    shape: 1.381,
    alt: "Tiger"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-09.webp",
    size: "",
    shape: 1.430,
    alt: "Close-up of a zebra's eye"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-10.webp",
    size: "",
    shape: 3.562,
    alt: "Dolphins and pelicans in the surf"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-11.webp",
    size: "",
    shape: 1.362,
    alt: "Monarch butterflies on a bird of paradise flower"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-12.webp",
    size: "",
    shape: 1.279,
    alt: "Three fox kits"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-13.webp",
    size: "",
    shape: 2.709,
    alt: "Life cycle of the monarch butterfly"
  },
  {
    title: "",
    category: "architecture",
    image: "works/lighthouses-01.webp",
    size: "",
    shape: 1.359,
    alt: "Screw-pile lighthouse above stormy green water"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-01.webp",
    size: "",
    shape: 1.298,
    alt: "Hummingbird at a bird of paradise flower"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-02.webp",
    size: "",
    shape: 0.758,
    alt: "Yellow and purple pansies"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-03.webp",
    size: "",
    shape: 0.716,
    alt: "Sunflowers"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-04.webp",
    size: "",
    shape: 0.771,
    alt: "Birds of paradise in bloom and drying"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-05.webp",
    size: "",
    shape: 0.704,
    alt: "Yellow roses"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-06.webp",
    size: "",
    shape: 0.994,
    alt: "White calla lilies"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-07.webp",
    size: "",
    shape: 0.696,
    alt: "Red roses in an oval"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-08.webp",
    size: "",
    shape: 0.735,
    alt: "Pitcher plants and flowers at a greenhouse window"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-01.webp",
    size: "",
    shape: 1.360,
    alt: "Lagoon and bluffs at sunset"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-02.webp",
    size: "",
    shape: 1.286,
    alt: "Coastal golf course and cliffs under a pine tree"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-03.webp",
    size: "",
    shape: 1.770,
    alt: "Three views of a coastal reserve from morning to dusk"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-04.webp",
    size: "",
    shape: 1.368,
    alt: "Cliffs, palms and a green shelter above a cove"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-05.webp",
    size: "",
    shape: 1.328,
    alt: "Canyon and river at sunset"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-07.webp",
    size: "",
    shape: 0.733,
    alt: "Hot air balloons over hills"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-08.webp",
    size: "",
    shape: 1.303,
    alt: "Hillsides of poppies and wildflowers"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-09.webp",
    size: "",
    shape: 0.713,
    alt: "Wildflowers above a rocky cove"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-10.webp",
    size: "",
    shape: 1.311,
    alt: "Person and dog playing in the surf"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-11.webp",
    size: "",
    shape: 2.701,
    alt: "Sea wall and beach with a green lookout"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-12.webp",
    size: "",
    shape: 0.733,
    alt: "Lagoon seen through pine branches"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-14.webp",
    size: "",
    shape: 0.779,
    alt: "Beach stones on curling paper"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-15.webp",
    size: "",
    shape: 0.769,
    alt: "City rooftops at sunset"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-16.webp",
    size: "",
    shape: 0.726,
    alt: "Plaza and bell tower in the late afternoon"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-17.webp",
    size: "",
    shape: 1.354,
    alt: "Statue of Liberty and the harbor"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-18.webp",
    size: "",
    shape: 0.779,
    alt: "Face of the Statue of Liberty in bright colors"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-19.webp",
    size: "",
    shape: 1.407,
    alt: "Canal lined with colorful houses"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-20.webp",
    size: "",
    shape: 1.362,
    alt: "Red torii gate at low tide"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-21.webp",
    size: "",
    shape: 2.703,
    alt: "Red and silver train at Del Mar station"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-22.webp",
    size: "",
    shape: 1.289,
    alt: "Tudor-style rooftops at sunset"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-23.webp",
    size: "",
    shape: 0.567,
    alt: "Cat in an open doorway"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-24.webp",
    size: "",
    shape: 0.728,
    alt: "Front porch with a rocking chair and flowers"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-25.webp",
    size: "",
    shape: 0.739,
    alt: "Spaniel on the steps of a wooden house"
  },
  {
    title: "",
    category: "architecture",
    image: "works/land-and-sea-scape-26.webp",
    size: "",
    shape: 0.776,
    alt: "The Western Wall in Jerusalem"
  }
];

/*
  THE SLIDESHOW AT THE TOP OF THE PAGE
  ------------------------------------
  Shows these photos in this order. To add one, put the photo in a folder inside images/
  and add a line below with the folder and file name. alt names the picture for people who
  use a screen reader; it does not show on the page.
*/
const SLIDESHOW = [
  { image: "commissions/pet-huskies.webp",             alt: "Pet portrait" },
  { image: "for-sale/point-pinos-ca.webp",            alt: "Point Pinos, CA" },
  { image: "works/portraits-02.webp",                  alt: "Portrait" },
  { image: "commissions/pet-bulldog.webp",             alt: "Pet portrait" },
  { image: "for-sale/tipping-point.webp",             alt: "Tipping Point" }
];

/*
  WORKS FOR SALE
  --------------
  Shown on for-sale.html with title and size. Prices are not shown; visitors contact Mark.
  When a painting sells, change status to "sold", or delete its block to take it off the page.
  size is height × width in inches, without the frame. shape is the photo's width divided by its height.
  image is the large photo. Each .webp photo also has lighter copies with the same name in the small and medium folders next to it.
*/
const FOR_SALE = [
  {
    title: "Tipping Point",
    category: "wildlife",
    image: "for-sale/tipping-point.webp",
    size: '22" × 30", deckle edge',
    shape: 1.404,
    status: "available"
  },
  {
    title: "A Very Still Life",
    category: "portraits",
    image: "for-sale/a-very-still-life.webp",
    size: '17.5" × 13.5"',
    shape: 0.795,
    status: "available"
  },
  {
    title: "Art of Racing",
    category: "wildlife",
    image: "for-sale/art-of-racing.webp",
    size: '11" × 16", deckle edge',
    shape: 1.46,
    status: "available"
  },
  {
    title: "Beach Boy",
    category: "portraits",
    image: "for-sale/beach-boy.webp",
    size: '4" × 6"',
    shape: 1.584,
    status: "available"
  },
  {
    title: "Best Price",
    category: "portraits",
    image: "for-sale/best-price.webp",
    size: '17" × 12.5"',
    shape: 0.754,
    status: "available"
  },
  {
    title: "Bird Meets Bird",
    category: "wildlife",
    image: "for-sale/bird-meets-bird.webp",
    size: '9.5" × 7.5"',
    shape: 0.769,
    status: "available"
  },
  {
    title: "Classic Del Mar",
    category: "architecture",
    image: "for-sale/classic-del-mar.webp",
    size: '7.5" × 30", deckle edge',
    shape: 5.608,
    status: "available"
  },
  {
    title: "Copper River Hunter",
    category: "wildlife",
    image: "for-sale/copper-river-hunter.webp",
    size: '10" × 22.5", deckle edge',
    shape: 2.385,
    status: "available"
  },
  {
    title: "Cow and a Half",
    category: "wildlife",
    image: "for-sale/cow-and-a-half.webp",
    size: '9" × 9"',
    shape: 1.016,
    status: "available"
  },
  {
    title: "Flowers Through Picasso",
    category: "portraits",
    image: "for-sale/flowers-through-picasso.webp",
    size: '15.5" × 13.5"',
    shape: 0.765,
    status: "available"
  },
  {
    title: "Giant Bird of Paradise",
    category: "botanical",
    image: "for-sale/giant-bird-of-paradise.webp",
    size: '30" × 22.5", deckle edge',
    shape: 0.713,
    status: "available"
  },
  {
    title: "Guia Lighthouse, Macau",
    category: "lighthouses",
    image: "for-sale/guia-lighthouse-macau.webp",
    size: '7.5" × 4.5"',
    shape: 0.603,
    status: "available"
  },
  {
    title: "Halong Bay",
    category: "land-and-sea-scape",
    image: "for-sale/halong-bay.webp",
    size: '5" × 7"',
    shape: 1.314,
    status: "available"
  },
  {
    title: "Herding Mustangs",
    category: "wildlife",
    image: "for-sale/herding-mustangs.webp",
    size: '12.5" × 22.5", deckle edge',
    shape: 2.024,
    status: "available"
  },
  {
    title: "Justify 3X",
    category: "wildlife",
    image: "for-sale/justify-3x.webp",
    size: '14" × 17.5"',
    shape: 1.501,
    status: "available"
  },
  {
    title: "La Costa #11",
    category: "land-and-sea-scape",
    image: "for-sale/la-costa-11.webp",
    size: '10.5" × 14.5"',
    shape: 1.397,
    status: "available"
  },
  {
    title: "Looking at You",
    category: "portraits",
    image: "for-sale/looking-at-you.webp",
    size: '24" × 17.5"',
    shape: 0.702,
    status: "available"
  },
  {
    title: "Nyquist's Quest",
    category: "wildlife",
    image: "for-sale/nyquists-quest.webp",
    size: '13.5" × 17.5"',
    shape: 1.286,
    status: "available"
  },
  {
    title: "Oxpecker? What Oxpecker?",
    category: "wildlife",
    image: "for-sale/oxpecker-what-oxpecker.webp",
    size: '14" × 18"',
    shape: 1.355,
    status: "available"
  },
  {
    title: "Picasso's Hands Holding Sun Flowers",
    category: "botanical",
    image: "for-sale/picassos-hands-holding-sun-flowers.webp",
    size: '30" × 22.5", deckle edge',
    shape: 0.791,
    status: "available"
  },
  {
    title: "Red Rock Crossing, Sedona",
    category: "land-and-sea-scape",
    image: "for-sale/red-rock-crossing-sedona.webp",
    size: '10.5" × 14.5"',
    shape: 1.377,
    status: "available"
  },
  {
    title: "Rich Strike at 80 to 1",
    category: "wildlife",
    image: "for-sale/rich-strike-at-80-to-1.webp",
    size: '18" × 14"',
    shape: 0.775,
    status: "available"
  },
  {
    title: "San Miguel D'Allende",
    category: "architecture",
    image: "for-sale/san-miguel-dallende.webp",
    size: '5" × 7"',
    shape: 1.475,
    status: "available"
  },
  {
    title: "Torrey Pines Staring Contest",
    category: "wildlife",
    image: "for-sale/torrey-pines-staring-contest.webp",
    size: '14" × 20"',
    shape: 1.429,
    status: "available"
  },
  {
    title: "Vigilance",
    category: "wildlife",
    image: "for-sale/vigilance.webp",
    size: '9" × 9"',
    shape: 1.036,
    status: "available"
  },
  {
    title: "White Knight",
    category: "wildlife",
    image: "for-sale/white-knight.webp",
    size: '18" × 14.5"',
    shape: 0.844,
    status: "available"
  },
  {
    title: "Will Fur Fly?",
    category: "petraits",
    image: "for-sale/will-fur-fly.webp",
    size: '14.5" × 11"',
    shape: 0.732,
    status: "available"
  },
  {
    title: "Yellow For You",
    category: "botanical",
    image: "for-sale/yellow-for-you.webp",
    size: '11" × 8"',
    shape: 0.787,
    status: "available"
  },
  {
    title: "Yo Lookin' At Me?",
    category: "wildlife",
    image: "for-sale/yo-lookin-at-me.webp",
    size: '9.5" × 7.5"',
    shape: 0.815,
    status: "available"
  },
  {
    title: "You Look Familiar",
    category: "wildlife",
    image: "for-sale/you-look-familiar.webp",
    size: '9" × 6"',
    shape: 0.723,
    status: "available"
  },
  {
    title: "Assateague, VA",
    category: "lighthouses",
    image: "for-sale/assateague-va.webp",
    size: '22" × 30"',
    shape: 1.349,
    status: "available"
  },
  {
    title: "Barnegat, NJ",
    category: "lighthouses",
    image: "for-sale/barnegat-nj.webp",
    size: '22" × 30"',
    shape: 1.361,
    status: "available"
  },
  {
    title: "Cape Florida, FL",
    category: "lighthouses",
    image: "for-sale/cape-florida-fl.webp",
    size: '22" × 30"',
    shape: 1.341,
    status: "available"
  },
  {
    title: "East Brother, CA",
    category: "lighthouses",
    image: "for-sale/east-brother-ca.webp",
    size: '22" × 30"',
    shape: 1.355,
    status: "available"
  },
  {
    title: "Fire Island, NY",
    category: "lighthouses",
    image: "for-sale/fire-island-ny.webp",
    size: '22" × 30"',
    shape: 1.345,
    status: "available"
  },
  {
    title: "Jeffrey Hook, NY",
    category: "lighthouses",
    image: "for-sale/jeffery-hook-ny.webp",
    size: '22" × 30"',
    shape: 1.354,
    status: "available"
  },
  {
    title: "Key West, FL",
    category: "lighthouses",
    image: "for-sale/key-west-fl.webp",
    size: '22" × 30"',
    shape: 1.331,
    status: "available"
  },
  {
    title: "Morris Island, SC",
    category: "lighthouses",
    image: "for-sale/morris-island-sc.webp",
    size: '22" × 30"',
    shape: 1.347,
    status: "available"
  },
  {
    title: "Point Pinos, CA",
    category: "lighthouses",
    image: "for-sale/point-pinos-ca.webp",
    size: '22" × 30"',
    shape: 1.313,
    status: "available"
  },
  {
    title: "Sanibel Island, FL",
    category: "lighthouses",
    image: "for-sale/sanibel-island-fl.webp",
    size: '22" × 30"',
    shape: 1.334,
    status: "available"
  },
  {
    title: "Whitefish Point, MI",
    category: "lighthouses",
    image: "for-sale/whitefish-point-mi.webp",
    size: '22" × 30"',
    shape: 1.346,
    status: "available"
  },
  {
    title: "Yaquina Bay, OR",
    category: "lighthouses",
    image: "for-sale/yaquina-bay-or.webp",
    size: '22" × 30"',
    shape: 1.349,
    status: "available"
  }
];

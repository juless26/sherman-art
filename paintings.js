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
/* The pull-down menu categories. A painting's "category" must match one of the short names on the left. */
const CATEGORIES = {
  "portraits": "Portraits",
  "petraits": "Petraits",
  "wildlife": "Wildlife",
  "lighthouses": "Lighthouses",
  "botanical": "Botanical",
  "land-and-sea-scape": "Land and Sea Scape",
};

const PAINTINGS = [
  {
    title: "",
    category: "portraits",
    image: "works/portraits-01.jpg",
    thumb: "works/small/portraits-01.jpg",
    size: "",
    shape: 1.307,
    alt: "Two young brothers laughing together"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-02.jpg",
    thumb: "works/small/portraits-02.jpg",
    size: "",
    shape: 0.702,
    alt: "Smiling child in a white sun hat"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-03.jpg",
    thumb: "works/small/portraits-03.jpg",
    size: "",
    shape: 1.293,
    alt: "Rescue crew working around a wrecked truck among rocks"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-04.jpg",
    thumb: "works/small/portraits-04.jpg",
    size: "",
    shape: 1.266,
    alt: "Three smiling brothers in blue shirts"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-05.jpg",
    thumb: "works/small/portraits-05.jpg",
    size: "",
    shape: 1.211,
    alt: "Two brothers hugging"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-06.jpg",
    thumb: "works/small/portraits-06.jpg",
    size: "",
    shape: 0.686,
    alt: "Girl leaning on a tree branch"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-07.jpg",
    thumb: "works/small/portraits-07.jpg",
    size: "",
    shape: 1.392,
    alt: "Girl and boy smiling at each other"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-08.jpg",
    thumb: "works/small/portraits-08.jpg",
    size: "",
    shape: 0.695,
    alt: "Barber at work in his shop"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-09.jpg",
    thumb: "works/small/portraits-09.jpg",
    size: "",
    shape: 1.275,
    alt: "Two boys with their black dog"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-10.jpg",
    thumb: "works/small/portraits-10.jpg",
    size: "",
    shape: 0.720,
    alt: "Baby wearing a pink bow"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-11.jpg",
    thumb: "works/small/portraits-11.jpg",
    size: "",
    shape: 1.251,
    alt: "Boy hugging a golden Labrador"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-12.jpg",
    thumb: "works/small/portraits-12.jpg",
    size: "",
    shape: 0.776,
    alt: "Young rider with a white horse"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-13.jpg",
    thumb: "works/small/portraits-13.jpg",
    size: "",
    shape: 0.730,
    alt: "Laughing baby in green pajamas"
  },
  {
    title: "",
    category: "portraits",
    image: "works/portraits-14.jpg",
    thumb: "works/small/portraits-14.jpg",
    size: "",
    shape: 0.775,
    alt: "Girl on a swing in a denim jacket"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-01.jpg",
    thumb: "works/small/petraits-01.jpg",
    size: "",
    shape: 0.760,
    alt: "Dark long-haired dog in profile"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-02.jpg",
    thumb: "works/small/petraits-02.jpg",
    size: "",
    shape: 0.806,
    alt: "Tabby cat beside a wicker basket"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-03.jpg",
    thumb: "works/small/petraits-03.jpg",
    size: "",
    shape: 1.350,
    alt: "Three Australian shepherds"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-04.jpg",
    thumb: "works/small/petraits-04.jpg",
    size: "",
    shape: 1.381,
    alt: "Black and white cat beside an orange and white cat"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-05.jpg",
    thumb: "works/small/petraits-05.jpg",
    size: "",
    shape: 1.372,
    alt: "Long-haired cat lying on a wood floor"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-06.jpg",
    thumb: "works/small/petraits-06.jpg",
    size: "",
    shape: 0.726,
    alt: "Mastiff against a blue sky"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-07.jpg",
    thumb: "works/small/petraits-07.jpg",
    size: "",
    shape: 1.333,
    alt: "Three Westies and a white poodle"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-08.jpg",
    thumb: "works/small/petraits-08.jpg",
    size: "",
    shape: 0.744,
    alt: "Smiling husky with blue eyes"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-09.jpg",
    thumb: "works/small/petraits-09.jpg",
    size: "",
    shape: 0.780,
    alt: "Small long-eared black dog"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-10.jpg",
    thumb: "works/small/petraits-10.jpg",
    size: "",
    shape: 1.337,
    alt: "Four dogs on a sofa"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-11.jpg",
    thumb: "works/small/petraits-11.jpg",
    size: "",
    shape: 0.767,
    alt: "Two tabby cats"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-12.jpg",
    thumb: "works/small/petraits-12.jpg",
    size: "",
    shape: 1.162,
    alt: "Black and white cat with one paw over the mat"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-13.jpg",
    thumb: "works/small/petraits-13.jpg",
    size: "",
    shape: 1.266,
    alt: "Two dogs on the beach"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-14.jpg",
    thumb: "works/small/petraits-14.jpg",
    size: "",
    shape: 0.816,
    alt: "White dog on a leather chair"
  },
  {
    title: "",
    category: "petraits",
    image: "works/petraits-15.jpg",
    thumb: "works/small/petraits-15.jpg",
    size: "",
    shape: 1.105,
    alt: "Dog resting on a ladybug pillow"
  },
  {
    title: "Pet portrait",
    category: "petraits",
    image: "commissions/pet-huskies.jpg",
    size: '24" × 36"',
    framed: "",
    shape: 1.397,
    status: "commission",
    description: "A commissioned watercolor portrait of two huskies."
  },
  {
    title: "Pet portrait",
    category: "petraits",
    image: "commissions/pet-bulldog.jpg",
    size: '16" × 24"',
    framed: "",
    shape: 0.766,
    status: "commission",
    description: "A commissioned watercolor portrait of a bulldog."
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-01.jpg",
    thumb: "works/small/wildlife-01.jpg",
    size: "",
    shape: 0.737,
    alt: "Bobcat on a rocky ledge"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-02.jpg",
    thumb: "works/small/wildlife-02.jpg",
    size: "",
    shape: 0.727,
    alt: "Raccoon and her kit in a tree"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-03.jpg",
    thumb: "works/small/wildlife-03.jpg",
    size: "",
    shape: 1.226,
    alt: "Mountain lion on a fallen branch"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-04.jpg",
    thumb: "works/small/wildlife-04.jpg",
    size: "",
    shape: 0.746,
    alt: "Wolf and pup howling"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-05.jpg",
    thumb: "works/small/wildlife-05.jpg",
    size: "",
    shape: 1.260,
    alt: "Orcas at sunset"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-06.jpg",
    thumb: "works/small/wildlife-06.jpg",
    size: "",
    shape: 0.689,
    alt: "Quail family among pine cones"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-07.jpg",
    thumb: "works/small/wildlife-07.jpg",
    size: "",
    shape: 1.327,
    alt: "Lion family with two cubs"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-08.jpg",
    thumb: "works/small/wildlife-08.jpg",
    size: "",
    shape: 1.381,
    alt: "Tiger"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-09.jpg",
    thumb: "works/small/wildlife-09.jpg",
    size: "",
    shape: 1.430,
    alt: "Close-up of a zebra's eye"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-10.jpg",
    thumb: "works/small/wildlife-10.jpg",
    size: "",
    shape: 3.562,
    alt: "Dolphins and pelicans in the surf"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-11.jpg",
    thumb: "works/small/wildlife-11.jpg",
    size: "",
    shape: 1.362,
    alt: "Monarch butterflies on a bird of paradise flower"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-12.jpg",
    thumb: "works/small/wildlife-12.jpg",
    size: "",
    shape: 1.279,
    alt: "Three fox kits"
  },
  {
    title: "",
    category: "wildlife",
    image: "works/wildlife-13.jpg",
    thumb: "works/small/wildlife-13.jpg",
    size: "",
    shape: 2.709,
    alt: "Life cycle of the monarch butterfly"
  },
  {
    title: "When Birds Meet",
    category: "wildlife",
    image: "paintings/when-birds-meet.jpg",
    size: '11" × 14"',
    framed: '20" × 24" framed',
    shape: 1.431,
    status: "available",
    description: "Hummingbird meeting up with Bird of Paradise."
  },
  {
    title: "Have We Met?",
    category: "wildlife",
    image: "paintings/have-we-met.jpg",
    size: '7" × 10"',
    framed: '14" × 17" framed',
    shape: 0.742,
    status: "available",
    description: "A lilac-breasted roller mistaking a cluster of leaves for another of its kind."
  },
  {
    title: "",
    category: "lighthouses",
    image: "works/lighthouses-01.jpg",
    thumb: "works/small/lighthouses-01.jpg",
    size: "",
    shape: 1.359,
    alt: "Screw-pile lighthouse above stormy green water"
  },
  {
    title: "Old Point Loma Lighthouse",
    category: "lighthouses",
    image: "paintings/old-point-loma.jpg",
    size: '6" × 20"',
    framed: '11" × 25" framed',
    shape: 3.522,
    status: "available",
    description: "The Old Point Loma Lighthouse at Cabrillo National Monument in San Diego."
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-01.jpg",
    thumb: "works/small/botanical-01.jpg",
    size: "",
    shape: 1.298,
    alt: "Hummingbird at a bird of paradise flower"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-02.jpg",
    thumb: "works/small/botanical-02.jpg",
    size: "",
    shape: 0.758,
    alt: "Yellow and purple pansies"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-03.jpg",
    thumb: "works/small/botanical-03.jpg",
    size: "",
    shape: 0.716,
    alt: "Sunflowers"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-04.jpg",
    thumb: "works/small/botanical-04.jpg",
    size: "",
    shape: 0.771,
    alt: "Birds of paradise in bloom and drying"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-05.jpg",
    thumb: "works/small/botanical-05.jpg",
    size: "",
    shape: 0.704,
    alt: "Yellow roses"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-06.jpg",
    thumb: "works/small/botanical-06.jpg",
    size: "",
    shape: 0.994,
    alt: "White calla lilies"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-07.jpg",
    thumb: "works/small/botanical-07.jpg",
    size: "",
    shape: 0.696,
    alt: "Red roses in an oval"
  },
  {
    title: "",
    category: "botanical",
    image: "works/botanical-08.jpg",
    thumb: "works/small/botanical-08.jpg",
    size: "",
    shape: 0.735,
    alt: "Pitcher plants and flowers at a greenhouse window"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-01.jpg",
    thumb: "works/small/land-and-sea-scape-01.jpg",
    size: "",
    shape: 1.360,
    alt: "Lagoon and bluffs at sunset"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-02.jpg",
    thumb: "works/small/land-and-sea-scape-02.jpg",
    size: "",
    shape: 1.286,
    alt: "Coastal golf course and cliffs under a pine tree"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-03.jpg",
    thumb: "works/small/land-and-sea-scape-03.jpg",
    size: "",
    shape: 1.770,
    alt: "Three views of a coastal reserve from morning to dusk"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-04.jpg",
    thumb: "works/small/land-and-sea-scape-04.jpg",
    size: "",
    shape: 1.368,
    alt: "Cliffs, palms and a green shelter above a cove"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-05.jpg",
    thumb: "works/small/land-and-sea-scape-05.jpg",
    size: "",
    shape: 1.328,
    alt: "Canyon and river at sunset"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-06.jpg",
    thumb: "works/small/land-and-sea-scape-06.jpg",
    size: "",
    shape: 1.413,
    alt: "Three views of a river gorge"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-07.jpg",
    thumb: "works/small/land-and-sea-scape-07.jpg",
    size: "",
    shape: 0.733,
    alt: "Hot air balloons over hills"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-08.jpg",
    thumb: "works/small/land-and-sea-scape-08.jpg",
    size: "",
    shape: 1.303,
    alt: "Hillsides of poppies and wildflowers"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-09.jpg",
    thumb: "works/small/land-and-sea-scape-09.jpg",
    size: "",
    shape: 0.713,
    alt: "Wildflowers above a rocky cove"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-10.jpg",
    thumb: "works/small/land-and-sea-scape-10.jpg",
    size: "",
    shape: 1.311,
    alt: "Person and dog playing in the surf"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-11.jpg",
    thumb: "works/small/land-and-sea-scape-11.jpg",
    size: "",
    shape: 2.701,
    alt: "Sea wall and beach with a green lookout"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-12.jpg",
    thumb: "works/small/land-and-sea-scape-12.jpg",
    size: "",
    shape: 0.733,
    alt: "Lagoon seen through pine branches"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-13.jpg",
    thumb: "works/small/land-and-sea-scape-13.jpg",
    size: "",
    shape: 1.931,
    alt: "Mountains and a lake under pink clouds"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-14.jpg",
    thumb: "works/small/land-and-sea-scape-14.jpg",
    size: "",
    shape: 0.779,
    alt: "Beach stones on curling paper"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-15.jpg",
    thumb: "works/small/land-and-sea-scape-15.jpg",
    size: "",
    shape: 0.769,
    alt: "City rooftops at sunset"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-16.jpg",
    thumb: "works/small/land-and-sea-scape-16.jpg",
    size: "",
    shape: 0.726,
    alt: "Plaza and bell tower in the late afternoon"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-17.jpg",
    thumb: "works/small/land-and-sea-scape-17.jpg",
    size: "",
    shape: 1.354,
    alt: "Statue of Liberty and the harbor"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-18.jpg",
    thumb: "works/small/land-and-sea-scape-18.jpg",
    size: "",
    shape: 0.779,
    alt: "Face of the Statue of Liberty in bright colors"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-19.jpg",
    thumb: "works/small/land-and-sea-scape-19.jpg",
    size: "",
    shape: 1.407,
    alt: "Canal lined with colorful houses"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-20.jpg",
    thumb: "works/small/land-and-sea-scape-20.jpg",
    size: "",
    shape: 1.362,
    alt: "Red torii gate at low tide"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-21.jpg",
    thumb: "works/small/land-and-sea-scape-21.jpg",
    size: "",
    shape: 2.703,
    alt: "Red and silver train at Del Mar station"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-22.jpg",
    thumb: "works/small/land-and-sea-scape-22.jpg",
    size: "",
    shape: 1.289,
    alt: "Tudor-style rooftops at sunset"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-23.jpg",
    thumb: "works/small/land-and-sea-scape-23.jpg",
    size: "",
    shape: 0.567,
    alt: "Cat in an open doorway"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-24.jpg",
    thumb: "works/small/land-and-sea-scape-24.jpg",
    size: "",
    shape: 0.728,
    alt: "Front porch with a rocking chair and flowers"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-25.jpg",
    thumb: "works/small/land-and-sea-scape-25.jpg",
    size: "",
    shape: 0.739,
    alt: "Spaniel on the steps of a wooden house"
  },
  {
    title: "",
    category: "land-and-sea-scape",
    image: "works/land-and-sea-scape-26.jpg",
    thumb: "works/small/land-and-sea-scape-26.jpg",
    size: "",
    shape: 0.776,
    alt: "The Western Wall in Jerusalem"
  },
  {
    title: "Next Stop Del Mar",
    category: "land-and-sea-scape",
    image: "paintings/next-stop-del-mar.jpg",
    size: '7.5" × 11.5"',
    framed: "Wood frame with rounded corners",
    shape: 1.585,
    status: "available",
    description: "The old Santa Fe railroad crossing under the iconic Del Mar Bridge, heading northbound on its run from San Diego to Los Angeles, with Torrey Pines State Park and, in the distance, Mount Soledad and La Jolla village."
  }
];

/*
  THE SLIDESHOW AT THE TOP OF THE PAGE
  ------------------------------------
  Shows photos from images/commissions/. To add one, put the photo in that folder
  and add a line below. The caption appears under the slide; leave it "" for none.
*/
const SLIDESHOW = [
  { image: "pet-huskies.jpg",   caption: "Pet portrait" },
  { image: "pet-bulldog.jpg",   caption: "Pet portrait" },
  { image: "tipping-point.jpg", caption: "Tipping Point" }
];

/*
  WORKS FOR SALE
  --------------
  Shown on for-sale.html with title and size. Prices are not shown; visitors contact Mark.
  When a painting sells, change status to "sold", or delete its block to take it off the page.
  size is height × width in inches, without the frame. shape is the photo's width divided by its height.
  image is the large photo; thumb is the small one shown in the rows.
*/
const FOR_SALE = [
  {
    title: "Tipping Point",
    category: "wildlife",
    image: "for-sale/tipping-point.jpg",
    thumb: "for-sale/small/tipping-point.jpg",
    size: '22" × 30", deckle edge',
    shape: 1.404,
    status: "available"
  },
  {
    title: "A Very Still Life",
    category: "portraits",
    image: "for-sale/a-very-still-life.jpg",
    thumb: "for-sale/small/a-very-still-life.jpg",
    size: '17.5" × 13.5"',
    shape: 0.795,
    status: "available"
  },
  {
    title: "Art of Racing",
    category: "wildlife",
    image: "for-sale/art-of-racing.jpg",
    thumb: "for-sale/small/art-of-racing.jpg",
    size: '11" × 16", deckle edge',
    shape: 1.46,
    status: "available"
  },
  {
    title: "Beach Boy",
    category: "portraits",
    image: "for-sale/beach-boy.jpg",
    thumb: "for-sale/small/beach-boy.jpg",
    size: '4" × 6"',
    shape: 1.584,
    status: "available"
  },
  {
    title: "Best Price",
    category: "portraits",
    image: "for-sale/best-price.jpg",
    thumb: "for-sale/small/best-price.jpg",
    size: '17" × 12.5"',
    shape: 0.754,
    status: "available"
  },
  {
    title: "Bird Meets Bird",
    category: "wildlife",
    image: "for-sale/bird-meets-bird.jpg",
    thumb: "for-sale/small/bird-meets-bird.jpg",
    size: '9.5" × 7.5"',
    shape: 0.769,
    status: "available"
  },
  {
    title: "Classic Del Mar",
    category: "land-and-sea-scape",
    image: "for-sale/classic-del-mar.jpg",
    thumb: "for-sale/small/classic-del-mar.jpg",
    size: '7.5" × 30", deckle edge',
    shape: 5.608,
    status: "available"
  },
  {
    title: "Copper River Hunter",
    category: "wildlife",
    image: "for-sale/copper-river-hunter.jpg",
    thumb: "for-sale/small/copper-river-hunter.jpg",
    size: '10" × 22.5", deckle edge',
    shape: 2.385,
    status: "available"
  },
  {
    title: "Cow and a Half",
    category: "wildlife",
    image: "for-sale/cow-and-a-half.jpg",
    thumb: "for-sale/small/cow-and-a-half.jpg",
    size: '9" × 9"',
    shape: 1.016,
    status: "available"
  },
  {
    title: "Dripping With Love",
    category: "botanical",
    image: "for-sale/dripping-with-love.jpg",
    thumb: "for-sale/small/dripping-with-love.jpg",
    size: '9.5" × 6.5"',
    shape: 0.757,
    status: "available"
  },
  {
    title: "Flowers Through Picasso",
    category: "portraits",
    image: "for-sale/flowers-through-picasso.jpg",
    thumb: "for-sale/small/flowers-through-picasso.jpg",
    size: '15.5" × 13.5"',
    shape: 0.765,
    status: "available"
  },
  {
    title: "Giant Bird of Paradise",
    category: "botanical",
    image: "for-sale/giant-bird-of-paradise.jpg",
    thumb: "for-sale/small/giant-bird-of-paradise.jpg",
    size: '30" × 22.5", deckle edge',
    shape: 0.713,
    status: "available"
  },
  {
    title: "Guia Lighthouse, Macau",
    category: "lighthouses",
    image: "for-sale/guia-lighthouse-macau.jpg",
    thumb: "for-sale/small/guia-lighthouse-macau.jpg",
    size: '7.5" × 4.5"',
    shape: 0.603,
    status: "available"
  },
  {
    title: "Halong Bay",
    category: "land-and-sea-scape",
    image: "for-sale/halong-bay.jpg",
    thumb: "for-sale/small/halong-bay.jpg",
    size: '5" × 7"',
    shape: 1.314,
    status: "available"
  },
  {
    title: "Herding Mustangs",
    category: "wildlife",
    image: "for-sale/herding-mustangs.jpg",
    thumb: "for-sale/small/herding-mustangs.jpg",
    size: '12.5" × 22.5", deckle edge',
    shape: 2.024,
    status: "available"
  },
  {
    title: "Justify 3X",
    category: "wildlife",
    image: "for-sale/justify-3x.jpg",
    thumb: "for-sale/small/justify-3x.jpg",
    size: '14" × 17.5"',
    shape: 1.501,
    status: "available"
  },
  {
    title: "La Costa #11",
    category: "land-and-sea-scape",
    image: "for-sale/la-costa-11.jpg",
    thumb: "for-sale/small/la-costa-11.jpg",
    size: '10.5" × 14.5"',
    shape: 1.397,
    status: "available"
  },
  {
    title: "Looking at You",
    category: "portraits",
    image: "for-sale/looking-at-you.jpg",
    thumb: "for-sale/small/looking-at-you.jpg",
    size: '24" × 17.5"',
    shape: 0.702,
    status: "available"
  },
  {
    title: "Nyquist's Quest",
    category: "wildlife",
    image: "for-sale/nyquists-quest.jpg",
    thumb: "for-sale/small/nyquists-quest.jpg",
    size: '13.5" × 17.5"',
    shape: 1.286,
    status: "available"
  },
  {
    title: "Oxpecker? What Oxpecker?",
    category: "wildlife",
    image: "for-sale/oxpecker-what-oxpecker.jpg",
    thumb: "for-sale/small/oxpecker-what-oxpecker.jpg",
    size: '14" × 18"',
    shape: 1.355,
    status: "available"
  },
  {
    title: "Picasso's Hands Holding Sun Flowers",
    category: "botanical",
    image: "for-sale/picassos-hands-holding-sun-flowers.jpg",
    thumb: "for-sale/small/picassos-hands-holding-sun-flowers.jpg",
    size: '30" × 22.5", deckle edge',
    shape: 0.791,
    status: "available"
  },
  {
    title: "Red Rock Crossing, Sedona",
    category: "land-and-sea-scape",
    image: "for-sale/red-rock-crossing-sedona.jpg",
    thumb: "for-sale/small/red-rock-crossing-sedona.jpg",
    size: '10.5" × 14.5"',
    shape: 1.377,
    status: "available"
  },
  {
    title: "Rich Strike at 80 to 1",
    category: "wildlife",
    image: "for-sale/rich-strike-at-80-to-1.jpg",
    thumb: "for-sale/small/rich-strike-at-80-to-1.jpg",
    size: '18" × 14"',
    shape: 0.775,
    status: "available"
  },
  {
    title: "San Miguel D'Allende",
    category: "land-and-sea-scape",
    image: "for-sale/san-miguel-dallende.jpg",
    thumb: "for-sale/small/san-miguel-dallende.jpg",
    size: '5" × 7"',
    shape: 1.475,
    status: "available"
  },
  {
    title: "Torrey Pines Staring Contest",
    category: "wildlife",
    image: "for-sale/torrey-pines-staring-contest.jpg",
    thumb: "for-sale/small/torrey-pines-staring-contest.jpg",
    size: '14" × 20"',
    shape: 1.429,
    status: "available"
  },
  {
    title: "Vigilance",
    category: "wildlife",
    image: "for-sale/vigilance.jpg",
    thumb: "for-sale/small/vigilance.jpg",
    size: '9" × 9"',
    shape: 1.036,
    status: "available"
  },
  {
    title: "White Knight",
    category: "wildlife",
    image: "for-sale/white-knight.jpg",
    thumb: "for-sale/small/white-knight.jpg",
    size: '18" × 14.5"',
    shape: 0.844,
    status: "available"
  },
  {
    title: "Will Fur Fly?",
    category: "petraits",
    image: "for-sale/will-fur-fly.jpg",
    thumb: "for-sale/small/will-fur-fly.jpg",
    size: '14.5" × 11"',
    shape: 0.732,
    status: "available"
  },
  {
    title: "Yellow For You",
    category: "botanical",
    image: "for-sale/yellow-for-you.jpg",
    thumb: "for-sale/small/yellow-for-you.jpg",
    size: '11" × 8"',
    shape: 0.787,
    status: "available"
  },
  {
    title: "Yo Lookin' At Me?",
    category: "wildlife",
    image: "for-sale/yo-lookin-at-me.jpg",
    thumb: "for-sale/small/yo-lookin-at-me.jpg",
    size: '9.5" × 7.5"',
    shape: 0.815,
    status: "available"
  },
  {
    title: "You Look Familiar",
    category: "wildlife",
    image: "for-sale/you-look-familiar.jpg",
    thumb: "for-sale/small/you-look-familiar.jpg",
    size: '9" × 6"',
    shape: 0.723,
    status: "available"
  },
  {
    title: "Assateague, VA",
    category: "lighthouses",
    image: "for-sale/assateague-va.jpg",
    thumb: "for-sale/small/assateague-va.jpg",
    size: '22" × 30"',
    shape: 1.349,
    status: "available"
  },
  {
    title: "Barnegat, NJ",
    category: "lighthouses",
    image: "for-sale/barnegat-nj.jpg",
    thumb: "for-sale/small/barnegat-nj.jpg",
    size: '22" × 30"',
    shape: 1.361,
    status: "available"
  },
  {
    title: "Cape Florida, FL",
    category: "lighthouses",
    image: "for-sale/cape-florida-fl.jpg",
    thumb: "for-sale/small/cape-florida-fl.jpg",
    size: '22" × 30"',
    shape: 1.341,
    status: "available"
  },
  {
    title: "East Brother, CA",
    category: "lighthouses",
    image: "for-sale/east-brother-ca.jpg",
    thumb: "for-sale/small/east-brother-ca.jpg",
    size: '22" × 30"',
    shape: 1.355,
    status: "available"
  },
  {
    title: "Fire Island, NY",
    category: "lighthouses",
    image: "for-sale/fire-island-ny.jpg",
    thumb: "for-sale/small/fire-island-ny.jpg",
    size: '22" × 30"',
    shape: 1.345,
    status: "available"
  },
  {
    title: "Jeffery Hook, NY",
    category: "lighthouses",
    image: "for-sale/jeffery-hook-ny.jpg",
    thumb: "for-sale/small/jeffery-hook-ny.jpg",
    size: '22" × 30"',
    shape: 1.354,
    status: "available"
  },
  {
    title: "Key West, FL",
    category: "lighthouses",
    image: "for-sale/key-west-fl.jpg",
    thumb: "for-sale/small/key-west-fl.jpg",
    size: '22" × 30"',
    shape: 1.331,
    status: "available"
  },
  {
    title: "Morris Island, SC",
    category: "lighthouses",
    image: "for-sale/morris-island-sc.jpg",
    thumb: "for-sale/small/morris-island-sc.jpg",
    size: '22" × 30"',
    shape: 1.347,
    status: "available"
  },
  {
    title: "Point Pinos, CA",
    category: "lighthouses",
    image: "for-sale/point-pinos-ca.jpg",
    thumb: "for-sale/small/point-pinos-ca.jpg",
    size: '22" × 30"',
    shape: 1.313,
    status: "available"
  },
  {
    title: "Sanibel Island, FL",
    category: "lighthouses",
    image: "for-sale/sanibel-island-fl.jpg",
    thumb: "for-sale/small/sanibel-island-fl.jpg",
    size: '22" × 30"',
    shape: 1.334,
    status: "available"
  },
  {
    title: "Whitefish Point, MI",
    category: "lighthouses",
    image: "for-sale/whitefish-point-mi.jpg",
    thumb: "for-sale/small/whitefish-point-mi.jpg",
    size: '22" × 30"',
    shape: 1.346,
    status: "available"
  },
  {
    title: "Yaquina Bay, OR",
    category: "lighthouses",
    image: "for-sale/yaquina-bay-or.jpg",
    thumb: "for-sale/small/yaquina-bay-or.jpg",
    size: '22" × 30"',
    shape: 1.349,
    status: "available"
  }
];

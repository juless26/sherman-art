/*
  THE PAINTINGS LIST (shown in Works)
  ------------------
  To add a painting: copy one block from { to }, paste it, and change the details.
  Put the photo in images/paintings/ (or images/commissions/) and write the folder and file name in "image",
  for example "paintings/sunset.jpg". Leave size as "" to leave it off. Prices are not shown on the site; visitors contact Mark.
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
    title: "Tipping Point",
    category: "wildlife",
    image: "commissions/tipping-point.jpg",
    size: '22" × 30"',
    framed: '34" × 43" framed',
    status: "available",
    description: "The realistic painting depicts the caring behavior of a mother wolf with her two pups, all situated on the edge of a rocky precipice. This painting won second place for watercolor at the Del Mar Fair."
  },
  {
    title: "White Night",
    category: "wildlife",
    image: "paintings/white-night.jpg",
    size: '14" × 18"',
    framed: '26" × 29" framed',
    status: "available",
    description: "White tiger head against a black background."
  },
  {
    title: "When Birds Meet",
    category: "wildlife",
    image: "paintings/when-birds-meet.jpg",
    size: '11" × 14"',
    framed: '20" × 24" framed',
    status: "available",
    description: "Hummingbird meeting up with Bird of Paradise."
  },
  {
    title: "Next Stop Del Mar",
    category: "land-and-sea-scape",
    image: "paintings/next-stop-del-mar.jpg",
    size: '7.5" × 11.5"',
    framed: "Wood frame with rounded corners",
    status: "available",
    description: "The old Santa Fe railroad crossing under the iconic Del Mar Bridge, heading northbound on its run from San Diego to Los Angeles, with Torrey Pines State Park and, in the distance, Mount Soledad and La Jolla village."
  },
  {
    title: "Oxpecker? What Oxpecker?",
    category: "wildlife",
    image: "paintings/oxpecker.jpg",
    size: '15" × 18"',
    framed: '25" × 30" framed',
    status: "available",
    description: "A kudu who has no idea there is an oxpecker bird on its horn."
  },
  {
    title: "Have We Met?",
    category: "wildlife",
    image: "paintings/have-we-met.jpg",
    size: '7" × 10"',
    framed: '14" × 17" framed',
    status: "available",
    description: "A lilac-breasted roller mistaking a cluster of leaves for another of its kind."
  },
  {
    title: "Justify 3X",
    category: "wildlife",
    image: "paintings/justify-3x.jpg",
    size: '14" × 18"',
    framed: '21" × 25" framed',
    status: "available",
    description: "Triple Crown winner Justify."
  },
  {
    title: "Nyquist's Quest",
    category: "wildlife",
    image: "paintings/nyquists-quest.jpg",
    size: '14" × 18"',
    framed: '21" × 25" framed',
    status: "available",
    description: "Nyquist was undefeated when he went on to win the Kentucky Derby in 2016. The painting depicts Nyquist later losing to Exaggerator in the Preakness."
  },
  {
    title: "A Very Still Life",
    category: "portraits",
    image: "paintings/a-very-still-life.jpg",
    size: '14" × 18"',
    framed: '24" × 28" framed',
    status: "available",
    description: "A stone-carved human female face."
  },
  {
    title: "Old Point Loma Lighthouse",
    category: "lighthouses",
    image: "paintings/old-point-loma.jpg",
    size: '6" × 20"',
    framed: '11" × 25" framed',
    status: "available",
    description: "The Old Point Loma Lighthouse at Cabrillo National Monument in San Diego."
  },
  {
    title: "Hands Holding Flowers Through Picasso",
    category: "portraits",
    image: "paintings/picasso-hands.jpg",
    size: '23" × 27"',
    framed: "",
    status: "available",
    description: "A portrait of Picasso in which a take-off of his famous 'Hands Holding Flowers' painting shows through the stripes of his shirt."
  },
  {
    title: "Pet portrait",
    category: "petraits",
    image: "commissions/pet-huskies.jpg",
    size: '24" × 36"',
    framed: "",
    status: "commission",
    description: "A commissioned watercolor portrait of two huskies."
  },
  {
    title: "Pet portrait",
    category: "petraits",
    image: "commissions/pet-bulldog.jpg",
    size: '16" × 24"',
    framed: "",
    status: "commission",
    description: "A commissioned watercolor portrait of a bulldog."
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
  Shown on for-sale.html. Type each price between the quotes, for example price: "$600".
  A painting with an empty price shows only its title and size.
  When a painting sells, change status to "sold", or delete its block to take it off the page.
  size is height × width in inches, without the frame. shape is the photo's width divided by its height.
  image is the large photo; thumb is the small one shown in the rows.
*/
const FOR_SALE = [
  {
    title: "Assateague, VA",
    category: "lighthouses",
    image: "for-sale/assateague-va.jpg",
    thumb: "for-sale/small/assateague-va.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Barnegat, NJ",
    category: "lighthouses",
    image: "for-sale/barnegat-nj.jpg",
    thumb: "for-sale/small/barnegat-nj.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Cape Florida, FL",
    category: "lighthouses",
    image: "for-sale/cape-florida-fl.jpg",
    thumb: "for-sale/small/cape-florida-fl.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "East Brother, CA",
    category: "lighthouses",
    image: "for-sale/east-brother-ca.jpg",
    thumb: "for-sale/small/east-brother-ca.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Fire Island, NY",
    category: "lighthouses",
    image: "for-sale/fire-island-ny.jpg",
    thumb: "for-sale/small/fire-island-ny.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Jeffery Hook, NY",
    category: "lighthouses",
    image: "for-sale/jeffery-hook-ny.jpg",
    thumb: "for-sale/small/jeffery-hook-ny.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Key West, FL",
    category: "lighthouses",
    image: "for-sale/key-west-fl.jpg",
    thumb: "for-sale/small/key-west-fl.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Morris Island, SC",
    category: "lighthouses",
    image: "for-sale/morris-island-sc.jpg",
    thumb: "for-sale/small/morris-island-sc.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Point Pinos, CA",
    category: "lighthouses",
    image: "for-sale/point-pinos-ca.jpg",
    thumb: "for-sale/small/point-pinos-ca.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Sanibel Island, FL",
    category: "lighthouses",
    image: "for-sale/sanibel-island-fl.jpg",
    thumb: "for-sale/small/sanibel-island-fl.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Whitefish Point, MI",
    category: "lighthouses",
    image: "for-sale/whitefish-point-mi.jpg",
    thumb: "for-sale/small/whitefish-point-mi.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Yaquina Bay, OR",
    category: "lighthouses",
    image: "for-sale/yaquina-bay-or.jpg",
    thumb: "for-sale/small/yaquina-bay-or.jpg",
    size: '20.5" × 30"',
    price: "",
    shape: 1.463,
    status: "available"
  },
  {
    title: "Tipping Point",
    category: "wildlife",
    image: "for-sale/tipping-point.jpg",
    thumb: "for-sale/small/tipping-point.jpg",
    size: '22.5" × 30", deckle edge',
    price: "",
    shape: 1.333,
    status: "available"
  },
  {
    title: "A Very Still Life",
    category: "portraits",
    image: "for-sale/a-very-still-life.jpg",
    thumb: "for-sale/small/a-very-still-life.jpg",
    size: '17.5" × 13.5"',
    price: "",
    shape: 0.771,
    status: "available"
  },
  {
    title: "Art of Racing",
    category: "wildlife",
    image: "for-sale/art-of-racing.jpg",
    thumb: "for-sale/small/art-of-racing.jpg",
    size: '11" × 16", deckle edge',
    price: "",
    shape: 1.455,
    status: "available"
  },
  {
    title: "Beach Boy",
    category: "portraits",
    image: "for-sale/beach-boy.jpg",
    thumb: "for-sale/small/beach-boy.jpg",
    size: '4" × 6"',
    price: "",
    shape: 1.500,
    status: "available"
  },
  {
    title: "Best Price",
    category: "wildlife",
    image: "for-sale/best-price.jpg",
    thumb: "for-sale/small/best-price.jpg",
    size: '17" × 12.5"',
    price: "",
    shape: 0.735,
    status: "available"
  },
  {
    title: "Bird Meets Bird",
    category: "wildlife",
    image: "for-sale/bird-meets-bird.jpg",
    thumb: "for-sale/small/bird-meets-bird.jpg",
    size: '9.5" × 7.5"',
    price: "",
    shape: 0.789,
    status: "available"
  },
  {
    title: "Classic Del Mar",
    category: "land-and-sea-scape",
    image: "for-sale/classic-del-mar.jpg",
    thumb: "for-sale/small/classic-del-mar.jpg",
    size: '7.5" × 30", deckle edge',
    price: "",
    shape: 4.000,
    status: "available"
  },
  {
    title: "Copper River Hunter",
    category: "wildlife",
    image: "for-sale/copper-river-hunter.jpg",
    thumb: "for-sale/small/copper-river-hunter.jpg",
    size: '10" × 22.5", deckle edge',
    price: "",
    shape: 2.250,
    status: "available"
  },
  {
    title: "Cow and a Half",
    category: "wildlife",
    image: "for-sale/cow-and-a-half.jpg",
    thumb: "for-sale/small/cow-and-a-half.jpg",
    size: '9" × 9"',
    price: "",
    shape: 1.000,
    status: "available"
  },
  {
    title: "Dripping With Love",
    category: "botanical",
    image: "for-sale/dripping-with-love.jpg",
    thumb: "for-sale/small/dripping-with-love.jpg",
    size: '9.5" × 6.5"',
    price: "",
    shape: 0.684,
    status: "available"
  },
  {
    title: "Flowers Through Picasso",
    category: "portraits",
    image: "for-sale/flowers-through-picasso.jpg",
    thumb: "for-sale/small/flowers-through-picasso.jpg",
    size: '15.5" × 13.5"',
    price: "",
    shape: 0.871,
    status: "available"
  },
  {
    title: "Giant Bird of Paradise",
    category: "botanical",
    image: "for-sale/giant-bird-of-paradise.jpg",
    thumb: "for-sale/small/giant-bird-of-paradise.jpg",
    size: '30" × 22.5", deckle edge',
    price: "",
    shape: 0.750,
    status: "available"
  },
  {
    title: "Guia Lighthouse, Macau",
    category: "lighthouses",
    image: "for-sale/guia-lighthouse-macau.jpg",
    thumb: "for-sale/small/guia-lighthouse-macau.jpg",
    size: '7.5" × 4.5"',
    price: "",
    shape: 0.600,
    status: "available"
  },
  {
    title: "Halong Bay",
    category: "land-and-sea-scape",
    image: "for-sale/halong-bay.jpg",
    thumb: "for-sale/small/halong-bay.jpg",
    size: '5" × 7"',
    price: "",
    shape: 1.400,
    status: "available"
  },
  {
    title: "Herding Mustangs",
    category: "wildlife",
    image: "for-sale/herding-mustangs.jpg",
    thumb: "for-sale/small/herding-mustangs.jpg",
    size: '12.5" × 22.5", deckle edge',
    price: "",
    shape: 1.800,
    status: "available"
  },
  {
    title: "Justify 3X",
    category: "wildlife",
    image: "for-sale/justify-3x.jpg",
    thumb: "for-sale/small/justify-3x.jpg",
    size: '14" × 17.5"',
    price: "",
    shape: 1.250,
    status: "available"
  },
  {
    title: "La Costa #11",
    category: "land-and-sea-scape",
    image: "for-sale/la-costa-11.jpg",
    thumb: "for-sale/small/la-costa-11.jpg",
    size: '10.5" × 14.5"',
    price: "",
    shape: 1.381,
    status: "available"
  },
  {
    title: "Looking at You",
    category: "wildlife",
    image: "for-sale/looking-at-you.jpg",
    thumb: "for-sale/small/looking-at-you.jpg",
    size: '24" × 17.5"',
    price: "",
    shape: 0.729,
    status: "available"
  },
  {
    title: "Nyquist's Quest",
    category: "wildlife",
    image: "for-sale/nyquists-quest.jpg",
    thumb: "for-sale/small/nyquists-quest.jpg",
    size: '13.5" × 17.5"',
    price: "",
    shape: 1.296,
    status: "available"
  },
  {
    title: "Oxpecker? What Oxpecker?",
    category: "wildlife",
    image: "for-sale/oxpecker-what-oxpecker.jpg",
    thumb: "for-sale/small/oxpecker-what-oxpecker.jpg",
    size: '14" × 18"',
    price: "",
    shape: 1.286,
    status: "available"
  },
  {
    title: "Picasso's Hands Holding Sun Flowers",
    category: "botanical",
    image: "for-sale/picassos-hands-holding-sun-flowers.jpg",
    thumb: "for-sale/small/picassos-hands-holding-sun-flowers.jpg",
    size: '22.5" × 30", deckle edge',
    price: "",
    shape: 1.333,
    status: "available"
  },
  {
    title: "Red Rock Crossing, Sedona",
    category: "land-and-sea-scape",
    image: "for-sale/red-rock-crossing-sedona.jpg",
    thumb: "for-sale/small/red-rock-crossing-sedona.jpg",
    size: '10.5" × 14.5"',
    price: "",
    shape: 1.381,
    status: "available"
  },
  {
    title: "Rich Strike at 80 to 1",
    category: "wildlife",
    image: "for-sale/rich-strike-at-80-to-1.jpg",
    thumb: "for-sale/small/rich-strike-at-80-to-1.jpg",
    size: '18" × 14"',
    price: "",
    shape: 0.778,
    status: "available"
  },
  {
    title: "San Miguel D'Allende",
    category: "land-and-sea-scape",
    image: "for-sale/san-miguel-dallende.jpg",
    thumb: "for-sale/small/san-miguel-dallende.jpg",
    size: '5" × 7"',
    price: "",
    shape: 1.400,
    status: "available"
  },
  {
    title: "Torrey Pines Staring Contest",
    category: "land-and-sea-scape",
    image: "for-sale/torrey-pines-staring-contest.jpg",
    thumb: "for-sale/small/torrey-pines-staring-contest.jpg",
    size: '14" × 20"',
    price: "",
    shape: 1.429,
    status: "available"
  },
  {
    title: "Vigilance",
    category: "wildlife",
    image: "for-sale/vigilance.jpg",
    thumb: "for-sale/small/vigilance.jpg",
    size: '9" × 9"',
    price: "",
    shape: 1.000,
    status: "available"
  },
  {
    title: "White Knight",
    category: "wildlife",
    image: "for-sale/white-knight.jpg",
    thumb: "for-sale/small/white-knight.jpg",
    size: '18" × 14.5"',
    price: "",
    shape: 0.806,
    status: "available"
  },
  {
    title: "Will Fur Fly?",
    category: "wildlife",
    image: "for-sale/will-fur-fly.jpg",
    thumb: "for-sale/small/will-fur-fly.jpg",
    size: '11" × 14.5"',
    price: "",
    shape: 1.318,
    status: "available"
  },
  {
    title: "Yellow For You",
    category: "botanical",
    image: "for-sale/yellow-for-you.jpg",
    thumb: "for-sale/small/yellow-for-you.jpg",
    size: '11" × 8"',
    price: "",
    shape: 0.727,
    status: "available"
  },
  {
    title: "Yo Lookin' At Me?",
    category: "wildlife",
    image: "for-sale/yo-lookin-at-me.jpg",
    thumb: "for-sale/small/yo-lookin-at-me.jpg",
    size: '9.5" × 7.5"',
    price: "",
    shape: 0.789,
    status: "available"
  },
  {
    title: "You Look Familiar",
    category: "wildlife",
    image: "for-sale/you-look-familiar.jpg",
    thumb: "for-sale/small/you-look-familiar.jpg",
    size: '9" × 6"',
    price: "",
    shape: 0.667,
    status: "available"
  }
];

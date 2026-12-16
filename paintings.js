/*
  THE PAINTINGS LIST (shown in Works)
  ------------------
  To add a painting: copy one block from { to }, paste it, and change the details.
  Put the photo in images/paintings/ (or images/commissions/) and write the folder and file name in "image",
  for example "paintings/sunset.jpg". Leave size as "" to leave it off. Prices are not shown on the site; visitors contact Mark.
  To mark a painting sold: change status to "sold". To hide it: delete its block.
  Sizes are image size (width × height, in inches), then the framed outside size.
*/
const PAINTINGS = [
  {
    title: "Tipping Point",
    image: "commissions/tipping-point.jpg",
    size: '22" × 30"',
    framed: '34" × 43" framed',
    status: "available",
    description: "The realistic painting depicts the caring behavior of a mother wolf with her two pups, all situated on the edge of a rocky precipice. This painting won second place for watercolor at the Del Mar Fair."
  },
  {
    title: "White Night",
    image: "paintings/white-night.jpg",
    size: '14" × 18"',
    framed: '26" × 29" framed',
    status: "available",
    description: "White tiger head against a black background."
  },
  {
    title: "When Birds Meet",
    image: "paintings/when-birds-meet.jpg",
    size: '11" × 14"',
    framed: '20" × 24" framed',
    status: "available",
    description: "Hummingbird meeting up with Bird of Paradise."
  },
  {
    title: "Next Stop Del Mar",
    image: "paintings/next-stop-del-mar.jpg",
    size: '7.5" × 11.5"',
    framed: "Wood frame with rounded corners",
    status: "available",
    description: "The old Santa Fe railroad crossing under the iconic Del Mar Bridge, heading northbound on its run from San Diego to Los Angeles, with Torrey Pines State Park and, in the distance, Mount Soledad and La Jolla village."
  },
  {
    title: "Oxpecker? What Oxpecker?",
    image: "paintings/oxpecker.jpg",
    size: '15" × 18"',
    framed: '25" × 30" framed',
    status: "available",
    description: "A kudu who has no idea there is an oxpecker bird on its horn."
  },
  {
    title: "Have We Met?",
    image: "paintings/have-we-met.jpg",
    size: '7" × 10"',
    framed: '14" × 17" framed',
    status: "available",
    description: "A lilac-breasted roller mistaking a cluster of leaves for another of its kind."
  },
  {
    title: "Justify 3X",
    image: "paintings/justify-3x.jpg",
    size: '14" × 18"',
    framed: '21" × 25" framed',
    status: "available",
    description: "Triple Crown winner Justify."
  },
  {
    title: "Nyquist's Quest",
    image: "paintings/nyquists-quest.jpg",
    size: '14" × 18"',
    framed: '21" × 25" framed',
    status: "available",
    description: "Nyquist was undefeated when he went on to win the Kentucky Derby in 2016. The painting depicts Nyquist later losing to Exaggerator in the Preakness."
  },
  {
    title: "A Very Still Life",
    image: "paintings/a-very-still-life.jpg",
    size: '14" × 18"',
    framed: '24" × 28" framed',
    status: "available",
    description: "A stone-carved human female face."
  },
  {
    title: "Old Point Loma Lighthouse",
    image: "paintings/old-point-loma.jpg",
    size: '6" × 20"',
    framed: '11" × 25" framed',
    status: "available",
    description: "The Old Point Loma Lighthouse at Cabrillo National Monument in San Diego."
  },
  {
    title: "Hands Holding Flowers Through Picasso",
    image: "paintings/picasso-hands.jpg",
    size: '23" × 27"',
    framed: "",
    status: "available",
    description: "A portrait of Picasso in which a take-off of his famous 'Hands Holding Flowers' painting shows through the stripes of his shirt."
  },
  {
    title: "Pet portrait",
    image: "commissions/pet-huskies.jpg",
    size: '24" × 36"',
    framed: "",
    status: "commission",
    description: "A commissioned watercolor portrait of two huskies."
  },
  {
    title: "Pet portrait",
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

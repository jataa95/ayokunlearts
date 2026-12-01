/**
 * All site copy and artwork data lives here.
 *
 * Facts come from the artist's Instagram (@ayokunle.d_art) and the files in the
 * "ayokunlearts" Drive folder. Anything marked CONFIRM was inferred and should be
 * checked with the artist before launch.
 */

export const site = {
  name: "Ayokunle Doherty",
  signature: "A.R. Doherty",
  role: "Fine Artist",
  mediums: ["Charcoal", "Pastels", "Oil", "Acrylic"],
  // CONFIRM: final domain. Set NEXT_PUBLIC_SITE_URL in the hosting dashboard.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ayokunlearts.vercel.app",
  instagram: "https://www.instagram.com/ayokunle.d_art/",
  instagramHandle: "@ayokunle.d_art",
  threads: "https://www.threads.com/@ayokunle.d_art",
  dm: "https://ig.me/m/ayokunle.d_art",
  // CONFIRM: add an email or WhatsApp number to let the enquiry form send there instead of Instagram.
  email: "",
  whatsapp: "", // international format, digits only, e.g. "2348000000000"
  credit: { name: "oj.dzn", href: "https://ojdzn.vercel.app" },
};

export type Category = "Landscapes" | "Still life" | "Portraits";

export type Work = {
  slug: string;
  title: string;
  medium: string;
  size?: string;
  category: Category;
  src: string;
  w: number;
  h: number;
  alt: string;
  note?: string;
  /** short handwritten annotation shown on the gallery wall */
  hand?: string;
  commissioned?: boolean;
};

export const works: Work[] = [
  {
    slug: "fishermens-hour",
    // CONFIRM: title inferred from the follow-up piece "The Fishermen's Hour II".
    title: "The Fishermen's Hour",
    medium: "Painting on canvas",
    category: "Landscapes",
    src: "/works/fishermens-hour.webp",
    w: 1440,
    h: 1066,
    alt: "Three fishermen in dugout canoes at dusk, one casting a net, one poling, one hauling a catch, under a violet and orange sky.",
    note: "Built up over eight sessions, from pencil grid to finished dusk.",
    hand: "eight sessions, grid to dusk",
  },
  {
    slug: "red-boat",
    // CONFIRM: title.
    title: "Untitled (Red Boat)",
    medium: "Painting on canvas",
    category: "Landscapes",
    src: "/works/red-boat.webp",
    w: 1398,
    h: 1073,
    alt: "A red wooden boat moored under a leaning tree on a still green lake, the forest mirrored in the water.",
  },
  {
    slug: "beyond-the-bend",
    title: "Beyond the Bend",
    medium: "Oil on canvas",
    size: "80 × 100 cm",
    category: "Landscapes",
    src: "/works/beyond-the-bend.webp",
    w: 632,
    h: 917,
    alt: "A man poles a canoe carrying two passengers down a misty river walled with palms and rainforest.",
  },
  {
    slug: "golden-reflections",
    title: "Golden Reflections",
    medium: "Oil on canvas",
    size: "90 × 90 cm",
    category: "Landscapes",
    src: "/works/golden-reflections.webp",
    w: 632,
    h: 720,
    alt: "A narrow forest creek glowing gold with morning haze between grassy banks and hanging vines.",
    note: "Nine days on the easel.",
    hand: "nine days on the easel",
  },
  {
    slug: "sunset-crossing",
    title: "Sunset Crossing",
    medium: "Oil on canvas",
    category: "Landscapes",
    src: "/works/sunset-crossing.webp",
    w: 610,
    h: 664,
    alt: "A lone paddler silhouetted in a canoe on a molten orange lake as the sun sets behind a dark treeline.",
  },
  {
    slug: "fishermens-hour-ii",
    title: "The Fishermen's Hour II",
    medium: "Oil on canvas",
    size: "90 × 90 cm",
    category: "Landscapes",
    src: "/works/fishermens-hour-ii.webp",
    w: 720,
    h: 720,
    alt: "Fishermen cast nets from canoes across a pink, sunlit lagoon fringed with coconut palms.",
  },
  {
    slug: "still-life-villa-di-luna",
    title: "Still Life with Fruit and Wine",
    medium: "Oil on canvas",
    size: "61 × 91 cm",
    category: "Still life",
    hand: "a commission, 61 × 91",
    src: "/works/villa-di-luna.webp",
    w: 720,
    h: 960,
    alt: "Oranges and apples in an engraved bronze bowl beside a dark bottle of Villa di Luna wine and a bunch of red grapes.",
    commissioned: true,
  },
  {
    slug: "oranges",
    // CONFIRM: title.
    title: "Oranges",
    medium: "Pastels and acrylic",
    category: "Still life",
    hand: "pastel over acrylic",
    src: "/works/oranges.webp",
    w: 1440,
    h: 1920,
    alt: "Two glowing oranges with glossy green leaves stacked against a cobalt blue ground.",
  },
  {
    slug: "red-onion",
    // CONFIRM: title.
    title: "Red Onion",
    medium: "Soft pastels and acrylic",
    category: "Still life",
    src: "/works/red-onion.webp",
    w: 640,
    h: 959,
    alt: "A single red onion with a green sprouting stem on a soft lilac background.",
  },
  {
    slug: "red-rose",
    // CONFIRM: title and medium.
    title: "Red Rose",
    medium: "Painting on canvas",
    category: "Still life",
    src: "/works/red-rose.webp",
    w: 720,
    h: 1058,
    alt: "A single long-stemmed red rose with bright green leaves on a textured black ground.",
  },
  {
    slug: "commissioned-portrait",
    title: "Commissioned Portrait",
    medium: "Oil on canvas",
    category: "Portraits",
    src: "/works/portrait-in-white.webp",
    w: 640,
    h: 960,
    alt: "Oil portrait of a woman with short natural hair in a white shirt, arms folded, against a warm grey ground.",
    commissioned: true,
  },
  {
    slug: "commissioned-charcoal",
    title: "Commissioned Charcoal Portrait",
    medium: "Charcoal",
    category: "Portraits",
    src: "/works/charcoal-portrait.webp",
    w: 632,
    h: 720,
    alt: "Charcoal portrait of a bearded man in a suit and polka-dot tie.",
    note: "Two days from first line to final highlight.",
    hand: "drawn in two days",
    commissioned: true,
  },
];

export const heroSlides = [
  { slug: "red-boat" },
  { slug: "fishermens-hour" },
  { slug: "golden-reflections" },
  { slug: "fishermens-hour-ii" },
];

export const rooms: { category: Category; numeral: string; title: string; text: string }[] = [
  { category: "Landscapes", numeral: "I", title: "The River", text: "Creeks walled in by forest, canoes poled through haze, and the hour the water turns gold." },
  { category: "Still life", numeral: "II", title: "The Table", text: "Fruit, flowers and a bottle of wine, painted large and close in oil, pastel and acrylic." },
  { category: "Portraits", numeral: "III", title: "Faces", text: "Likenesses in charcoal and oil. Both of these were commissions." },
];

export const processSteps = {
  work: "The Fishermen's Hour",
  steps: [
    { src: "/process/step-1.webp", label: "Grid & drawing", text: "The whole scene is drawn onto a pencil grid first, figures, canoes and nets, before any colour goes down." },
    { src: "/process/step-2.webp", label: "Sky & far bank", text: "The sky is blocked in flat, then the treeline and the green bank on the right." },
    { src: "/process/step-3.webp", label: "Water", text: "The river takes the sky's colour. Reflections are laid in as shapes, not afterthoughts." },
    { src: "/process/step-4.webp", label: "Figures", text: "Canoes and figures are painted in as dark masses against the light water." },
    { src: "/process/step-5.webp", label: "First light", text: "Warmer oranges arrive along the horizon and the first ripples break the surface." },
    { src: "/process/step-6.webp", label: "Ripples", text: "The water is cut into ripples, stroke by stroke, so it moves." },
    { src: "/process/step-7.webp", label: "Detail", text: "Nets, palms and the catch. The signature goes in." },
    { src: "/process/step-8.webp", label: "Finished", text: "Final glazes deepen the dusk. The canvas is done." },
  ],
};

export const commissionTypes = [
  { title: "Charcoal portraits", text: "Drawn from your photograph in charcoal and pencil. A head-and-shoulders portrait can be ready in about two days.", img: "/works/charcoal-portrait.webp" },
  { title: "Oil portraits", text: "A painted likeness of someone you love, in oil on canvas, built to hang for a lifetime.", img: "/works/portrait-in-white.webp" },
  { title: "Still life", text: "Fruit, flowers or objects that matter to you, painted in oil or in pastel and acrylic.", img: "/works/villa-di-luna.webp" },
  { title: "Landscapes", text: "Rivers, creeks and coastlines in the studio's own style, sized for your wall.", img: "/works/beyond-the-bend.webp" },
];

export const steps = [
  { n: "01", title: "Send an enquiry", text: "Tell the studio what you would like painted, the size you have in mind and when you need it." },
  { n: "02", title: "Agree the brief", text: "Share reference photos. Medium, size, price and timeline are agreed before work begins." },
  { n: "03", title: "On the easel", text: "The piece is drawn, then painted. You get progress photos along the way." },
  { n: "04", title: "Delivered", text: "The finished work is signed, photographed and packed for collection or delivery." },
];

export const faqs = [
  { q: "Are the paintings for sale?", a: "Some works are available and some are already in collections. Send an enquiry with the title you like and you will hear back about its status, size and price." },
  { q: "Do you take commissions?", a: "Yes, commissions are open. Portraits in charcoal or oil, still life, and landscapes." },
  { q: "What mediums do you work in?", a: "Charcoal, pastels, oil and acrylic. Some pieces combine soft pastels with acrylic." },
  { q: "How long does a commission take?", a: "It depends on size and medium. A charcoal portrait can take around two days; a large oil landscape can take a week or more." },
  { q: "Can you work from a photo?", a: "Yes. Most portrait commissions are painted from clear photographs you supply." },
];

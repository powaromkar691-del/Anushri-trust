/**
 * Facts supplied by the Trust. Nothing here may be added without confirmation
 * from the Trust: no invented names, numbers, events, addresses or approvals.
 */
export const trust = {
  name: "ANUSHRI CHARITABLE TRUST, SHAHUWADI",
  displayName: "Anushri Charitable Trust",
  year: "2025",
  motto: "SERVICE TO HUMANITY IS SERVICE TO GOD",
  mottoMeaning: "Service to humanity is service to God.",
  sanskritMotto: "मानवसेवा माधवसेवा",
  address: "Ganesh Nagar, Shahuwadi, District Kolhapur, Maharashtra, India",
  phone: "+91 9405262503",
  phoneHref: "tel:+919405262503",
  smsNumber: "+919405262503",
  president: "Mr. Shamarao Shripati Dinde",
  secretary: "Mr. Rohit Shamarao Dinde"
} as const;

export const academy = {
  name: "ANUSHRI EDUCATIONAL ACADEMY, MALKAPUR",
  displayName: "Anushri Educational Academy",
  place: "Malkapur",
  boards: ["SSC", "CBSE"],
  mediums: ["Marathi", "English", "Semi-English"],
  courses: [
    { title: "बालसंस्कार व ब्रेन डेव्हलपमेंट स्कूल", text: "Bal Sanskar & Brain Development School, Shahuwadi", lang: "mr" },
    { title: "1st to 10th", text: "Marathi, Semi-English, English and CBSE" },
    { title: "NMMS and Scholarship", text: "Guidance for NMMS and scholarship examinations" },
    { title: "11th and 12th Science", text: "Science stream" },
    { title: "NEET, JEE and MHT-CET", text: "Foundation courses" }
  ],
  links: {
    information: "https://winapp.in/anushrieducationalacademy",
    instagram: "https://www.instagram.com/anushriacadamy",
    youtube: "https://www.youtube.com/@anushri_educational_academy"
  },
  exams: [
    { short: "JEE", full: "Joint Entrance Examination" },
    { short: "NEET", full: "National Eligibility cum Entrance Test" },
    { short: "CET", full: "Common Entrance Test" },
    { short: "NDA", full: "National Defence Academy entrance" },
    { short: "NMMS", full: "National Means-cum-Merit Scholarship" },
    { short: "Scholarships", full: "Guidance for scholarship examinations" }
  ],
  features: ["Experienced teaching staff", "Smart classrooms", "Regular tests", "Study materials", "Personal attention"],
  results: [
    { label: "Distinction", students: 22 },
    { label: "First Class", students: 41 },
    { label: "Second Class", students: 25 }
  ]
} as const;

/** Update the year here each season; it appears on the homepage, Academy and Bal Sanskar pages. */
export const admissions = {
  year: "2026–27",
  welcome: "Welcome to Anushri School & Academy, Malkapur.",
  promise: "Quality education, personal attention and a bright future."
} as const;

export const school = {
  name: "ANUSHRI BAL SANSKAR & BRAIN DEVELOPMENT SCHOOL, SHAHUWADI",
  displayName: "Anushri Bal Sanskar & Brain Development School",
  place: "Shahuwadi",
  stages: ["Play Group", "Nursery", "Junior KG", "Senior KG"],
  approach: ["Activity-based learning", "Brain development activities", "Learning through play", "Values and good sanskar", "Personality development"]
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Academy", href: "/academy" },
  { label: "Bal Sanskar", href: "/school" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
] as const;

const base = "/images/approved/";
/** All crops, including the noon, dusk and night colourings, come from one supplied picture. It is illustrative, not a Trust property. */
export const pictures = {
  wide: { src: base + "courtyard-wide.webp", width: 2424, height: 1364, alt: "A banyan tree spreading over a tiled-roof courtyard at sunrise, with hills behind" },
  roots: { src: base + "banyan-roots.webp", width: 955, height: 1257, alt: "The trunk and hanging roots of a banyan tree beside a verandah" },
  veranda: { src: base + "veranda.webp", width: 1120, height: 800, alt: "A long verandah with a tiled roof, seen across a courtyard" },
  hills: { src: base + "hills-at-dawn.webp", width: 1120, height: 800, alt: "Mist over wooded hills at sunrise" },
  canopy: { src: base + "canopy.webp", width: 1530, height: 952, alt: "Sunlight breaking through the branches of a banyan tree" },
  noon: { src: base + "hour-noon.webp", width: 1700, height: 1192, alt: "The courtyard and banyan in daylight" },
  dusk: { src: base + "hour-dusk.webp", width: 1900, height: 1257, alt: "The courtyard at dusk" },
  night: { src: base + "hour-night.webp", width: 2300, height: 1294, alt: "The courtyard at night" }
} as const;

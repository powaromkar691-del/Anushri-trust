export const trust = {
  name: "ANUSHRI CHARITABLE TRUST, SHAHUWADI",
  shortName: "Anushri",
  year: "2025",
  motto: "SERVICE TO HUMANITY IS SERVICE TO GOD",
  sanskritMotto: "मानवसेवा माधवसेवा",
  sanskritTransliteration: "Manava Seva, Madhava Seva",
  address: "Ganesh Nagar, Shahuwadi, District Kolhapur, Maharashtra, India",
  phone: "+91 9405262503",
  phoneHref: "tel:+919405262503",
  president: "Mr. Shamarao Shripati Dinde",
  secretary: "Mr. Rohit Shamarao Dinde"
};

export const academy = {
  name: "ANUSHRI EDUCATIONAL ACADEMY, MALKAPUR",
  shortName: "Educational Academy",
  location: "Malkapur, Maharashtra",
  grades: "Standards 1–12",
  mediums: ["SSC", "CBSE", "English Medium", "Semi-English Medium"],
  preparation: ["JEE", "NEET", "CET", "NDA", "NMMS", "Scholarship guidance"],
  features: ["Experienced teaching staff", "Smart classrooms", "Regular tests", "Study materials", "Personal attention"],
  experience: "10+ years of teaching experience",
  guided: "1,000+ students guided",
  result: {
    year: "SSC 2025",
    headline: "100% result",
    distinction: 22,
    firstClass: 41,
    secondClass: 25
  }
};

export const school = {
  name: "ANUSHRI BAL SANSKAR & BRAIN DEVELOPMENT SCHOOL, SHAHUWADI",
  shortName: "Bal Sanskar & Brain Development School",
  location: "Shahuwadi, Maharashtra",
  stages: ["Play Group", "Nursery", "Junior KG", "Senior KG"],
  age: "2–6 years",
  approach: ["Activity-based learning", "Brain development activities", "Learning through play", "Values and good sanskar", "Personality development"]
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "The Trust", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Institutions", href: "/academy", children: [
    { label: "Educational Academy", href: "/academy", description: "Academic learning from Standards 1–12" },
    { label: "Bal Sanskar School", href: "/school", description: "Play-led early learning for ages 2–6" }
  ] },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

export const pageContent: Record<string, { title: string; eyebrow: string; description: string; image: string; paragraphs: string[]; bullets?: string[] }> = {
  about: {
    title: "A commitment to people. A belief in possibility.",
    eyebrow: "THE TRUST",
    description: "Anushri Charitable Trust, Shahuwadi was established in 2025 with a commitment to education, health awareness, social service and rural development.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=85",
    paragraphs: [
      "The Trust works with a special focus on children and students from rural areas. Its purpose is to help make quality learning and wider opportunities more accessible to the communities it serves.",
      "Guided by the belief that service to humanity is service to God, the Trust aims to contribute to the overall development of society through education, awareness and meaningful social service."
    ],
    bullets: ["Quality education", "Health awareness", "Social service", "Rural development", "Holistic development of children and students"]
  },
  academy: {
    title: "Strong foundations. Wider horizons.",
    eyebrow: "ANUSHRI EDUCATIONAL ACADEMY · MALKAPUR",
    description: "Academic support from Standards 1–12, with guidance for school examinations and competitive pathways.",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=2000&q=85",
    paragraphs: [
      "Anushri Educational Academy offers educational services from Standard 1 to Standard 12 across SSC, CBSE, English and Semi-English mediums.",
      "Its teaching approach combines experienced faculty, smart classrooms, regular tests, study materials and personal attention. The Academy also provides guidance for JEE, NEET, CET, NDA, NMMS and scholarship examinations."
    ],
    bullets: ["Standards 1–12", "SSC and CBSE", "English and Semi-English medium", "JEE, NEET, CET and NDA guidance", "NMMS and scholarship guidance"]
  },
  school: {
    title: "A joyful beginning. A lifelong love of learning.",
    eyebrow: "ANUSHRI BAL SANSKAR & BRAIN DEVELOPMENT SCHOOL · SHAHUWADI",
    description: "A nurturing early-years learning environment for children aged 2–6 years.",
    image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=2000&q=85",
    paragraphs: [
      "The School welcomes children through Play Group, Nursery, Junior KG and Senior KG.",
      "Its stated approach centres on activity-based learning, brain-development activities, play, values and personality development. Learning at this age should feel welcoming, engaging and full of discovery."
    ],
    bullets: ["Play Group", "Nursery", "Junior KG", "Senior KG", "Ages 2–6 years"]
  },
  "our-work": {
    title: "Learning is where our work begins.",
    eyebrow: "OUR WORK & FOCUS",
    description: "The Trust's work is rooted in education and a wider commitment to community wellbeing.",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=2000&q=85",
    paragraphs: [
      "The Trust identifies quality education, health awareness, social service and rural development as its focus areas. It gives particular attention to children and students in rural communities.",
      "As programmes and activities are documented and shared by the Trust, this page will become a living record of its work. The current photographs are illustrative and do not represent verified Trust events."
    ],
    bullets: ["Education and learning support", "Health awareness", "Community service", "Rural development"]
  },
  gallery: {
    title: "A place for stories still being gathered.",
    eyebrow: "PHOTO & VIDEO GALLERY",
    description: "A visual home for the Academy, School, students, teachers, events and community work.",
    image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=2000&q=85",
    paragraphs: [
      "The Trust will provide original photographs and videos of the Academy, School, students, teachers, sports, cultural activities and educational events.",
      "Until those approved assets are received, this preview uses illustrative stock photography. It is clearly identified as such and must be replaced with authorised Trust photographs before public launch."
    ]
  },
  contact: {
    title: "Start a conversation.",
    eyebrow: "CONTACT ANUSHRI",
    description: "For enquiries about the Trust, educational services or school information, contact the team.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=2000&q=85",
    paragraphs: [
      "ANUSHRI CHARITABLE TRUST, SHAHUWADI",
      "Ganesh Nagar, Shahuwadi, District Kolhapur, Maharashtra, India"
    ],
    bullets: ["Phone: +91 9405262503", "Official email: to be provided", "Social media links: to be provided"]
  },
  donate: {
    title: "Support education. Strengthen opportunity.",
    eyebrow: "DONATIONS",
    description: "The Trust's donation page will support secure UPI and card contributions after its payment and compliance details are verified.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=2000&q=85",
    paragraphs: [
      "The Trust has not yet supplied its donation bank details, payment gateway credentials or supporting legal documents. For that reason, payment buttons are presented as a clearly marked setup preview and do not collect money.",
      "Live UPI and card payments will be enabled only after the Trust completes the relevant payment-gateway onboarding and the required details are verified."
    ],
    bullets: ["UPI payments — setup pending", "Debit and credit cards — setup pending", "Donation receipts — details to be confirmed"]
  }
};

export const demoImages = [
  { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85", alt: "Students learning in a classroom", category: "Learning", label: "The classroom" },
  { src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=85", alt: "Students studying together around a table", category: "Learning", label: "Learning together" },
  { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85", alt: "Student reading and learning", category: "Students", label: "A world of ideas" },
  { src: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=85", alt: "Library shelves and reading space", category: "Learning", label: "Room to discover" },
  { src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=85", alt: "Bright school classroom", category: "School", label: "A place to grow" },
  { src: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=1200&q=85", alt: "Young children engaged in classroom activities", category: "Early years", label: "Curiosity starts here" }
];
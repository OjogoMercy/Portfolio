export const RESUME_URL = "/mercy-ojogo-resume.pdf";
export const EMAIL = "mercyojogo@gmail.com";

export interface LinkItem {
  label: string;
  href: string;
}

export const socials: LinkItem[] = [
  { label: "GitHub", href: "https://github.com/OjogoMercy" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mercyojogo" },
  { label: "X", href: "https://x.com/NotJust_Code" },
];

export const proof = [
  { value: "4", label: "competition wins since September 2026" },
  { value: "Live", label: "Ojiva on the web, complete end to end" },
  { value: "40+", label: "screens in the fintech app at Ransact, KYC flow included" },
  { value: "34", label: "screens in Ordvy V1, designed and built toward launch" },
];

export const principles = [
  {
    title: "Ask first",
    text: "I ask what is actually hard for the person using the product before I decide what to build.",
  },
  {
    title: "Think about production",
    text: "Expired sessions are handled in one place, so nobody gets logged out mid-task.",
  },
  {
    title: "Plan for bad conditions",
    text: "A scanner stays useful offline, because that is when a network-only one fails.",
  },
  {
    title: "Keep people in control",
    text: "A shop owner can see every automated reply before it costs them a customer.",
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: "Mobile",
    items: [
      "React Native",
      "Expo",
      "Expo Router",
      "TypeScript",
      "Redux Toolkit",
      "Zustand",
      "AsyncStorage",
      "expo-camera",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Neon",
      "MongoDB",
      "REST APIs",
      "JWT authentication",
    ],
  },
  {
    label: "Web",
    items: ["React", "Next.js", "JavaScript", "HTML", "Tailwind", "Vite"],
  },
  {
    label: "Testing and delivery",
    items: [
      "Jest",
      "Supertest",
      "Git",
      "GitHub",
      "Postman",
      "TestFlight",
      "Render",
      "Vercel",
    ],
  },
];

export interface Shot {
  src: string;
  alt: string;
}

export interface ProjectStory {
  label: string;
  text: string;
}

/* A captioned screenshot in one of the two large layouts */
export interface GalleryShot extends Shot {
  kind: "web" | "phone";
  caption: string;
  note: string;
}

/* What fills the picture area at the top of a card */
export type Cover =
  | { kind: "web"; web: Shot }
  | { kind: "phones"; phones: [Shot, Shot] }
  | { kind: "logo"; logo: Shot };

export interface ProjectItem {
  id: string;
  name: string;
  /* Where the product stands */
  status: string;
  /* What I did */
  role: string;
  summary: string;
  /* A gallery gives a project the large layout; the rest get a card with a cover */
  gallery?: GalleryShot[];
  cover?: Cover;
  story: ProjectStory[];
  tags?: string[];
  /* The live product comes first, GitHub second */
  links: LinkItem[];
}

export const projects: ProjectItem[] = [
  {
    id: "ojiva",
    name: "Ojiva",
    status: "Live on the web",
    role: "Designed and built end to end.",
    summary:
      "Helps parents track immunisation and growth, with a clear record for each child.",
    gallery: [
      {
        kind: "web",
        src: "/work/ojiva-web.jpg",
        alt: "Ojiva web dashboard showing that a child's 9-month visit is due",
        caption: "Web overview",
        note: "The next visit, in one sentence",
      },
      {
        kind: "phone",
        src: "/OjivaHomescreen.jpg",
        alt: "Ojiva mobile home screen with the next immunisation and progress",
        caption: "Home",
        note: "Next immunisation and progress at a glance",
      },
      {
        kind: "phone",
        src: "/OjivaModal.jpg",
        alt: "Ojiva mobile profile screen with a logout confirmation over it",
        caption: "Confirmation",
        note: "Confirms before logging out",
      },
    ],
    story: [
      {
        label: "The question",
        text: "Almost every Nigerian child goes through immunisation the same way, and most families go along with whatever the hospital says without fully understanding what their child is receiving, or why.",
      },
      {
        label: "What I built",
        text: "Ojiva is a maternal and child health platform that helps parents track immunisation schedules and growth milestones, with a clear record for each child instead of a paper card that can get lost.",
      },
      {
        label: "How it works",
        text: "A React Native app and a live web version, backed by a modular Express and Prisma API with JWT authentication and centralised handling for expired sessions. Core flows are covered by automated tests with Jest and Supertest, and the API is deployed live on Render. Play Store release pending.",
      },
    ],
    tags: [
      "React Native",
      "Expo Router",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Neon",
      "Jest",
      "Supertest",
    ],
    links: [
      { label: "Visit Ojiva", href: "https://ojivaweb.vercel.app" },
      { label: "View on GitHub", href: "https://github.com/OjogoMercy/Ojiva" },
    ],
  },
  {
    id: "ordvy",
    name: "Ordvy",
    status: "Product, close to launch",
    role: "Designed and built end to end.",
    summary:
      "WhatsApp automation that answers customers from the shop's own prices and tracks orders and stock. Close to launch.",
    gallery: [
      {
        kind: "web",
        src: "/work/ordvy-home.jpg",
        alt: "Ordvy landing page beside a sample WhatsApp chat with a customer",
        caption: "Landing page",
        note: "Replies from the shop's own products",
      },
      {
        kind: "web",
        src: "/work/ordvy-dashboard.jpg",
        alt: "Ordvy owner dashboard with sample data, listing what needs the owner",
        caption: "Owner dashboard (sample data)",
        note: "What needs you comes first",
      },
    ],
    story: [
      {
        label: "The question",
        text: "Small businesses already sell on WhatsApp, but enquiries get buried, prices get repeated all day, and orders live in chat threads nobody can search.",
      },
      {
        label: "What I am building",
        text: "Ordvy is WhatsApp automation for small businesses. It replies to customer enquiries from the shop's own products and prices, keeps the owner able to see every reply and step in to close the sale, and tracks orders and inventory, with stock reducing automatically when an order is marked completed.",
      },
      {
        label: "Where it stands",
        text: "I designed the full 34-screen V1 and built the product end to end toward launch. Mobile web first, because that is where shop owners already are.",
      },
    ],
    tags: [
      "Next.js",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Vercel",
      "Render",
    ],
    links: [{ label: "Visit Ordvy", href: "https://ordvy.vercel.app/" }],
  },
  {
    id: "scanme",
    name: "ScanMe",
    status: "Utility app",
    role: "Designed and built end to end.",
    summary:
      "An offline QR code and barcode scanner with smart tagging and filterable local history.",
    cover: {
      kind: "phones",
      phones: [
        {
          src: "/scanMeHomescreen.jpg",
          alt: "ScanMe home screen with scan actions and recent scans",
        },
        {
          src: "/scanMeModal.jpg",
          alt: "ScanMe scan history with actions on each scan",
        },
      ],
    },
    story: [
      {
        label: "The question",
        text: "Notes and useful finds get scattered. ScanMe keeps them tagged and findable offline.",
      },
      {
        label: "What it does",
        text: "A QR code and barcode scanner with smart tagging, haptic feedback, flashlight support and local history you can filter by type and date. It works offline, because a scanner that needs network is a scanner that fails when you need it.",
      },
    ],
    tags: [
      "React Native",
      "Expo",
      "Expo Router",
      "JavaScript",
      "Zustand",
      "AsyncStorage",
      "expo-camera",
    ],
    links: [
      { label: "View on GitHub", href: "https://github.com/OjogoMercy/ScanMeV2" },
    ],
  },
  {
    id: "trustvax",
    name: "TrustVax",
    status: "Competition winner, 1st Place",
    role: "Idea, parent-facing build and pitch, with my team.",
    summary:
      "My idea and pitch, built with my team in 2 hours. First place and ₦200,000.",
    cover: { kind: "logo", logo: { src: "/trustvax.PNG", alt: "TrustVax logo" } },
    story: [
      {
        label: "What happened",
        text: "I came up with the idea, built the parent-facing side, and pitched for my team. We had 2 hours to build it and 4 minutes to pitch and demo it, and we took first place and a ₦200,000 prize. TrustVax adapted my Ojiva concept for the hackathon.",
      },
    ],
    links: [],
  },
  {
    id: "shopydash",
    name: "Shopydash",
    status: "Competition winner, 1st Place Overall, team win",
    role: "Integrated the Interswitch payment gateway.",
    summary:
      "Campus marketplace and team win. I integrated the Interswitch payment gateway during the competition.",
    cover: {
      kind: "web",
      web: {
        src: "/work/shopydash.jpg",
        alt: "Shopydash marketplace home page",
      },
    },
    story: [
      {
        label: "What happened",
        text: "A team win at LAUTECH with Shopydash, a hyperlocal marketplace connecting students with verified vendors on campus. I integrated the Interswitch payment gateway during the competition, and both team members presented the product.",
      },
    ],
    links: [{ label: "Visit Shopydash", href: "https://app.shopydash.com/" }],
  },
  {
    id: "paylinc",
    name: "Paylinc",
    status: "Startup in development, competition winner",
    role: "Building with classmates.",
    summary:
      "Digital fare payment for campus transport, with wallet balances and QR scan-to-pay. Building with classmates.",
    cover: {
      kind: "logo",
      logo: { src: "/paylinc.PNG", alt: "Paylinc app onboarding screens" },
    },
    story: [
      {
        label: "The question",
        text: "Cash-based fare collection on university transport causes friction and leakage. Paylinc is a digital payment system for campus transit, with wallet balances, QR scan-to-pay and a flat per-transaction fee.",
      },
    ],
    links: [],
  },
  {
    id: "akams",
    name: "AKAMS Solar",
    status: "Client work",
    role: "Built and deployed for the client.",
    summary:
      "A fast landing page I built and deployed for a solar energy client.",
    cover: {
      kind: "web",
      web: { src: "/work/akams.jpg", alt: "AKAMS Solar landing page" },
    },
    story: [
      {
        label: "What it does",
        text: "A professional web presence for a solar energy client, so customers can understand the offer and get in touch without friction.",
      },
    ],
    links: [{ label: "Visit live site", href: "https://www.akams-solar.com/" }],
  },
  {
    id: "mobisol",
    name: "Mobisol",
    status: "Built for a local business, Base44 Buildathon",
    role: "Designed and built end to end.",
    summary:
      "Guides people and businesses through CAC registration and business documentation.",
    cover: {
      kind: "web",
      web: {
        src: "/work/mobisol.jpg",
        alt: "Mobisol home page with a sample business registration summary",
      },
    },
    story: [],
    links: [{ label: "Visit Mobisol", href: "https://mobisol.base44.app/" }],
  },
];

export interface AchievementItem {
  id: string;
  place: string;
  event: string;
  date: string;
  text?: string;
  image?: { src: string; alt: string };
  link?: LinkItem;
}

export const achievements: AchievementItem[] = [
  {
    id: "pima",
    place: "1st place",
    event: "Pima Health Hackathon (GDGOC LAUTECH)",
    date: "October 2026",
    text: "Conceived the team solution, built the parent-facing web prototype and led the pitch. Prize: ₦200,000.",
  },
  {
    id: "interswitch",
    place: "1st place overall",
    event: "Interswitch Discovery Series Hackathon (LAUTECH)",
    date: "November 2026",
    text: "Integrated the Interswitch payment gateway for Shopydash during the competition.",
    link: { label: "Visit Shopydash", href: "https://app.shopydash.com/" },
  },
  {
    id: "confluence",
    place: "1st place, Developer Track",
    event: "Confluence 2.0",
    date: "November 2026",
    text: "Presented the buildathon product on the main stage. Prize: $70.",
  },
  {
    id: "base44",
    place: "2nd place",
    event: "Base44 Buildathon",
    date: "2026",
    text: "Built Mobisol, first called PaperPilot, which guides people and businesses through CAC registration and business documentation.",
    image: {
      src: "/work/mobisol.jpg",
      alt: "Mobisol home page with a sample business registration summary",
    },
    link: { label: "Visit Mobisol", href: "https://mobisol.base44.app/" },
  },
];

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  logo: string;
  highlights: string[];
  tags?: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "ransact",
    company: "Ransact Technologies",
    role: "Mobile Application Developer",
    period: "Jan 2026 – Present",
    location: "Remote · Part time",
    logo: "/ransact.png",
    highlights: [
      "Developing a cross-platform fintech app with 40+ screens across authentication, wallets, KYC and cryptocurrency transactions, using React Native, Expo, TypeScript, Redux Toolkit and Expo Router.",
      "Built a 4-stage KYC onboarding flow: identity verification, document capture, facial verification and address verification, with native camera and image picker support.",
      "Implemented cryptocurrency transfer flows with QR code scanning, wallet address validation and transaction confirmation.",
      "Migrated app-wide state management from Zustand to Redux Toolkit as the app grew.",
      "Work with a cross-functional team in an agile startup environment, from design through API integration.",
    ],
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Redux Toolkit",
      "Expo Router",
    ],
  },
  {
    id: "cephas",
    company: "Cephas ICT Hub",
    role: "Mobile Application Developer",
    period: "Apr 2025 – Dec 2025",
    location: "Ogbomosho, Nigeria · Internship",
    logo: "/Cephas.jpg",
    highlights: [
      "Developed cross-platform mobile apps with React Native, Expo, AsyncStorage, Redux Toolkit and Zustand.",
      "Drove a 16% improvement in usability metrics through independent design refinements and interface optimisation.",
      "Built ScanMe, a QR scanner with smart tagging, local history, category filtering and haptic feedback.",
      "Contributed to agile sprints and helped resolve version control issues in the team workflow.",
    ],
    tags: ["React Native", "Expo", "Redux Toolkit", "Zustand", "AsyncStorage"],
  },
];

export const community: ExperienceItem = {
  id: "cowrywise",
  company: "Cowrywise",
  role: "Campus Ambassador",
  period: "Apr 2025 – Present",
  location: "Ogbomosho, Nigeria · Volunteer",
  logo: "/cowry.webp",
  highlights: [
    "Promote digital financial tools and onboard users through peer-led sessions and financial literacy events on campus.",
  ],
};

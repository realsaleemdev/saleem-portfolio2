/*
NEON GLASS / PREMIUM NIGHT — CONTENT MODEL
- Keep copy concise, confident, outcome-focused
- Use real links provided by Muhammad Saleem
*/

export type Project = {
  name: string;
  slug: string;
  url: string;
  type: string;
  stack: string[];
  highlights: string[];
  featured?: boolean;
};

export const person = {
  name: "Muhammad Saleem",
  role: "Full Stack Developer",
  tagline: "MERN stack • Premium UI • Production-ready apps",
  location: "Lahore, Pakistan",
  remote: "Open to Remote",
  phone: "03701746511",
  email: "saleembinyousaf006@gmail.com",
  summary:
    "Full Stack Developer specialising in the MERN stack with strong expertise in React.js, Node.js, Express.js and MongoDB. I build responsive interfaces with Tailwind CSS and scalable REST APIs with performance-first engineering.",
};

export const socials = {
  linkedin: "https://www.linkedin.com/in/muhammad-saleem-a195a0405",
  whatsapp: "https://wa.me/923294936295",
  email: "mailto:saleembinyousaf006@gmail.com",
  facebook: "https://www.facebook.com/share/1aS4XSRtuy/",
};

export const experience = [
  {
    title: "Full Stack Developer",
    company: "Freelance / Contract",
    period: "Jan 2024 — Jan 2026",
    location: "Lahore, Punjab",
    points: [
      "Delivered end-to-end features using React, Tailwind, Node/Express and MongoDB.",
      "Implemented JWT authentication + role-based access control.",
      "Built CI/CD pipelines with GitHub Actions for faster, safer releases.",
      "Improved performance by optimizing client rendering and DB queries.",
    ],
  },
  {
    title: "Junior Full Stack Developer — Personal Projects & Contributions",
    company: "Project Work / Open Source",
    period: "Jun 2021 — Dec 2022",
    location: "Remote",
    points: [
      "Shipped multiple full-stack apps with reusable React components.",
      "Built RESTful APIs with Express and data models with MongoDB/Mongoose.",
      "Added validation, logging, and tests (Jest) to improve reliability.",
      "Collaborated via Git/GitHub and participated in code reviews.",
    ],
  },
];

export const skills = {
  core: ["React", "Node.js", "Express", "MongoDB", "TypeScript", "Tailwind"],
  frontend: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "React Native"],
  backend: ["Node.js", "Express.js", "REST APIs", "Mongoose"],
  databases: ["MongoDB", "Data modeling", "Indexing", "Query optimization", "Caching"],
  tools: ["Git", "GitHub", "GitHub Actions", "Vercel", "Netlify", "Heroku", "Jest", "RTL"],
};

export const projects: Project[] = [
  {
    name: "ChatApp",
    slug: "chatapp",
    url: "https://chat-app-deploy-6.onrender.com/",
    type: "Full Stack • Real-time Chat",
    stack: ["React", "Node/Express", "WebSockets", "Auth"],
    highlights: ["Contacts + search", "Online status filter", "Profile/settings UI"],
    featured: true,
  },
  {
    name: "MarketCart",
    slug: "marketcart",
    url: "https://furniture-blush-alpha.vercel.app/",
    type: "MERN • E-commerce Prototype",
    stack: ["React", "Tailwind", "Node/Express", "MongoDB"],
    highlights: ["Product listing + cart", "Checkout flow", "Performance + caching mindset"],
    featured: true,
  },
  {
    name: "Word Analytic",
    slug: "word-analytic-saas",
    url: "https://project-word-analytics.vercel.app/",
    type: "Full Stack • SaaS-style App",
    stack: ["React", "Tailwind", "Node/Express", "MongoDB"],
    highlights: ["JWT + RBAC", "CRUD APIs", "Scalable architecture"],
    featured: true,
  },
  {
    name: "LUXE — Premium Furniture",
    slug: "luxe-furniture",
    url: "https://furniture-blush-alpha.vercel.app/",
    type: "Frontend • E-commerce UI",
    stack: ["React", "Tailwind"],
    highlights: ["High-end landing + shop UI", "Bestsellers + collections", "Cart actions"],
  },
  {
    name: "TREKBAG",
    slug: "trekbag",
    url: "https://trekbag-gray.vercel.app/",
    type: "Frontend • Productivity",
    stack: ["React"],
    highlights: ["Packing list CRUD", "Sort by packed/unpacked", "Bulk actions"],
  },
  {
    name: "WordAnalytics",
    slug: "wordanalytics",
    url: "https://project-word-analytics.vercel.app/",
    type: "Frontend • Text analytics",
    stack: ["React"],
    highlights: ["Real-time word/character counts", "Simple dashboard layout"],
  },
  {
    name: "Who Pays The Bill",
    slug: "who-pays",
    url: "https://whopaysbill.vercel.app/",
    type: "Frontend • Utility",
    stack: ["React"],
    highlights: ["Add players", "Random picker flow"],
  },
  {
    name: "Typing Test",
    slug: "typing-test",
    url: "https://realsaleemdev.github.io/pp33/",
    type: "Frontend • Tool",
    stack: ["JavaScript", "HTML/CSS"],
    highlights: ["60-second timer", "Speed/accuracy interaction"],
  },
];

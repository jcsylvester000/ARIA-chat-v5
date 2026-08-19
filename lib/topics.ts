export type Topic = {
  id: string;
  label: string; // short chip label
  glyph: string; // emoji glyph
  blurb: string; // one line shown when focused
  questions: string[]; // refined starter questions
};

/**
 * The topics Aria is set up to discuss. Selecting a topic helps the user refine
 * their inquiry via the curated starter questions below.
 */
export const TOPICS: Topic[] = [
  {
    id: "retail",
    label: "Retail Strategy & Resilience",
    glyph: "🏬",
    blurb: "Multi-function retail design, leasing financial planning and risk.",
    questions: [
      "What makes a Philippine retail space resilient across multiple uses?",
      "How do I design a retail unit for multi-function use (retail, dining, events)?",
      "What are the biggest risks in retail leasing right now, and how do I manage them?",
    ],
  },
  {
    id: "city",
    label: "Valenzuela City Intelligence",
    glyph: "🏙️",
    blurb: "Labor market, employment programs, healthcare staffing, industry.",
    questions: [
      "Give me an overview of the Valenzuela City labor market.",
      "What employment programs and healthcare staffing trends should I know in Valenzuela?",
      "What is Valenzuela City's industrial profile and skills demand?",
    ],
  },
  {
    id: "workforce",
    label: "Workforce & Skills Demand",
    glyph: "🛠️",
    blurb: "Technical skills, TESDA, engineering, IT, language & soft skills.",
    questions: [
      "What technical skills do industrial and manufacturing hubs need most?",
      "How can TESDA and engineering/IT training close the skills gap?",
      "Which language and soft skills matter most for manufacturing roles?",
    ],
  },
  {
    id: "ecommerce",
    label: "E-commerce Operations",
    glyph: "🛒",
    blurb: "SEO, social, analytics, platforms, inventory, orders, payments.",
    questions: [
      "What technical competencies does a small-business e-commerce role require?",
      "How should I set up inventory, order processing, and payment systems?",
      "What SEO, social media, and analytics basics should my team master?",
    ],
  },
  {
    id: "training",
    label: "Training & Education",
    glyph: "🎓",
    blurb: "Coursework, tools, and analytics platforms for digital roles.",
    questions: [
      "What coursework prepares someone for a digital / e-commerce role?",
      "Which analytics platforms and tools should I learn first?",
      "Recommend a learning path for a new e-commerce team member.",
    ],
  },
  {
    id: "leadership",
    label: "Leadership & Community",
    glyph: "🤝",
    blurb: "Daily practice, communication, equipping others, relationships.",
    questions: [
      "What daily leadership practices build a strong business community?",
      "How do I equip and communicate with my team more effectively?",
      "How do I grow relationship capital in my local business community?",
    ],
  },
  {
    id: "asset",
    label: "Asset-Level Analysis",
    glyph: "📈",
    blurb: "Location, demand, pricing, yield, absorption, regulation, risk.",
    questions: [
      "What location and demand drivers should I weigh for this asset?",
      "How do I think about pricing, yield, and absorption for a project?",
      "What infrastructure, regulation, and execution risks should I plan for?",
    ],
  },
  {
    id: "leasing",
    label: "Leasing & Tenant Mix",
    glyph: "🧩",
    blurb: "Tenant mix and layouts for co-working, dining, and events.",
    questions: [
      "What tenant mix works for a retail or mixed-use development?",
      "How should I lay out space for co-working, dining, and events?",
      "How do I balance anchor tenants with smaller units?",
    ],
  },
  {
    id: "finance",
    label: "Financial Planning & Risk",
    glyph: "💰",
    blurb: "Upfront costs, revenue-share structures, ongoing expense planning.",
    questions: [
      "What upfront costs should I plan for in a new lease?",
      "How do revenue-share lease structures work?",
      "How do I plan ongoing expenses and manage financial risk?",
    ],
  },
  {
    id: "next",
    label: "Next Steps with Grid",
    glyph: "📍",
    blurb: "Site visits, transactions, and live brokerage support at Grid.",
    questions: [
      "Who at Grid can arrange a site visit?",
      "How do I start a transaction or get live brokerage support?",
      "What are my next steps to work with Grid?",
    ],
  },
];

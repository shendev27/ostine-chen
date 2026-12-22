/**
 * Single source of truth for all site content.
 * The 3D folder pages, the semantic document view, and the terminal
 * all read from this module.
 *
 * TODO(ostine): replace placeholder values marked with PLACEHOLDER.
 */

export type Social = {
  label: string;
  handle: string;
  href: string;
};

export type ProjectDetail = {
  role: string;
  timeframe: string;
  body: string[];
  highlights: string[];
  links?: { label: string; href: string }[];
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  stack: string[];
  href?: string;
  /** Card screenshot. Falls back to a generated paper card when absent. */
  image?: string;
  featured?: boolean;
  detail?: ProjectDetail;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  readingTime: string;
  body?: string[];
};

export type GalleryItem = {
  src?: string;
  alt: string;
  caption?: string;
  /** Short credit line shown under the thumbnail. */
  meta?: string;
  /** Artwork details, shown in the lightbox when present. */
  artist?: string;
  date?: string;
  medium?: string;
  dimensions?: string;
  collection?: string;
  credit?: string;
  description?: string[];
  provenance?: string;
};

export const site = {
  name: "Ostine Chen",
  role: "Software Engineer",
  tagline: "Interested in AI and machine learning.",
  location: null as string | null, // TODO: add a location
  email: "ostine@example.com", // PLACEHOLDER

  intro:
    "I build things for the web and spend most of my time thinking about " +
    "machine learning. Currently open to interesting problems and good desks.",

  socials: [
    { label: "GitHub", handle: "@ostine", href: "#" }, // PLACEHOLDER
    { label: "LinkedIn", handle: "in/ostine", href: "#" }, // PLACEHOLDER
    { label: "X", handle: "@ostine", href: "#" }, // PLACEHOLDER
    { label: "Email", handle: "ostine@example.com", href: "mailto:ostine@example.com" }, // PLACEHOLDER
  ] satisfies Social[],

  facts: [
    { label: "Role", value: "Software Engineer" },
    { label: "Focus", value: "AI & machine learning" },
    { label: "Based", value: "Somewhere with good light" }, // PLACEHOLDER
    { label: "Status", value: "Open to work" },
  ],

  skills: {
    languages: ["TypeScript / JavaScript", "Python", "SQL", "Go (learning)"],
    "ml & data": ["PyTorch", "scikit-learn", "ONNX", "Pandas", "WebGPU"],
    web: ["React · Next.js", "Three.js / WebGL", "Tailwind CSS", "Node.js"],
    tools: ["Postgres", "Git", "Linux", "Figma", "Vercel"],
  },

  resume: {
    summary:
      "Software engineer focused on machine learning and the web. Comfortable across the stack, happiest somewhere near a model or a canvas.",
    education: [
      {
        school: "University name", // PLACEHOLDER
        degree: "B.S. Computer Science",
        year: "2022 — 2026",
        note: "Placeholder — replace with the real school.",
      },
    ],
  },

  projects: [
    {
      slug: "train-scheduler",
      title: "Train Scheduler",
      year: "2026",
      summary:
        "A transit scheduling tool that predicts delays and rebalances routes in real time. Trained on two years of arrival data.",
      stack: ["TypeScript", "Next.js", "Python", "Postgres"],
      featured: true,
      detail: {
        role: "Design · backend · ML",
        timeframe: "Winter 2025 — 2026",
        body: [
          "Train Scheduler started with a small annoyance: the board said the 8:14 was on time, and the 8:14 was not on time. I wanted to know how early a prediction could actually be trusted.",
          "The service ingests two years of arrival records, learns per-route delay distributions, and rebalances vehicle assignments when a delay crosses a threshold. Predictions refresh every thirty seconds; the scheduler recomputes in under a second.",
          "The interesting part was never the model. It was deciding when not to act — a bad rebalance is worse than a late train.",
        ],
        highlights: [
          "Cut mean prediction error by 41% against the transit authority's baseline.",
          "Incremental ingestion pipeline in Python; typed API and dashboard in Next.js.",
          "Postgres time-series tables, partitioned by route and week.",
          "Ran as a public beta for one semester with three campus routes.",
        ],
      },
    },
    {
      slug: "sightline",
      title: "Sightline",
      year: "2025",
      summary:
        "On-device computer vision that narrates the scene ahead for low-vision users. Runs at 30fps in the browser.",
      stack: ["Python", "PyTorch", "ONNX", "WebGPU"],
      featured: true,
      detail: {
        role: "Computer vision · frontend",
        timeframe: "Spring — Summer 2025",
        body: [
          "Sightline points a phone at the world and quietly describes what is ahead. The constraint was latency: a description that arrives two seconds late is worse than none at all.",
          "The model runs locally through ONNX Runtime and WebGPU, with a small language layer that turns detections into short, prioritized sentences. Nothing leaves the device.",
          "Most of the work went into the awkward cases: crowds, bad light, a camera pointed at the ground. Those are the moments when a confident wrong answer does the most damage.",
        ],
        highlights: [
          "30fps scene graph on a 2021 laptop, with a graceful fallback to 12fps on integrated graphics.",
          "On-device only — no frames uploaded, no account required.",
          "Caption priority tuned with five low-vision testers over three rounds.",
          "Open-sourced the WebGPU inference wrapper.",
        ],
      },
    },
    {
      slug: "inkwell",
      title: "Inkwell",
      year: "2025",
      summary:
        "A local-first writing app with a distraction-free editor and an offline sync engine that never loses a keystroke.",
      stack: ["React", "IndexedDB", "CRDTs"],
      detail: {
        role: "Product · frontend · sync",
        timeframe: "2025",
        body: [
          "Inkwell is a writing app for people who distrust writing apps. It opens in under a second, works without a network, and never asks you to organize anything.",
          "Documents are CRDTs stored in IndexedDB. Sync is a background courtesy, not a requirement. If two devices disagree, both versions survive.",
          "The editor is deliberately plain: one column, one typeface, no toolbar. The restraint is the feature.",
        ],
        highlights: [
          "Local-first sync with conflict-free merges; no server-side document store.",
          "Sub-second cold start on a mid-range Android phone.",
          "Export to Markdown, HTML, and a very plain PDF.",
        ],
      },
    },
    {
      slug: "case-file",
      title: "Case File",
      year: "2026",
      summary:
        "This portfolio: a 3D manila folder you can flip through, plus a terminal that navigates the same content.",
      stack: ["Next.js", "Three.js", "R3F", "Tailwind"],
      featured: true,
      detail: {
        role: "Design · 3D · frontend",
        timeframe: "2026",
        body: [
          "This site is an attempt to make a portfolio feel like an object. A manila folder on a warm desk, papers you can flip through, and a terminal for people who would rather type.",
          "The 3D scene is procedural: paper, wood, manila, and labels are drawn to canvas at runtime. There are no model downloads and no texture atlases. The pages mirror the semantic HTML further down the page.",
          "The rule I kept coming back to: every flourish has to lead to real content. The folder is fun for about ten seconds; the writing has to hold up after that.",
        ],
        highlights: [
          "Procedural materials — zero external 3D assets.",
          "Semantic document fallback for search, screen readers, and low-power devices.",
          "Shared content module powers the 3D pages, the site, and the shell.",
        ],
        links: [
          { label: "Source", href: "https://github.com/shendev27/ostine-chen" },
          { label: "You are here", href: "/" },
        ],
      },
    },
  ] satisfies Project[],

  posts: [
    {
      slug: "training-on-a-4gb-gpu",
      title: "Training a model on a 4GB GPU",
      date: "2026-09-14",
      summary:
        "Gradient checkpointing, mixed precision, and a lot of patience. What actually fit and what didn't.",
      readingTime: "8 min",
      body: [
        "The GPU was a hand-me-down with four gigabytes of memory, which is enough to train a small model if you are willing to be humble about batch size. This is a field note from that experiment, not a tutorial.",
        "Gradient checkpointing bought the most headroom by far: recomputing activations during the backward pass traded roughly 30% more time for a batch that was nearly three times larger. Mixed precision helped, but only after the optimizer state was moved to fp32. The first attempt quietly overflowed and looked like a bad learning rate for two days.",
        "What did not fit: attention at long context, a full fine-tune, and my original ambition. The model that survived was smaller, slower, and — annoyingly — better on the validation set than the bigger one I had planned. There is probably a lesson in that.",
      ],
    },
    {
      slug: "paper-that-flips",
      title: "Paper that flips",
      date: "2026-08-02",
      summary:
        "How the page-curl shader in this site works, and why a plane with 64 vertices beats a full cloth sim.",
      readingTime: "6 min",
      body: [
        "The pages on this site are planes, not cloth. That was a deliberate concession: a real curl needs a bend constraint, a solver, and a collision pass, and the result would still look like a demo by the time it reached a phone.",
        "Instead, each page carries a small grid of vertices and a curl is expressed as a position offset along the pointer's horizontal travel. The cover rotates on its hinge; the interior pages lift and fade. At the speed a person actually flips through a folder, the eye fills in the rest.",
        "The useful discovery was that restraint scales. A shader that does one thing well is easy to pause for reduced motion, easy to run at 60fps, and easy to explain in a paragraph. The cloth sim would have been none of those.",
      ],
    },
    {
      slug: "a-terminal-for-a-small-site",
      title: "A terminal for a small site",
      date: "2026-06-21",
      summary:
        "Building a fake shell with tab completion and a virtual filesystem, in about 300 lines.",
      readingTime: "5 min",
      body: [
        "A portfolio does not need a terminal. That is precisely why it is a good place to put one: there is no backend to protect, no user data to leak, and no reason for the shell to be anything other than a pleasant little lie.",
        "The virtual filesystem is a single nested object built from the same content module as the rest of the site. Directories are maps, files are arrays of lines. Tab completion walks the map; history is a list; every command returns a small result object rather than touching the DOM.",
        "The whole thing is about three hundred lines, half of which are copy. It is the part of the site I open most often, which I did not expect. Maybe that is the real test of a portfolio: do you want to hang out in it?",
      ],
    },
  ] satisfies Post[],

  gallery: [
    {
      src: "/images/train-in-the-countryside.jpg",
      alt: "Claude Monet's Train dans la campagne: a steam train crosses a green valley, its engine hidden behind trees with only a plume of smoke rising above them.",
      caption: "Train dans la campagne",
      meta: "Monet · c. 1870",
      artist: "Claude Monet (1840–1926)",
      date: "vers 1870",
      medium: "Oil on canvas",
      dimensions: "50 × 65.3 cm (framed 68 × 84.2 cm)",
      collection: "Musée d'Orsay, Paris · MNR 218",
      credit: "© Musée d'Orsay, Dist. RMN-Grand Palais / Hervé Lewandowski",
      description: [
        "Painted four years before the first Impressionist exhibition, this small canvas shows only the train's carriages. The engine is hidden behind a screen of trees and betrayed only by a plume of smoke.",
        "Broad areas of a restricted, vividly contrasted palette take the place of the scattered brushstrokes of later Impressionism, giving the scene a tonal balance close to early photography.",
      ],
      provenance:
        "Recovered in Germany after the Second World War and entrusted to the garde des musées nationaux in 1950; assigned to the Musée d'Orsay in 1986.",
    },
    { alt: "Placeholder photograph one", caption: "Untitled", meta: "PLACEHOLDER" }, // PLACEHOLDER
    { alt: "Placeholder photograph two", caption: "Untitled", meta: "PLACEHOLDER" }, // PLACEHOLDER
    { alt: "Placeholder photograph three", caption: "Untitled", meta: "PLACEHOLDER" }, // PLACEHOLDER
  ] satisfies GalleryItem[],
} as const;

export type Site = typeof site;

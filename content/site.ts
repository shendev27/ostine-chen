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
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  readingTime: string;
};

export type GalleryItem = {
  src?: string;
  alt: string;
  caption?: string;
  /** Camera/location metadata shown under the photo. */
  meta?: string;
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

  projects: [
    {
      slug: "train-scheduler",
      title: "Train Scheduler",
      year: "2026",
      summary:
        "A transit scheduling tool that predicts delays and rebalances routes in real time. Trained on two years of arrival data.",
      stack: ["TypeScript", "Next.js", "Python", "Postgres"],
      featured: true,
    },
    {
      slug: "sightline",
      title: "Sightline",
      year: "2025",
      summary:
        "On-device computer vision that narrates the scene ahead for low-vision users. Runs at 30fps in the browser.",
      stack: ["Python", "PyTorch", "ONNX", "WebGPU"],
      featured: true,
    },
    {
      slug: "inkwell",
      title: "Inkwell",
      year: "2025",
      summary:
        "A local-first writing app with a distraction-free editor and an offline sync engine that never loses a keystroke.",
      stack: ["React", "IndexedDB", "CRDTs"],
    },
    {
      slug: "case-file",
      title: "Case File",
      year: "2026",
      summary:
        "This portfolio: a 3D manila folder you can flip through, plus a terminal that navigates the same content.",
      stack: ["Next.js", "Three.js", "R3F", "Tailwind"],
      featured: true,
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
    },
    {
      slug: "paper-that-flips",
      title: "Paper that flips",
      date: "2026-08-02",
      summary:
        "How the page-curl shader in this site works, and why a plane with 64 vertices beats a full cloth sim.",
      readingTime: "6 min",
    },
    {
      slug: "a-terminal-for-a-small-site",
      title: "A terminal for a small site",
      date: "2026-06-21",
      summary:
        "Building a fake shell with tab completion and a virtual filesystem, in about 300 lines.",
      readingTime: "5 min",
    },
  ] satisfies Post[],

  gallery: [
    {
      src: "/images/train-in-the-countryside.jpg",
      alt: "A train crossing open countryside in warm late-afternoon light",
      caption: "Train in the countryside",
      meta: "35mm · expired film",
    },
    { alt: "Placeholder photograph one", caption: "Untitled", meta: "PLACEHOLDER" }, // PLACEHOLDER
    { alt: "Placeholder photograph two", caption: "Untitled", meta: "PLACEHOLDER" }, // PLACEHOLDER
    { alt: "Placeholder photograph three", caption: "Untitled", meta: "PLACEHOLDER" }, // PLACEHOLDER
  ] satisfies GalleryItem[],
} as const;

export type Site = typeof site;

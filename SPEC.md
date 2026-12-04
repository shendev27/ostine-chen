# Case File: Ostine — Project Spec

A personal portfolio for **Ostine Chen**, Software Engineer, interested in AI & machine learning.

The site is built as a warm, golden-hour desk scene: a 3D manila folder labeled with the name, papers inside, and a journal you flip through. A sepia terminal offers a second way to explore the same content.

---

## 1. Goals

- **Memorable.** A portfolio people remember and share, not another card grid.
- **Craft-forward.** Show engineering taste through performance, motion, and typography.
- **Actually usable.** Recruiters can scan in seconds; content is crawlable and accessible.
- **Easy to edit.** All copy lives in one typed content module.

### Non-goals

- Blogging platform complexity (MDX, but no CMS).
- Heavy backend. Contact form is the only dynamic endpoint.
- A gimmick with no substance. Every interaction must lead to real content.

### Audience

1. Recruiters and hiring managers — need clear role, projects, resume.
2. Other developers — care about craft, code, writing.
3. Ostine — a personal corner of the internet that is fun to own.

---

## 2. Concept & narrative

> You sit down at a desk in late-afternoon light. A manila folder is on the desk, tab labeled **OSTINE CHEN**. The train photo rests beside it as a postcard. Open the folder and flip through the papers inside — each sheet is part of the portfolio.

- Hero = closed-ish folder on the desk. No scroll hijack; the folder is the page.
- Opening the folder reveals a **stack of papers**. Pages flip with a soft paper curl.
- The train photo appears as a postcard prop **and** in the gallery.
- The terminal is accessible at any moment as an alternate interface to the same content.

---

## 3. Visual language

### Palette (design tokens)

| Token | Hex | Use |
| --- | --- | --- |
| `manila` | `#D9B382` | Folder cardstock |
| `paper` | `#F2E8D5` | Page paper |
| `paper-deep` | `#E4D3B0` | Paper shadows / aging |
| `ink` | `#2B2118` | Body text |
| `ink-soft` | `#5B4A38` | Secondary text |
| `stamp` | `#B23A2E` | Stamps, accents, links |
| `sun` | `#FFC97A` | Warm light, hover glow |
| `umber` | `#3A2A1C` | Deep shadow, terminal bg |
| `desk` | `#8A6A4B` | Wood surface |

### Typography

- **Display:** Fraunces (variable, optical sizing) — cover titles, section headers.
- **Body:** Newsreader (variable serif) — long-form reading.
- **Mono:** JetBrains Mono — terminal, labels, metadata, tab text.
- **Hand:** Caveat — tiny annotations ("hire me →"), sticky notes.

Loaded via `next/font` (self-hosted, no layout shift).

### Texture & light

- Film grain overlay (subtle, animated).
- Vignette; long soft shadows; dust motes drifting in a light shaft.
- Paper fiber, fold creases, punch holes, coffee ring, rubber stamps.
- Slight depth of field on the desk props.

### Motion

- Camera: fixed cinematic 3/4 angle, ±parallax on pointer move, light shifts with it.
- Page flip: custom vertex-shader curl, ~700ms, spring settle.
- UI: Framer Motion for fades/slides; nothing bounces gratuitously.
- Respects `prefers-reduced-motion` (cuts flips to crossfades, disables parallax/grain).

---

## 4. 3D scene

Built with **React Three Fiber** + **drei**.

### Objects

- **Desk** — warm wood plane, subtle roughness variation.
- **Manila folder** — tab, creases, slight bow; opens on click/scroll.
- **Paper stack** — the seven section pages, each a thin mesh with a paper material.
- **Props** — train postcard, pencil, paperclip, coffee ring decal, rubber stamp, dried leaf, brass compass.
- **Lighting** — low warm directional "sun", cool ambient fill, drei `ContactShadows`, subtle environment map.

### Camera

- Perspective, ~35° FOV, fixed position looking down at ~35–40°.
- Pointer parallax: camera offset ±2cm, lerped.
- Optional cinematic intro: folder starts closed, click opens it with a gentle camera push.

### Performance

- `dpr={[1, 1.5]}`, `frameloop="demand"` when idle.
- Lazy-load the Canvas; static hero fallback while loading.
- KTX2/Draco for any compressed assets; no giant GLBs.
- Mobile: fewer props, no DOF/bloom, lower DPR.
- Target 60fps desktop, ≥30fps mid-range mobile.

---

## 5. Pages (papers in the folder)

| # | Page | Contents |
| - | ---- | -------- |
| 0 | **Cover sheet** | Name, role, one-liner, `OPEN FILE` stamp, hint to scroll/click |
| 1 | **About** | Short bio, taped polaroid, quick facts (role, focus: AI/ML) |
| 2 | **Projects** | Clipped index cards: title, year, stack, screenshot → detail route |
| 3 | **Writing** | Lined-paper list of posts → MDX detail route |
| 4 | **Resume** | Typeset CV sheet + `Download PDF` paperclip |
| 5 | **Gallery** | Contact sheet/polaroids incl. train photo, lightbox |
| 6 | **Contact** | "While You Were Out" memo pad, email, social placeholders |

Content is **placeholder-safe**: every field has a sensible default so the site looks finished before real copy lands.

---

## 6. Interaction model

Every action has three equivalent paths:

- **Scroll** — flips pages in sequence, snapping to whole pages.
- **Drag** — grab a page corner and flip manually; release snaps.
- **Folder tabs** — tabbed dividers along the edge jump to a section.

Plus:

- **Keyboard** — `←`/`→` flip, `1`–`7` jump, `` ` `` terminal, `Esc` close overlays.
- **Terminal** — `open <section>` jumps the folder to that page.
- **Deep links** — URL hash `#about`, `#work/train-scheduler`, synced both ways.

---

## 7. Terminal

Full-screen sepia CRT overlay, toggled by `` ` `` or a corner button. Shares `content/site.ts` with the 3D pages.

```
chendev@fedora ~ $ whoami
Ostine Chen — Software Engineer · AI & ML
```

| Command | Behavior |
| --- | --- |
| `help` | List commands |
| `ls [-la]` | List files/dirs in the current virtual dir |
| `cd <dir>` / `cd ..` | Move around the virtual filesystem |
| `cat <file>` | Print a file (bio, project, post) |
| `open <target>` | Flip the folder to a section / open a post |
| `whoami`, `pwd`, `date` | Standard info |
| `history`, `clear`, `exit` | Shell basics |
| `theme [light\|dark]` | Toggle page mood (future) |
| `resume` | Download resume PDF |
| `contact` | Show contact card |
| `fastfetch` | Fedora ASCII logo + system info (easter egg) |
| `sudo hire-me` | Easter egg |

Features: tab completion, ↑/↓ history, blinking cursor, typewriter output, command not-found suggestions.

---

## 8. Content model

Single typed source: `content/site.ts`.

```ts
export const site = {
  name: "Ostine Chen",
  role: "Software Engineer",
  bio: "Interested in AI and machine learning.",
  location: null,            // TODO
  email: "hello@example.com", // TODO
  socials: [ /* placeholders */ ],
  projects: [ /* ... */ ],
  posts: [ /* ... */ ],
  gallery: [ /* ... */ ],
};
```

Real content is filled in over time; the types make gaps obvious.

---

## 9. Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 16 (App Router)** | SEO, MDX, Vercel-native |
| Language | **TypeScript** | Safety for the content model |
| 3D | **three + @react-three/fiber + drei** | Declarative scene graph, best DX |
| Post FX | **@react-three/postprocessing** | Bloom, vignette, grain, DOF |
| UI motion | **Framer Motion** | Overlay/transition polish |
| Styling | **Tailwind CSS v4** + CSS variables | Fast, token-driven |
| Text in 3D | **troika-three-text** (via drei `Text`) | Crisp GPU text on paper |
| Content | **MDX** for posts/projects | Markdown-friendly authoring |

---

## 10. Architecture

```
app/
  layout.tsx                  fonts, metadata, grain overlay
  page.tsx                    the desk experience + document fallback
  work/[slug]/page.tsx        project case studies
  writing/[slug]/page.tsx     blog posts
  api/contact/route.ts        contact endpoint (later)
components/
  scene/
    DeskExperience.tsx        Canvas wrapper, lazy-loaded
    CameraRig.tsx             parallax + intro
    Folder.tsx                manila folder, opens
    PaperStack.tsx            page meshes + flip logic
    Paper.tsx                 single page + troika text
    Props.tsx                 postcard, pencil, stamp, etc.
    Effects.tsx               postprocessing
    Lighting.tsx
  terminal/
    Terminal.tsx              overlay shell
    useCommands.ts            command engine
    filesystem.ts             virtual FS built from content
  ui/
    DocumentView.tsx          semantic, no-JS scrollable version
    Nav.tsx, Footer.tsx, Lightbox.tsx, Grain.tsx
content/
  site.ts                     single source of truth
  work/*.mdx
  writing/*.mdx
lib/
  tokens.ts                   palette/typography constants shared by CSS+3D
  paper.ts                    layout + flip math
public/
  images/train-in-the-countryside.jpg
  textures/                   paper/wood/manila maps
  resume.pdf                  (placeholder)
```

**Key principle:** the 3D scene is an enhancement layer. `DocumentView` renders the full site as semantic HTML, so SEO, screen readers, and low-power devices all get everything. The terminal and 3D read from the same content.

---

## 11. Accessibility & SEO

- Semantic document view for every page; real headings and links.
- Keyboard navigation for all sections, focus-visible rings.
- `prefers-reduced-motion` honored throughout.
- Alt text for the train photo and all imagery.
- Per-page metadata, Open Graph images, `sitemap.ts`, `robots.ts`.
- Contrast checked on paper/ink and terminal palettes.

---

## 12. Milestones

- [ ] **M1 — Foundation:** spec, gitignore, Next scaffold, tokens, fonts, semantic document view.
- [ ] **M2 — Desk scene:** lighting, desk, folder, props, parallax camera.
- [ ] **M3 — Paper system:** stack, curl shader, tabs, scroll/drag/keyboard flipping, deep links.
- [ ] **M4 — Content pages:** all seven pages, gallery lightbox, resume download.
- [ ] **M5 — Terminal:** overlay, virtual FS, command engine, easter eggs.
- [ ] **M6 — Blog & projects:** MDX routes, index pages, metadata.
- [ ] **M7 — Polish:** postprocessing, grain, mobile tuning, a11y audit, OG images, sound (optional).
- [ ] **M8 — Deploy:** Vercel, domain, analytics.

---

## 13. Working conventions

- **Commit and push in small increments.** One meaningful change per commit, pushed immediately so it can be reviewed on GitHub.
- Commit style: `type(scope): summary` — e.g. `feat(scene): add desk lighting`.
- Keep `main` always buildable: `npm run build` passes before pushing.
- Placeholder content must be clearly marked `TODO` in `content/site.ts`.

---

## 14. Open items / TODO

- [ ] Real email + social URLs.
- [ ] Project list (names, stacks, links, screenshots).
- [ ] Resume PDF.
- [ ] Remaining gallery photos.
- [ ] Reference site for the 3D paper effect (link pending).
- [ ] Sound on/off decision.
- [ ] Real blog posts (or keep placeholder index).

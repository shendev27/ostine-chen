import Image from "next/image";
import { site } from "@/content/site";
import { PaperSection } from "./PaperSection";

const skills = [
  "TypeScript / JavaScript",
  "Python",
  "React · Next.js",
  "PyTorch · scikit-learn",
  "Postgres · SQL",
  "Three.js / WebGL",
];

export function DocumentView() {
  return (
    <div id="file" className="relative mx-auto max-w-4xl px-5 pb-28 sm:px-8">
      <div className="mb-10 flex items-center gap-4">
        <span className="h-px flex-1 bg-paper/10" />
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.35em] text-paper/40">
          The file
        </span>
        <span className="h-px flex-1 bg-paper/10" />
      </div>

      <div className="space-y-10 sm:space-y-14">
        {/* 01 — ABOUT */}
        <PaperSection id="about" index="01" title="About">
          <div className="grid gap-9 md:grid-cols-[1.65fr_1fr]">
            <div className="space-y-4 font-serif text-[1.05rem] leading-relaxed text-ink/85">
              <p>
                I&apos;m a software engineer who spends most of his time thinking about{" "}
                <em className="text-ink">machine learning</em> — how models are trained, where they
                break, and what happens when they meet real people.
              </p>
              <p>
                {site.intro} Most of what I build starts as a sketch on paper and ends up somewhere
                between a tool and a toy. This site is one of those.
              </p>
              <p className="font-hand text-2xl text-ink/60">
                — currently reading: papers I should have read sooner.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[15rem] rotate-2 bg-[#fdf8ec] p-2 pb-7 shadow-[0_16px_36px_-16px_rgba(10,6,3,0.6)]">
              <div className="grid aspect-[4/5] place-items-center bg-[radial-gradient(ellipse_at_30%_20%,#e9d9bb,#cdb489)]">
                <span className="font-display text-5xl text-ink/25">OC</span>
              </div>
              <p className="mt-2 text-center font-hand text-lg text-ink/55">portrait pending</p>
              <span className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-5deg]" />
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-dashed border-ink/20 pt-6 sm:grid-cols-4">
            {site.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-ink/40">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-serif text-[0.95rem] leading-snug text-ink/80">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </PaperSection>

        {/* 02 — WORK */}
        <PaperSection id="work" index="02" title="Work">
          <ul className="space-y-4">
            {site.projects.map((project, i) => (
              <li key={project.slug}>
                <article className="group relative rounded-sm border border-ink/10 bg-white/30 p-5 transition-colors duration-300 hover:border-stamp/35 hover:bg-white/55">
                  <div className="flex items-baseline justify-between gap-4 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-ink/40">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[1.55rem] leading-tight">{project.title}</h3>
                  <p className="mt-1.5 max-w-2xl font-serif leading-relaxed text-ink/70">
                    {project.summary}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-ink/55"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  {project.featured ? (
                    <span className="stamp absolute right-4 top-1/2 hidden -translate-y-1/2 -rotate-6 px-2 py-0.5 font-mono text-[0.5rem] font-bold sm:block">
                      Featured
                    </span>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </PaperSection>

        {/* 03 — WRITING */}
        <PaperSection id="writing" index="03" title="Writing">
          <ul>
            {site.posts.map((post, i) => (
              <li key={post.slug}>
                <article className="group border-b border-dashed border-ink/15 py-4 last:border-0">
                  <div className="flex items-baseline justify-between gap-4 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink/40">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl leading-snug transition-colors group-hover:text-stamp sm:text-2xl">
                    {post.title}
                  </h3>
                  <p className="mt-1 max-w-2xl font-serif text-[0.98rem] leading-relaxed text-ink/65">
                    {post.summary}
                  </p>
                  <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-ink/35">
                    {post.readingTime} read
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </PaperSection>

        {/* 04 — RESUME */}
        <PaperSection id="resume" index="04" title="Resume">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-ink/40">
                Snapshot
              </p>
              <h3 className="mt-2 font-display text-2xl">
                {site.name} — {site.role}
              </h3>
              <p className="mt-2 font-serif leading-relaxed text-ink/70">
                Building web tools and ML experiments. Comfortable across the stack, happiest
                somewhere near a model or a canvas.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink/60"
                  >
                    <span className="text-stamp/70">✳</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-sm border border-ink/15 bg-white/25 p-5">
              <p className="font-hand text-xl text-ink/60">
                one printed copy, slightly coffee-stained.
              </p>
              <div>
                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-sm border border-ink/20 bg-paper-deep/50 px-4 py-3 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-ink/45"
                  title="Resume PDF coming soon"
                >
                  ⤓ Download PDF · soon
                </button>
                <p className="mt-2 text-center font-mono text-[0.5rem] uppercase tracking-[0.18em] text-ink/30">
                  Placeholder
                </p>
              </div>
            </div>
          </div>
        </PaperSection>

        {/* 05 — GALLERY */}
        <PaperSection id="gallery" index="05" title="Gallery">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {site.gallery.map((item, i) => (
              <li key={i}>
                <figure className="group">
                  <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep/70 shadow-[0_10px_24px_-12px_rgba(10,6,3,0.6)]">
                    {item.src ? (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, 300px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="grid h-full place-items-center bg-[linear-gradient(135deg,#e7d7b8,#cdb489_55%,#b89f76)]">
                        <span className="font-mono text-[0.5rem] uppercase tracking-[0.24em] text-ink/35">
                          Placeholder
                        </span>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-hand text-lg text-ink/60">{item.caption}</span>
                    <span className="font-mono text-[0.48rem] uppercase tracking-[0.15em] text-ink/30">
                      {item.meta}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </PaperSection>

        {/* 06 — CONTACT */}
        <PaperSection id="contact" index="06" title="Contact">
          <div className="relative border border-ink/20 bg-[#fbf5e6] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b-2 border-ink/25 pb-2">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-ink/60">
                While you were out
              </span>
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-stamp/70">
                № 0042
              </span>
            </div>

            <dl className="mt-4 grid gap-4 font-serif text-[0.95rem] sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-ink/40">
                  To
                </dt>
                <dd className="mt-1 text-ink/80">Ostine Chen</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-ink/40">
                  From
                </dt>
                <dd className="mt-1 border-b border-dotted border-ink/30 pb-1 text-ink/35">
                  you, hopefully
                </dd>
              </div>
            </dl>

            <p className="mt-5 font-hand text-2xl leading-snug text-ink/60">
              say hello about a project, a job, or a good paper.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="rounded-sm bg-ink px-4 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-paper transition-colors hover:bg-stamp"
              >
                {site.email}
              </a>
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-ink/35">
                placeholder address
              </span>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-dashed border-ink/20 pt-4">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink/55 underline-offset-4 transition-colors hover:text-stamp hover:underline"
                  >
                    {social.label} <span className="text-ink/30">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>

            <span className="stamp absolute -right-2 -top-3 rotate-6 px-2 py-0.5 font-mono text-[0.5rem] font-bold sm:right-4">
              Received
            </span>
          </div>
        </PaperSection>
      </div>

      <footer className="mt-16 flex flex-col items-center gap-2 border-t border-paper/10 pt-6 font-mono text-[0.55rem] uppercase tracking-[0.25em] text-paper/30">
        <span>End of file · {site.name}</span>
        <span>© 2026</span>
      </footer>
    </div>
  );
}

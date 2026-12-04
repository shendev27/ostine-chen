import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/ui/PrintButton";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `${site.name} — ${site.role}. Printable resume.`,
};

export default function ResumePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative min-h-svh bg-[#241a12] px-4 py-8 sm:px-6 print:bg-white print:p-0"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/#resume"
            className="font-mono text-[0.55rem] uppercase tracking-[0.24em] text-paper/55 underline-offset-4 transition-colors hover:text-sun hover:underline"
          >
            ← Back to the file
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[0.5rem] uppercase tracking-[0.2em] text-paper/30 sm:inline">
              one page · warm paper
            </span>
            <PrintButton />
          </div>
        </div>

        <article className="bg-[#fbf6ea] px-7 py-10 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] sm:px-12 sm:py-14 print:bg-white print:px-0 print:py-0 print:shadow-none">
          <header className="border-b-2 border-ink/25 pb-6">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.3em] text-stamp/80">
              Curriculum vitae · 2026
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,3.6rem)] font-semibold leading-none tracking-[-0.02em]">
              {site.name}
            </h1>
            <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink/55">
              {site.role} · AI &amp; Machine Learning
            </p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-serif text-[0.95rem] text-ink/70">
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                {site.email}
              </a>
              {site.socials
                .filter((social) => social.label !== "Email")
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="underline-offset-4 hover:underline"
                  >
                    {social.handle}
                  </a>
                ))}
            </p>
          </header>

          <section className="mt-7">
            <h2 className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-ink/40">
              Summary
            </h2>
            <p className="mt-2 max-w-2xl font-serif text-[1.02rem] leading-relaxed text-ink/80">
              {site.resume.summary}
            </p>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-ink/40">
              Selected projects
            </h2>
            <ul className="mt-3 space-y-4">
              {site.projects.map((project) => (
                <li key={project.slug} className="border-b border-dashed border-ink/15 pb-4 last:border-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-[1.15rem] leading-tight">{project.title}</h3>
                    <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-ink/40">
                      {project.year} · {project.detail?.role ?? "Software"}
                    </span>
                  </div>
                  <p className="mt-1 font-serif text-[0.95rem] leading-relaxed text-ink/70">
                    {project.summary}
                  </p>
                  <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-ink/35">
                    {project.stack.join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-ink/40">
              Skills
            </h2>
            <dl className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {Object.entries(site.skills).map(([group, items]) => (
                <div key={group}>
                  <dt className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-ink/40">
                    {group}
                  </dt>
                  <dd className="mt-1 font-serif text-[0.95rem] leading-relaxed text-ink/75">
                    {items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-ink/40">
              Education
            </h2>
            {site.resume.education.map((entry) => (
              <div key={entry.school} className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-[1.1rem]">{entry.school}</h3>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-ink/40">
                  {entry.year}
                </span>
                <p className="w-full font-serif text-[0.95rem] text-ink/70">
                  {entry.degree} — <span className="italic text-ink/50">{entry.note}</span>
                </p>
              </div>
            ))}
          </section>

          <footer className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-ink/20 pt-4 font-mono text-[0.48rem] uppercase tracking-[0.2em] text-ink/35">
            <span>{site.name} · {site.role}</span>
            <span>Printed from casefile.local · placeholder details</span>
          </footer>
        </article>
      </div>
    </main>
  );
}

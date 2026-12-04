import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailShell } from "@/components/ui/DetailShell";
import { site } from "@/content/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return site.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = site.projects.find((item) => item.slug === slug);

  if (!project) return { title: "Case file not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = site.projects.findIndex((item) => item.slug === slug);
  const project = site.projects[index];

  if (!project) notFound();

  const next = site.projects[(index + 1) % site.projects.length];
  const detail = project.detail;

  return (
    <DetailShell
      kicker={`Work · ${project.year}`}
      title={project.title}
      summary={project.summary}
      meta={[
        { label: "Year", value: project.year },
        { label: "Role", value: detail?.role ?? "Software engineer" },
        { label: "Timeframe", value: detail?.timeframe ?? project.year },
        { label: "Stack", value: project.stack.join(" · ") },
      ]}
      backHref="/#work"
      backLabel="All work"
    >
      <div className="space-y-5 font-serif text-[1.05rem] leading-relaxed text-ink/80">
        {(detail?.body ?? [project.summary]).map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>

      <section className="mt-9 border-t border-ink/15 pt-6">
        <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-ink/40">
          What I took away
        </h2>
        <ul className="mt-4 space-y-2.5">
          {(detail?.highlights ?? [
            "Placeholder notes — the write-up is still being typed.",
          ]).map((highlight) => (
            <li
              key={highlight}
              className="flex gap-3 font-serif text-[1.02rem] leading-relaxed text-ink/80"
            >
              <span aria-hidden className="mt-1 text-stamp/70">
                ✳
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-ink/15 pt-6">
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-ink/55"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4">
          {detail?.links?.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-stamp underline-offset-4 transition-opacity hover:underline"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>

      <nav className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink/20 pt-5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-ink/45">
        <Link href="/#work" className="underline-offset-4 hover:text-stamp hover:underline">
          ← Back to the index
        </Link>
        <Link
          href={`/work/${next.slug}`}
          className="underline-offset-4 hover:text-stamp hover:underline"
        >
          Next: {next.title} →
        </Link>
      </nav>
    </DetailShell>
  );
}

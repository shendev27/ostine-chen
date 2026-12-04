import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

type Meta = { label: string; value: string };

type DetailShellProps = {
  kicker: string;
  title: string;
  summary?: string;
  meta: Meta[];
  backHref: string;
  backLabel: string;
  children: ReactNode;
};

export function DetailShell({
  kicker,
  title,
  summary,
  meta,
  backHref,
  backLabel,
  children,
}: DetailShellProps) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="desk-scene relative min-h-svh overflow-hidden px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="mx-auto max-w-3xl">
        <header className="mb-6 flex items-center justify-between gap-4 font-mono text-[0.55rem] uppercase tracking-[0.24em]">
          <Link
            href={backHref}
            className="text-paper/55 underline-offset-4 transition-colors hover:text-sun hover:underline"
          >
            ← {backLabel}
          </Link>
          <Link
            href="/"
            className="text-sun/80 underline-offset-4 transition-colors hover:text-sun hover:underline"
          >
            {site.name}
          </Link>
        </header>

        <article className="paper-card relative rounded-[2px] px-6 py-9 text-ink sm:px-12 sm:py-12">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.28em] text-stamp/80">
            {kicker}
          </p>

          <h1 className="mt-3 text-balance font-display text-[clamp(2rem,5.5vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.02em]">
            {title}
          </h1>

          {summary ? (
            <p className="mt-4 max-w-2xl font-serif text-[1.1rem] italic leading-relaxed text-ink/65">
              {summary}
            </p>
          ) : null}

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-dashed border-ink/20 py-4 sm:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[0.5rem] uppercase tracking-[0.22em] text-ink/40">
                  {item.label}
                </dt>
                <dd className="mt-1 font-serif text-[0.95rem] leading-snug text-ink/80">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">{children}</div>
        </article>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.52rem] uppercase tracking-[0.24em] text-paper/35">
          <span>Case File № 001 · {site.role}</span>
          <Link href="/" className="underline-offset-4 transition-colors hover:text-sun hover:underline">
            Back to the desk ↗
          </Link>
        </footer>
      </div>
    </main>
  );
}

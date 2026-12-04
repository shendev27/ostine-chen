import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="desk-scene relative grid min-h-svh place-items-center px-5 py-16"
    >
      <div className="paper-card w-full max-w-lg rotate-[-0.3deg] rounded-[2px] px-8 py-10 text-ink sm:px-12">
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-stamp/80">
          404 · misfiled
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,7vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.02em]">
          This page fell
          <br />
          out of the folder.
        </h1>
        <p className="mt-5 font-serif text-[1.05rem] italic leading-relaxed text-ink/65">
          Either it was never written, or it&apos;s somewhere in the stack. The desk is still
          warm, though.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-dashed border-ink/25 pt-5">
          <Link
            href="/"
            className="rounded-sm bg-ink px-4 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-paper transition-colors hover:bg-stamp"
          >
            ← Back to the desk
          </Link>
          <Link
            href="/#work"
            className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-ink/55 underline-offset-4 hover:text-stamp hover:underline"
          >
            See the work
          </Link>
        </div>
      </div>
    </main>
  );
}

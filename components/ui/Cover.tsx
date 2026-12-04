import { site } from "@/content/site";

const index = [
  { n: "01", label: "About" },
  { n: "02", label: "Work" },
  { n: "03", label: "Writing" },
  { n: "04", label: "Resume" },
  { n: "05", label: "Gallery" },
  { n: "06", label: "Contact" },
];

export function Cover() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-20 sm:px-8">
      {/* light shaft */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[38rem] w-[70rem] -translate-x-1/3 rotate-12 bg-[radial-gradient(ellipse_at_center,rgba(255,201,122,0.18),transparent_65%)] blur-2xl"
      />

      <article className="relative w-full max-w-2xl rotate-[-0.4deg]">
        {/* manila tab */}
        <div className="folder-tab absolute -top-7 left-8 z-10 rounded-t-md px-6 py-2 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-ink/80 sm:-top-8 sm:left-10">
          Case File № 001
        </div>

        {/* the paper sheet */}
        <div className="paper-card relative rounded-[2px] px-7 pb-10 pt-12 text-ink sm:px-12 sm:pb-12 sm:pt-14">
          <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.28em] text-ink-soft">
            <span>Portfolio · 2026</span>
            <span>Confidential?</span>
          </div>

          <h1 className="mt-8 font-display text-[clamp(2.9rem,9vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.02em]">
            Ostine
            <br />
            Chen
          </h1>

          <p className="mt-6 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-ink-soft">
            {site.role} · AI &amp; Machine Learning
          </p>

          <p className="text-balance mt-5 max-w-md font-serif text-lg italic leading-relaxed text-ink-soft sm:text-xl">
            {site.tagline}
          </p>

          <div className="mt-9 border-t border-dashed border-ink/20 pt-5">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink-soft sm:grid-cols-3">
              {index.map((item) => (
                <li key={item.n} className="flex items-baseline">
                  <span className="text-stamp/70">{item.n}</span>
                  <span className="leader" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-end justify-between gap-4">
            <p className="font-hand text-xl text-ink/60">the rest of the file is inside</p>
            <span className="stamp -rotate-6 px-3 py-1 font-mono text-[0.6rem] font-bold">
              Open File
            </span>
          </div>
        </div>

        {/* train postcard */}
        <figure
          className="absolute -right-4 top-16 hidden w-56 rotate-[5deg] bg-[#fbf6ea] p-2 pb-8 shadow-[0_18px_40px_-18px_rgba(10,6,3,0.8)] lg:block"
          aria-label="Postcard of a train in the countryside"
        >
          <div
            role="img"
            aria-label="A train crossing open countryside in warm late-afternoon light"
            className="h-32 w-full bg-cover bg-center sepia-[0.15] saturate-[0.9]"
            style={{ backgroundImage: "url('/images/train-in-the-countryside.jpg')" }}
          />
          <figcaption className="mt-2 font-hand text-base text-ink/60">
            somewhere, golden hour
          </figcaption>
          <span className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-4deg]" />
        </figure>
      </article>

      <a
        href="#about"
        className="group relative mt-12 flex flex-col items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.3em] text-paper/45 transition-colors hover:text-sun"
      >
        Open the file
        <span aria-hidden className="text-base motion-safe:animate-bounce">
          ↓
        </span>
      </a>

      <footer className="relative mt-10 font-mono text-[0.55rem] uppercase tracking-[0.3em] text-paper/30">
        © 2026 {site.name}
      </footer>
    </section>
  );
}

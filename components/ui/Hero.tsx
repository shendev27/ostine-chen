"use client";

import { useCallback, useState } from "react";
import { SceneLayer } from "@/components/scene/SceneLayer";
import { site } from "@/content/site";
import { sectionTabs } from "@/lib/sections";

export function Hero() {
  const [open, setOpen] = useState(false);

  const select = useCallback((id: string) => {
    setOpen(true);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 140);
  }, []);

  return (
    <section className="desk-scene relative min-h-svh overflow-hidden">
      {/* text layer */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-5 pt-10 sm:px-8 md:min-h-svh md:justify-center md:py-16">
        <article className="w-full max-w-[27rem] rotate-[-0.4deg]">
          {/* manila tab */}
          <div className="folder-tab absolute -mt-[1.85rem] ml-8 rounded-t-md px-5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink/80">
            Case File № 001
          </div>

          {/* the paper sheet */}
          <div className="paper-card relative rounded-[2px] px-7 pb-9 pt-12 text-ink sm:px-9">
            <div className="flex items-center justify-between font-mono text-[0.56rem] uppercase tracking-[0.28em] text-ink-soft">
              <span>Portfolio · 2026</span>
              <span>Confidential?</span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(2.5rem,7vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.02em]">
              Ostine
              <br />
              Chen
            </h1>

            <p className="mt-5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-ink-soft">
              {site.role} · AI &amp; Machine Learning
            </p>

            <p className="text-balance mt-4 max-w-sm font-serif text-[1.05rem] italic leading-relaxed text-ink-soft">
              {site.tagline}
            </p>

            <div className="mt-7 border-t border-dashed border-ink/20 pt-4">
              <ul className="grid grid-cols-2 gap-x-7 gap-y-1">
                {sectionTabs.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => select(section.id)}
                      className="group flex w-full items-baseline font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-stamp"
                    >
                      <span className="text-stamp/60 transition-colors group-hover:text-stamp">
                        {section.index}
                      </span>
                      <span className="leader" />
                      <span>{section.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex items-end justify-between gap-4">
              <p className="font-hand text-xl text-ink/60">everything&apos;s in the folder</p>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                className="stamp -rotate-6 px-3 py-1 font-mono text-[0.58rem] font-bold transition-opacity hover:opacity-100"
                aria-pressed={open}
              >
                {open ? "Close File" : "Open File"}
              </button>
            </div>
          </div>
        </article>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="#about"
            className="group flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.28em] text-paper/80 transition-colors [text-shadow:0_1px_10px_rgba(0,0,0,0.65)] hover:text-sun"
          >
            Read the file
            <span aria-hidden className="text-sm motion-safe:animate-bounce">
              ↓
            </span>
          </a>
          <span className="hidden font-mono text-[0.52rem] uppercase tracking-[0.22em] text-paper/40 [text-shadow:0_1px_10px_rgba(0,0,0,0.65)] md:inline">
            click the folder · move your cursor
          </span>
        </div>
      </div>

      {/* 3D desk: in flow under the card on mobile, full-bleed behind it on desktop */}
      <div
        aria-hidden
        className="relative h-[46svh] w-full md:absolute md:inset-0 md:h-full"
      >
        <SceneLayer open={open} onToggle={() => setOpen((value) => !value)} onSelect={select} />

        {/* cinematic vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_58%_42%,transparent_30%,rgba(8,5,2,0.62)_100%)]" />

        {/* blend the top edge of the scene on mobile */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#241a12] to-transparent md:hidden" />
      </div>
    </section>
  );
}

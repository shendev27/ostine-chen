"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SceneLayer } from "@/components/scene/SceneLayer";
import { site } from "@/content/site";
import { sectionTabs } from "@/lib/sections";

export function Hero() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [compact, setCompact] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 820px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // keep the 3D folder in sync with whichever section is crossing the viewport
  useEffect(() => {
    const ids = sectionTabs.map((section) => section.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        const target = visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const index = ids.indexOf(target.target.id);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-44% 0px -44% 0px", threshold: [0, 0.1, 0.5, 1] },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const select = useCallback((id: string) => {
    const index = sectionTabs.findIndex((section) => section.id === id);
    if (index >= 0) setActive(index);
    setOpen(true);
    window.history.replaceState(null, "", `#${id}`);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 140);
  }, []);

  // arrive from a deep link / the terminal on another page
  useEffect(() => {
    const hash = window.location.hash.replace(/^#\/?/, "");
    if (hash && sectionTabs.some((section) => section.id === hash)) select(hash);
  }, [select]);

  // the terminal asks the folder to open a section
  useEffect(() => {
    const onOpen = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (id) select(id);
    };
    window.addEventListener("casefile:open", onOpen);
    return () => window.removeEventListener("casefile:open", onOpen);
  }, [select]);

  const jumpTo = useCallback((id: string) => {
    const index = sectionTabs.findIndex((section) => section.id === id);
    if (index >= 0) setActive(index);
  }, []);

  const toggle = useCallback((next: boolean) => {
    setOpen(next);
    const narrow = window.matchMedia("(max-width: 820px)").matches;

    if (!narrow) {
      // the cover card goes inert while the folder is open, so move focus with it
      window.setTimeout(() => {
        (next ? closeRef.current : toggleRef.current)?.focus();
      }, 140);
      return;
    }

    window.setTimeout(() => {
      if (!next) toggleRef.current?.focus();
      document
        .getElementById(next ? "desk" : "hero")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }, []);

  const flip = useCallback((direction: 1 | -1) => {
    setActive((current) =>
      Math.min(sectionTabs.length - 1, Math.max(0, current + direction)),
    );
  }, []);

  // while the file is open: esc closes, arrows flip, 1–6 jump
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "Escape") {
        toggle(false);
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        flip(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        flip(-1);
      } else if (/^[1-6]$/.test(event.key)) {
        jumpTo(sectionTabs[Number(event.key) - 1].id);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, flip, jumpTo, toggle]);

  // keep the hash on the current page while reading
  useEffect(() => {
    if (!open) return;
    const id = sectionTabs[active]?.id;
    if (id) window.history.replaceState(null, "", `#${id}`);
  }, [active, open]);

  return (
    <section id="hero" className="desk-scene relative min-h-svh overflow-hidden">
      {/* text layer */}
      <div
        aria-hidden={open && !compact ? true : undefined}
        inert={open && !compact ? true : undefined}
        className={`relative z-10 mx-auto flex max-w-6xl flex-col px-5 pt-10 transition-opacity duration-700 sm:px-8 md:min-h-svh md:justify-center md:py-16 ${
          open ? "md:pointer-events-none md:opacity-0" : ""
        }`}
      >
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
                {sectionTabs.map((section) => {
                  const isActive = section.id === sectionTabs[active]?.id;
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => select(section.id)}
                        className={`group flex w-full items-baseline font-mono text-[0.62rem] uppercase tracking-[0.16em] transition-colors hover:text-stamp ${
                          isActive ? "text-stamp" : "text-ink-soft"
                        }`}
                        aria-current={isActive ? "true" : undefined}
                      >
                        <span
                          className={`transition-colors ${
                            isActive ? "text-stamp" : "text-stamp/60 group-hover:text-stamp"
                          }`}
                        >
                          {section.index}
                        </span>
                        <span className="leader" />
                        <span>{section.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-7 flex items-end justify-between gap-4">
              <p className="font-hand text-xl text-ink/60">everything&apos;s in the folder</p>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => toggle(!open)}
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
        id="desk"
        aria-hidden
        className="relative h-[46svh] w-full md:absolute md:inset-0 md:h-full"
      >
        <SceneLayer
          open={open}
          active={active}
          onToggle={() => toggle(!open)}
          onTab={jumpTo}
          onFlip={flip}
        />

        {/* cinematic vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_58%_42%,transparent_30%,rgba(8,5,2,0.62)_100%)]" />

        {/* blend the top edge of the scene on mobile */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#241a12] to-transparent md:hidden" />
      </div>

      {/* reader chrome, desktop only */}
      {open ? (
        <button
          type="button"
          onClick={() => toggle(false)}
          className="fixed right-4 top-4 z-40 rounded-full border border-paper/25 bg-[#241a12]/75 px-3 py-2 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-paper/80 backdrop-blur transition-colors hover:border-sun hover:text-sun md:hidden"
        >
          Close ✕
        </button>
      ) : null}

      {open ? (
        <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-8 py-6">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-paper/60 [text-shadow:0_1px_10px_rgba(0,0,0,0.7)]">
              Ostine Chen — Software Engineer
              <span className="text-paper/35"> · Portfolio 2026</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => toggle(false)}
              className="pointer-events-auto rounded-full border border-paper/25 px-4 py-2 font-mono text-[0.55rem] uppercase tracking-[0.22em] text-paper/80 transition-colors hover:border-sun hover:text-sun"
            >
              Close file ✕
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 px-8 py-6 font-mono text-[0.55rem] uppercase tracking-[0.22em] text-paper/45 [text-shadow:0_1px_10px_rgba(0,0,0,0.7)]">
            <span className="text-sun/90">
              {sectionTabs[active].index} / 06 · {sectionTabs[active].label}
            </span>
            <span className="text-paper/40">drag · tabs · scroll</span>
          </div>
        </div>
      ) : null}
    </section>
  );
}

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/content/site";

export function Gallery({ items }: { items: readonly GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setActive(null), []);

  const openAt = useCallback((index: number) => {
    lastFocused.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActive(index);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setActive((current) => {
        if (current === null) return current;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length],
  );

  // return focus to the frame that opened the lightbox
  useEffect(() => {
    if (active !== null) return;
    lastFocused.current?.focus();
    lastFocused.current = null;
  }, [active]);

  useEffect(() => {
    if (active === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        step(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        step(-1);
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const nodes = Array.from(
        dialog.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])'),
      ).filter((node) => node.getClientRects().length > 0);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const item = active === null ? null : items[active];
  const details =
    item &&
    (item.artist ||
      item.date ||
      item.medium ||
      item.dimensions ||
      item.collection ||
      item.description?.length ||
      item.provenance ||
      item.credit);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {items.map((entry, index) => (
          <li key={`${entry.caption ?? "photo"}-${index}`}>
            <button
              type="button"
              onClick={() => openAt(index)}
              className="group block w-full text-left focus-visible:outline-none"
              aria-label={`Open ${entry.caption ?? "photograph"}`}
            >
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep/70 shadow-[0_10px_24px_-12px_rgba(10,6,3,0.6)] transition-shadow group-hover:shadow-[0_18px_34px_-14px_rgba(10,6,3,0.7)]">
                  {entry.src ? (
                    <Image
                      src={entry.src}
                      alt={entry.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 300px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="grid h-full place-items-center bg-[linear-gradient(135deg,#e7d7b8,#cdb489_55%,#b89f76)]">
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.24em] text-ink/35">
                        Photograph pending
                      </span>
                    </div>
                  )}
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/5" />
                </div>
                <figcaption className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="font-hand text-lg text-ink/60">{entry.caption}</span>
                  <span className="font-mono text-[0.48rem] uppercase tracking-[0.15em] text-ink/30">
                    {entry.meta}
                  </span>
                </figcaption>
              </figure>
            </button>
          </li>
        ))}
      </ul>

      {item ? (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[55] flex flex-col bg-[#0a0603]/92 px-4 py-5 backdrop-blur-sm sm:px-8"
          role="dialog"
          aria-modal="true"
          aria-label={item.caption ?? "Photograph"}
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4 font-mono text-[0.55rem] uppercase tracking-[0.24em] text-paper/55">
            <span>
              Gallery · {String((active ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="rounded-full border border-paper/25 px-4 py-2 text-paper/75 transition-colors hover:border-sun hover:text-sun"
            >
              Close ✕
            </button>
          </div>

          <div
            className="flex min-h-0 flex-1 items-center justify-center gap-2 py-4 sm:gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photograph"
              className="mx-1 hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-paper/30 bg-paper/5 text-lg text-paper/80 transition-colors hover:border-sun hover:bg-paper/10 hover:text-sun sm:grid"
            >
              ←
            </button>

            <div className="flex min-h-0 min-w-0 flex-1 flex-col items-center gap-4 overflow-y-auto lg:flex-row lg:justify-center lg:gap-8">
              <figure className="flex w-full min-w-0 max-w-5xl flex-col items-center lg:flex-1">
                {item.src ? (
                  <div className="relative h-[42svh] w-full sm:h-[58svh] lg:h-[68svh]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 1024px"
                      className="object-contain"
                      priority
                    />
                  </div>
                ) : (
                  <div className="grid h-[42svh] w-full max-w-md place-items-center border border-dashed border-paper/20 bg-paper/5 sm:h-[50svh]">
                    <p className="max-w-[16rem] text-center font-hand text-2xl text-paper/45">
                      this photograph hasn&apos;t been taken yet.
                    </p>
                  </div>
                )}

                <figcaption className="mt-3 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 text-center">
                  <span className="font-serif text-lg italic text-paper/80">{item.caption}</span>
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-paper/40">
                    {item.meta}
                  </span>
                </figcaption>
              </figure>

              {details ? (
                <aside className="w-full max-w-md shrink-0 border border-paper/15 bg-paper/[0.04] p-4 text-left sm:p-5 lg:max-h-[68svh] lg:w-72 lg:overflow-y-auto xl:w-80">
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.24em] text-sun/70">
                    From the collection
                  </p>
                  {item.artist ? (
                    <h3 className="mt-2 font-serif text-xl italic text-paper/90">{item.artist}</h3>
                  ) : null}
                  <dl className="mt-3 space-y-2 font-mono text-[0.58rem] leading-relaxed text-paper/55">
                    {item.date ? (
                      <div>
                        <dt className="text-[0.48rem] uppercase tracking-[0.2em] text-paper/35">Date</dt>
                        <dd className="text-paper/75">{item.date}</dd>
                      </div>
                    ) : null}
                    {item.medium ? (
                      <div>
                        <dt className="text-[0.48rem] uppercase tracking-[0.2em] text-paper/35">
                          Medium
                        </dt>
                        <dd className="text-paper/75">
                          {item.medium}
                          {item.dimensions ? ` · ${item.dimensions}` : null}
                        </dd>
                      </div>
                    ) : null}
                    {item.collection ? (
                      <div>
                        <dt className="text-[0.48rem] uppercase tracking-[0.2em] text-paper/35">
                          Collection
                        </dt>
                        <dd className="text-paper/75">{item.collection}</dd>
                      </div>
                    ) : null}
                  </dl>
                  {item.description?.length ? (
                    <div className="mt-4 space-y-2 font-serif text-[0.82rem] leading-relaxed text-paper/65">
                      {item.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}
                  {item.provenance ? (
                    <p className="mt-4 border-t border-paper/10 pt-3 font-serif text-[0.76rem] leading-relaxed text-paper/45">
                      {item.provenance}
                    </p>
                  ) : null}
                  {item.credit ? (
                    <p className="mt-3 font-mono text-[0.46rem] leading-relaxed uppercase tracking-[0.12em] text-paper/30">
                      {item.credit}
                    </p>
                  ) : null}
                </aside>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photograph"
              className="mx-1 hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-paper/30 bg-paper/5 text-lg text-paper/80 transition-colors hover:border-sun hover:bg-paper/10 hover:text-sun sm:grid"
            >
              →
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-paper/35">
            <button
              type="button"
              onClick={() => step(-1)}
              className="underline-offset-4 hover:text-sun hover:underline sm:hidden"
            >
              ← Prev
            </button>
            <span>esc to close · arrows to browse</span>
            <button
              type="button"
              onClick={() => step(1)}
              className="underline-offset-4 hover:text-sun hover:underline sm:hidden"
            >
              Next →
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

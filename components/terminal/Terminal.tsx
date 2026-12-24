"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { complete, run, FASTFETCH_INFO, FEDORA_ART, type OutputLine } from "./commands";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Entry = {
  id: number;
  cwd: string;
  command: string;
  lines: OutputLine[];
  /** How many output lines have been revealed so far. */
  visible: number;
};

// felt timing: a short beat after Enter, then lines trickle in one by one
const OUTPUT_DELAY = 180;
const LINE_DELAY = 28;
const MAX_REVEAL_MS = 900;

const INTRO: OutputLine[] = [
  { kind: "accent", text: "Fedora Linux 43 (Workstation)" },
  { kind: "dim", text: "A second way into the same folder." },
  { kind: "out", text: "Type `help` to get your bearings. `open work` jumps the file." },
];

const TONE: Record<OutputLine["kind"], string> = {
  out: "text-paper/85",
  error: "text-[#e6907e]",
  dim: "text-paper/40",
  accent: "text-sun",
  fetch: "text-paper/85",
};

/** Fedora logo and system info: side by side on desktop, stacked on narrow screens. */
function Fastfetch() {
  return (
    <div className="flex flex-col gap-3 py-1 sm:flex-row sm:items-start sm:gap-6">
      <pre className="shrink-0 whitespace-pre font-mono text-[0.5rem] leading-[1.35] text-paper/70 sm:text-[0.68rem]">
        {FEDORA_ART.join("\n")}
      </pre>
      <div className="min-w-0 font-mono text-[0.62rem] leading-[1.55] text-paper/85 sm:text-[0.7rem]">
        {FASTFETCH_INFO.map((line, i) => (
          <p key={i} className="whitespace-pre-wrap break-words">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

function OutputLines({ lines }: { lines: OutputLine[] }) {
  return (
    <>
      {lines.map((line, i) =>
        line.kind === "fetch" ? (
          <Fastfetch key={i} />
        ) : (
          <p key={i} className={`${TONE[line.kind]} whitespace-pre-wrap break-words`}>
            {line.text || "\u00a0"}
          </p>
        ),
      )}
    </>
  );
}

const promptFor = (cwd: string) => (cwd ? `~/${cwd}` : "~");

export function Terminal() {
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histPos, setHistPos] = useState<number | null>(null);
  const [maximized, setMaximized] = useState(false);

  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const lastFocused = useRef<HTMLElement | null>(null);
  const revealTimers = useRef<Set<number>>(new Set());

  const clearRevealTimers = useCallback(() => {
    revealTimers.current.forEach((id) => window.clearTimeout(id));
    revealTimers.current.clear();
  }, []);

  const schedule = useCallback((delay: number, action: () => void) => {
    const id = window.setTimeout(() => {
      revealTimers.current.delete(id);
      action();
    }, delay);
    revealTimers.current.add(id);
  }, []);

  useEffect(() => clearRevealTimers, [clearRevealTimers]);

  const focusInput = useCallback(() => {
    window.setTimeout(() => inputRef.current?.focus(), 30);
  }, []);

  // yellow: minimize to the launcher pill, keeping the session intact
  const minimizeShell = useCallback(() => {
    setMaximized(false);
    setOpen(false);
  }, []);

  // red: close the window and drop the session, like quitting a terminal
  const closeShell = useCallback(() => {
    clearRevealTimers();
    setEntries([]);
    setHistory([]);
    setCwd("");
    setInput("");
    setHistPos(null);
    minimizeShell();
  }, [clearRevealTimers, minimizeShell]);

  const openShell = useCallback(() => {
    lastFocused.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(true);
    focusInput();
  }, [focusInput]);

  // the tag nav and other chrome can request the shell by dispatching an event
  useEffect(() => {
    window.addEventListener("terminal:open", openShell);
    return () => window.removeEventListener("terminal:open", openShell);
  }, [openShell]);

  // hand focus back to whatever opened the shell, and stop the page scrolling behind it
  useEffect(() => {
    if (open) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }

    if (lastFocused.current) {
      lastFocused.current.focus();
      lastFocused.current = null;
    }
  }, [open]);

  // open with ~ / backtick anywhere, close with escape
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (event.key === "Escape" && open) {
        minimizeShell();
        return;
      }

      if ((event.key === "`" || event.key === "~") && !open && !typing) {
        event.preventDefault();
        openShell();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, openShell, minimizeShell]);

  // keep the newest output in view
  useEffect(() => {
    if (!open) return;
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [entries, open]);

  const execute = useCallback(
    (raw: string) => {
      const command = raw.trim();
      if (!command) return;

      const result = run(command, { cwd, history });

      if (result.clear) {
        clearRevealTimers();
        setEntries([]);
        setHistory((current) => [...current, command]);
        setInput("");
        setHistPos(null);
        return;
      }

      const id = nextId.current++;
      const lines = result.lines;
      const replay = !reducedMotion && lines.length > 0;

      setEntries((current) => [
        ...current,
        {
          id,
          cwd,
          command,
          lines,
          visible: replay ? 0 : lines.length,
        },
      ]);
      setHistory((current) => [...current, command]);
      setCwd(result.cwd ?? cwd);
      setInput("");
      setHistPos(null);

      if (replay) {
        const step =
          lines.length > 1
            ? Math.min(LINE_DELAY, MAX_REVEAL_MS / (lines.length - 1))
            : LINE_DELAY;
        lines.forEach((_, index) => {
          schedule(OUTPUT_DELAY + index * step, () => {
            setEntries((current) =>
              current.map((entry) =>
                entry.id === id
                  ? { ...entry, visible: Math.max(entry.visible, index + 1) }
                  : entry,
              ),
            );
          });
        });
      }

      if (result.navigate) {
        const target = result.navigate;
        if (window.location.pathname === "/") {
          window.dispatchEvent(new CustomEvent<string>("casefile:open", { detail: target }));
        } else {
          router.push(`/#${target}`);
        }
        window.setTimeout(() => minimizeShell(), 320);
      }

      if (result.href) {
        const target = result.href;
        window.setTimeout(() => {
          minimizeShell();
          router.push(target);
        }, 300);
      }

      if (result.close) {
        window.setTimeout(() => minimizeShell(), 380);
      }
    },
    [cwd, history, router, minimizeShell, reducedMotion, clearRevealTimers, schedule],
  );

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      execute(input);
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const match = complete(input, cwd);
      if (match) {
        setInput(match);
        setHistPos(null);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const next = histPos === null ? history.length - 1 : Math.max(0, histPos - 1);
      setHistPos(next);
      setInput(history[next]);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (histPos === null) return;
      const next = histPos + 1;
      if (next >= history.length) {
        setHistPos(null);
        setInput("");
      } else {
        setHistPos(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openShell}
        className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-paper/20 bg-[#1b120b]/85 px-4 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-paper/70 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur transition-colors hover:border-sun hover:text-sun print:hidden"
        aria-label="Open terminal"
        aria-haspopup="dialog"
      >
        <span aria-hidden className="text-sun">
          ❯_
        </span>
        terminal
        <kbd className="ml-1 hidden rounded border border-paper/20 px-1.5 py-0.5 text-[0.5rem] text-paper/40 sm:inline">
          ~
        </kbd>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-stretch justify-center bg-[#0a0603]/70 backdrop-blur-[3px] print:hidden sm:items-center sm:p-6"
          onClick={minimizeShell}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio terminal"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key !== "Tab") return;
              const nodes = Array.from(
                event.currentTarget.querySelectorAll<HTMLElement>(
                  'button, input, [href], [tabindex]:not([tabindex="-1"])',
                ),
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
            }}
            className={`terminal-in relative flex h-full w-full flex-col overflow-hidden border border-paper/15 bg-[#140e09]/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] sm:rounded-md ${
              maximized ? "sm:h-full sm:max-w-none sm:rounded-none" : "sm:h-[min(38rem,86svh)] sm:max-w-4xl"
            }`}
          >
            {/* title bar */}
            <div className="group/title flex items-center gap-3 border-b border-paper/10 bg-[#1d150e] px-4 py-2.5">
              <span className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={closeShell}
                  aria-label="Close terminal"
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#b23a2e] leading-none text-[#2b130e] transition-colors hover:bg-[#d24a3a]"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 8 8"
                    className="h-[6px] w-[6px] opacity-0 transition-opacity group-hover/title:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  >
                    <path d="M2.3 2.3 5.7 5.7M5.7 2.3 2.3 5.7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={minimizeShell}
                  aria-label="Minimize terminal"
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#c99a4b] leading-none text-[#2b1d0a] transition-colors hover:bg-[#e0b45c]"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 8 8"
                    className="h-[6px] w-[6px] opacity-0 transition-opacity group-hover/title:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  >
                    <path d="M2.3 4h3.4" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setMaximized((current) => !current)}
                  aria-label={maximized ? "Restore terminal" : "Maximize terminal"}
                  aria-pressed={maximized}
                  className="grid h-3 w-3 place-items-center rounded-full bg-[#7d8f5a] leading-none text-[#151c0c] transition-colors hover:bg-[#94a86c]"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 8 8"
                    className="h-[6px] w-[6px] opacity-0 transition-opacity group-hover/title:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {maximized ? (
                      <>
                        <path d="M2.1 2.1 3.9 3.9M2.1 3.9V2.1h1.8" />
                        <path d="M5.9 5.9 4.1 4.1M5.9 4.1v1.8H4.1" />
                      </>
                    ) : (
                      <>
                        <path d="M4.6 3.4 5.9 2.1M4.6 2.1h1.3v1.3" />
                        <path d="M3.4 4.6 2.1 5.9M3.4 5.9H2.1V4.6" />
                      </>
                    )}
                  </svg>
                </button>
              </span>
              <span className="flex-1 truncate text-center font-mono text-[0.58rem] uppercase tracking-[0.22em] text-paper/45">
                chendev@fedora — {promptFor(cwd)}
              </span>
              <span aria-hidden className="w-[3.25rem]" />
            </div>

            {/* output */}
            <div
              ref={scrollRef}
              className="terminal-scroll flex-1 overflow-y-auto px-4 py-4 font-mono text-[0.72rem] leading-[1.7] sm:px-6 sm:text-[0.78rem]"
            >
              <div className="space-y-1">
                {INTRO.map((line, i) => (
                  <p key={i} className={`${TONE[line.kind]} whitespace-pre-wrap`}>
                    {line.text}
                  </p>
                ))}
              </div>

              {entries.map((entry) => (
                <div key={entry.id} className="mt-3">
                  <p className="flex flex-wrap items-baseline gap-x-2 text-paper/45">
                    <span className="text-sun/90">chendev@fedora</span>
                    <span className="text-stamp">{promptFor(entry.cwd)}</span>
                    <span className="text-paper/30">$</span>
                    <span className="text-paper/80">{entry.command}</span>
                  </p>
                  {entry.visible > 0 ? (
                    <div className="mt-0.5 space-y-0.5">
                      <OutputLines lines={entry.lines.slice(0, entry.visible)} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            {/* prompt */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                execute(input);
              }}
              className="flex items-baseline gap-2 border-t border-paper/10 bg-[#191108] px-4 py-3 font-mono text-[0.78rem] sm:px-6"
            >
              <span className="text-sun/90">chendev@fedora</span>
              <span className="text-stamp">{promptFor(cwd)}</span>
              <span className="text-paper/30">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
                className="terminal-input min-w-0 flex-1 bg-transparent text-paper caret-sun outline-none placeholder:text-paper/25"
                placeholder="try `help`"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                aria-label="Terminal command"
              />
            </form>

            {/* quick commands */}
            <div className="hidden gap-2 border-t border-paper/10 bg-[#140e09] px-6 pb-3 pt-2 sm:flex">
              {["help", "ls", "open work", "whoami", "fastfetch"].map((command) => (
                <button
                  key={command}
                  type="button"
                  onClick={() => {
                    execute(command);
                    focusInput();
                  }}
                  className="rounded-full border border-paper/10 px-2.5 py-1 font-mono text-[0.55rem] text-paper/40 transition-colors hover:border-sun/50 hover:text-sun"
                >
                  {command}
                </button>
              ))}
            </div>

            {/* scanlines */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0px,rgba(255,255,255,0.025)_1px,transparent_1px,transparent_3px)]"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

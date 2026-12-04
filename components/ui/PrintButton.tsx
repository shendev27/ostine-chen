"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-sm border border-paper/25 bg-paper/10 px-4 py-2 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-paper/80 backdrop-blur transition-colors hover:border-sun hover:text-sun print:hidden"
    >
      ⤓ Save as PDF
    </button>
  );
}

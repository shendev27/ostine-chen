import type { ReactNode } from "react";

type PaperSectionProps = {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function PaperSection({
  id,
  index,
  title,
  children,
  className = "",
}: PaperSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-20 ${className}`}>
      <div className="paper-card relative rounded-[2px] px-6 py-8 text-ink sm:px-10 sm:py-10">
        <header className="mb-7 flex items-baseline gap-4 border-b border-ink/15 pb-4">
          <span className="font-mono text-[0.62rem] tracking-[0.2em] text-stamp/80">{index}</span>
          <h2
            id={`${id}-title`}
            className="font-display text-[1.75rem] leading-none tracking-[-0.01em] sm:text-3xl"
          >
            {title}
          </h2>
          <span className="leader" />
        </header>
        {children}
      </div>
    </section>
  );
}

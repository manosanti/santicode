import type { ReactNode } from "react";

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`text-[clamp(32px,4vw,48px)] font-semibold leading-[1.05] tracking-[-0.03em] ${className}`}
    >
      {children}
    </h2>
  );
}

/** Opens in a new tab: visible ↗ plus a screen-reader hint. */
export function ExternalMark({ label }: { label: string }) {
  return (
    <>
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> ({label})</span>
    </>
  );
}

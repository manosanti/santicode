import type { ReactNode } from "react";

/** Page gutter + max width, shared by every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="px-[clamp(20px,5vw,72px)]">
      <div className={`mx-auto max-w-[1296px] ${className}`}>{children}</div>
    </div>
  );
}

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`text-[clamp(42px,5.6vw,80px)] font-semibold leading-[.95] tracking-[-0.038em] ${className}`}
    >
      {children}
    </h2>
  );
}

/** Vertical space above a section. */
export const SECTION = "pt-[clamp(88px,10vw,150px)]";

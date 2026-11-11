import type { CSSProperties } from "react";

/** `mask-image` with the -webkit- prefix Safari still needs. */
export function mask(value: string): CSSProperties {
  return { maskImage: value, WebkitMaskImage: value };
}

/**
 * Decorative layer inside a card (glows, dot grids). The card needs
 * `relative isolate overflow-hidden` so this sits behind its content.
 */
export function Decor({ style }: { style: CSSProperties }) {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={style} />;
}

/**
 * Full-bleed section background (soft glow + pattern), 100vw wide and centered
 * on the section. The page root clips horizontal overflow.
 */
export function Backdrop({ style, className = "-top-[60px] -bottom-[60px]" }: { style: CSSProperties; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 ${className}`}
      style={style}
    />
  );
}

/** Dot grid used on most cards: `rgba(...)` dots every `size` px. */
export function dots(color: string, size: number): CSSProperties {
  return {
    backgroundImage: `radial-gradient(${color} 1px, transparent 1.2px)`,
    backgroundSize: `${size}px ${size}px`,
  };
}

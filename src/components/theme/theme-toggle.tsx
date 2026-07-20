"use client";

import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      title="Tema"
      aria-label="Toggle theme"
      className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-[10px] border border-line bg-surface"
    >
      <span
        className="h-[17px] w-[17px] rounded-full border-[1.5px] border-ink"
        style={{
          background: "linear-gradient(90deg, var(--ink) 50%, transparent 50%)",
        }}
      />
    </button>
  );
}

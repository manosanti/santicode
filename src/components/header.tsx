"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n";
import { Button } from "./ui/button";

interface HeaderProps {
  dictionary: Dictionary;
}

export function Header({ dictionary }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 ${
        scrolled
          ? "glass-strong shadow-lg w-[min(90vw,800px)]"
          : "glass w-[min(92vw,860px)]"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 bg-foreground/90 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">C</span>
        </div>
        <span className="text-sm font-semibold tracking-widest uppercase">
          Cozydiadora
        </span>
      </div>

      <Button size="sm">{dictionary.header.bookCall}</Button>
    </header>
  );
}

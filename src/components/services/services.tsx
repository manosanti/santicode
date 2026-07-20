"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n";

interface ServicesProps {
  dictionary: Dictionary;
}

export function Services({ dictionary }: ServicesProps) {
  const { services } = dictionary;
  const [active, setActive] = useState(0);
  const current = services.items[active];

  return (
    <section id="services" className="scroll-mt-[88px] py-[62px]">
      <h2 className="max-w-[20ch] text-[clamp(28px,3.4vw,42px)] font-extrabold tracking-[-0.025em]">
        {services.title}
      </h2>
      <p className="mt-3.5 max-w-[52ch] text-[17px] text-muted">
        {services.subtitle}
      </p>

      <div className="mt-10 grid items-start gap-[22px] lg:grid-cols-[0.85fr_1.15fr]">
        {/* Selector list */}
        <div className="flex flex-col gap-2.5">
          {services.items.map((s, i) => {
            const isActive = i === active;
            return (
              <button
                key={s.num}
                onClick={() => setActive(i)}
                className={`flex cursor-pointer items-center gap-3.5 rounded-[14px] border px-5 py-[18px] text-left transition-all duration-300 ease-out hover:border-accent ${
                  isActive
                    ? "border-accent bg-accent-soft"
                    : "border-line bg-surface"
                }`}
              >
                <span
                  className={`font-mono text-[13px] ${
                    isActive ? "text-accent" : "text-faint"
                  }`}
                >
                  {s.num}
                </span>
                <span
                  className={`text-[17px] font-bold ${
                    isActive ? "text-ink" : "text-muted"
                  }`}
                >
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail panel — keyed by active so it re-runs the blur-in on switch */}
        <div className="min-h-[280px] rounded-[20px] border border-line bg-surface px-9 py-[38px] shadow-soft">
          <div key={active} style={{ animation: "var(--animate-blur-in)" }}>
            <div className="mb-[22px] inline-flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-accent-soft font-mono text-[17px] font-medium text-accent">
              {current.num}
            </div>
            <h3 className="mb-3.5 text-[26px] font-extrabold tracking-[-0.02em]">
              {current.title}
            </h3>
            <p className="mb-[22px] text-[16px] leading-[1.65] text-muted">
              {current.detail}
            </p>
            <div className="inline-flex items-center gap-[9px] rounded-[10px] bg-accent-soft px-[15px] py-2.5 text-[14px] font-semibold text-accent-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {current.deliver}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

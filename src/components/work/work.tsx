"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Dictionary } from "@/i18n";

interface WorkProps {
  dictionary: Dictionary;
}

export function Work({ dictionary }: WorkProps) {
  const { work } = dictionary;
  const projects = work.projects;
  const count = projects.length;
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <section id="work" className="scroll-mt-[88px] py-[62px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[clamp(28px,3.4vw,42px)] font-extrabold tracking-[-0.025em]">
          {work.title}
        </h2>
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 text-[14px] font-bold text-accent-ink"
        >
          {work.cta}
          <ChevronRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>

      <div className="relative mt-[38px]">
        <div className="overflow-hidden rounded-[20px]">
          <div
            className="flex"
            style={{
              transition: "transform .55s cubic-bezier(.4,0,.2,1)",
              transform: `translateX(-${index * (100 / count)}%)`,
              width: `${count * 100}%`,
            }}
          >
            {projects.map((p) => (
              <div key={p.name} className="shrink-0 basis-full p-0.5">
                <a
                  href="#contact"
                  className="grid overflow-hidden rounded-[18px] border border-line bg-surface text-inherit shadow-soft transition-all duration-300 ease-out hover:border-accent hover:shadow-hover md:grid-cols-[1.05fr_1fr]"
                >
                  <div
                    className="flex aspect-[16/10] items-end p-[18px]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(135deg,var(--chip) 0 15px,var(--line) 15px 30px)",
                    }}
                  >
                    <span className="rounded-md bg-page px-2.5 py-[5px] font-mono text-[11.5px] text-faint">
                      {p.shot}
                    </span>
                  </div>
                  <div className="flex flex-col justify-center px-[34px] py-9">
                    <div className="mb-3 font-mono text-[12px] text-faint">
                      {p.year}
                    </div>
                    <h3 className="mb-[11px] text-2xl font-extrabold tracking-[-0.02em]">
                      {p.name}
                    </h3>
                    <p className="mb-5 text-[15px] leading-[1.6] text-muted">
                      {p.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[7px] bg-chip px-3 py-1.5 font-mono text-[11.5px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-[9px]">
            {projects.map((p, i) => (
              <button
                key={p.name}
                onClick={() => setIndex(i)}
                aria-label={`Go to project ${i + 1}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ease-out ${
                  i === index ? "w-[26px] bg-accent" : "w-2 bg-line"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2.5">
            <button
              onClick={prev}
              title="Anterior"
              aria-label="Previous project"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              title="Próximo"
              aria-label="Next project"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Globe, Lock } from "lucide-react";
import type { CaseStudy } from "@/content/cases";
import { TECH_ICONS } from "@/content/icons";
import { GitHubIcon } from "@/components/icons/brand";
import { Decor, dots, mask } from "@/components/ui/decor";
import { ExternalMark, SectionTitle } from "@/components/ui/section-title";

export interface CaseSlide extends CaseStudy {
  meta: string;
  title: string;
  desc: string;
  imageAlt: string;
}

interface Labels {
  prev: string;
  next: string;
  caseStudy: string;
  site: string;
  github: string;
  private: string;
  stack: string;
  external: string;
}

const GAP = 16;
const ARROW_BUTTON =
  "flex size-12 cursor-pointer items-center justify-center rounded-full border border-line bg-surface transition-[background-color,border-color,transform,opacity] duration-200 enabled:hover:scale-[1.06] enabled:hover:border-accent enabled:hover:bg-accent disabled:cursor-default disabled:opacity-40";
const LINK_PILL =
  "flex items-center gap-[7px] rounded-full bg-accent-wash px-4 py-2.5 text-[15px] font-medium text-accent-deep transition-[background-color,transform] duration-500 ease-out-soft hover:-translate-y-px hover:bg-accent-wash-strong";

interface CasesCarouselProps {
  title: string;
  note: string;
  slides: CaseSlide[];
  labels: Labels;
}

/** Horizontal scroll-snap carousel: arrows, "01 / 04" counter, swipe/trackpad. */
export function CasesCarousel({ title, note, slides, labels }: CasesCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const last = slides.length - 1;

  const slideWidth = (track: HTMLDivElement) =>
    (track.firstElementChild?.getBoundingClientRect().width ?? track.clientWidth) + GAP;

  const go = (delta: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: delta * slideWidth(track), behavior: reduce ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.min(last, Math.round(track.scrollLeft / slideWidth(track)));
    if (next !== index) setIndex(next);
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle>{title}</SectionTitle>
        <div className="flex items-center gap-4">
          <span aria-live="polite" className="text-[15px] text-muted tabular-nums">
            {pad(index + 1)} / {pad(slides.length)}
          </span>
          <button type="button" aria-label={labels.prev} disabled={index <= 0} onClick={() => go(-1)} className={ARROW_BUTTON}>
            <ChevronLeft size={18} strokeWidth={2.4} aria-hidden="true" />
          </button>
          <button type="button" aria-label={labels.next} disabled={index >= last} onClick={() => go(1)} className={ARROW_BUTTON}>
            <ChevronRight size={18} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="mt-2.5 text-sm text-faint">{note}</p>

      <div
        ref={trackRef}
        onScroll={onScroll}
        role="region"
        aria-label={title}
        tabIndex={0}
        className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <article
            key={slide.slug}
            aria-label={`${pad(i + 1)} / ${pad(slides.length)}`}
            className="grid flex-[0_0_min(100%,88%)] snap-start grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] overflow-hidden rounded-[32px] bg-surface"
          >
            <div
              className={`relative isolate flex min-h-[clamp(260px,32vw,440px)] items-center justify-center ${slide.tint}`}
            >
              <Decor style={{ background: "radial-gradient(40% 70% at 50% 55%, rgba(255,255,255,.7), rgba(255,255,255,0) 70%)" }} />
              <Decor style={{ ...dots("rgba(23,24,26,.07)", 18), ...mask("linear-gradient(0deg, #000 0%, transparent 50%)") }} />
              <Image
                src={slide.icon}
                alt={slide.imageAlt}
                width={220}
                height={220}
                className="aspect-square w-[42%] max-w-[220px] drop-shadow-[0_20px_26px_rgba(0,0,0,.14)]"
              />
            </div>

            <div className="flex flex-col p-[clamp(28px,3.5vw,48px)]">
              <p className="text-sm text-faint">{slide.meta}</p>
              <h3 className="mt-2 text-[clamp(28px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.03em]">
                {slide.href ? (
                  <a href={slide.href} className="transition-colors hover:text-accent-ink">
                    {slide.title}
                  </a>
                ) : (
                  slide.title
                )}
              </h3>
              <p className="mt-3.5 max-w-[46ch] text-[17px] leading-[1.6] text-muted">{slide.desc}</p>
              <ul aria-label={labels.stack} className="mt-[18px] flex flex-wrap gap-1.5">
                {slide.stack.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-1.5 rounded-full bg-chip px-[11px] py-1.5 text-[13px] font-medium text-ink-soft"
                  >
                    {TECH_ICONS[tech] && <Image src={TECH_ICONS[tech]} alt="" width={15} height={15} />}
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-[22px]">
                {slide.href && (
                  <a
                    href={slide.href}
                    className="rounded-full bg-accent px-[18px] py-[11px] text-[15px] font-semibold transition-[background-color,transform] duration-500 ease-out-soft hover:-translate-y-px hover:bg-accent-strong"
                  >
                    {labels.caseStudy}
                  </a>
                )}
                {slide.site && (
                  <a href={slide.site} target="_blank" rel="noopener noreferrer" className={LINK_PILL}>
                    <Globe size={15} strokeWidth={2} aria-hidden="true" />
                    {labels.site}
                    <ExternalMark label={labels.external} />
                  </a>
                )}
                {slide.github && (
                  <a href={slide.github} target="_blank" rel="noopener noreferrer" className={LINK_PILL}>
                    <GitHubIcon size={15} />
                    {labels.github}
                    <ExternalMark label={labels.external} />
                  </a>
                )}
                {!slide.site && !slide.github && (
                  <span className="flex items-center gap-1.5 px-1.5 py-2.5 text-sm text-faint">
                    <Lock size={14} strokeWidth={2} aria-hidden="true" />
                    {labels.private}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

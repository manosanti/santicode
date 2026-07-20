import { Fragment } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { Dictionary } from "@/i18n";

interface HeroProps {
  dictionary: Dictionary;
}

const BLOB = "42% 58% 63% 37% / 45% 42% 58% 55%";

export function Hero({ dictionary }: HeroProps) {
  const { hero, stats } = dictionary;

  return (
    <section className="animate-fade-up pt-28 pb-[60px]">
      <div className="grid items-center gap-11 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-ok-line bg-ok-soft px-[13px] py-1.5 text-[12px] font-semibold tracking-[0.04em] text-ok-ink">
            <span
              className="h-[7px] w-[7px] rounded-full bg-ok"
              style={{ animation: "var(--animate-pulse-ring)" }}
            />
            {hero.available}
          </div>

          <h1 className="max-w-[14ch] text-[clamp(36px,4.6vw,58px)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            {hero.title}
          </h1>

          <p className="mt-[22px] max-w-[50ch] text-[clamp(16px,1.6vw,19px)] leading-[1.55] text-muted">
            {hero.subtitle}
          </p>

          <div className="mt-[34px] flex flex-wrap gap-[13px]">
            <a
              href="#contact"
              className="rounded-xl bg-accent px-[26px] py-[15px] text-[15px] font-bold text-white shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-hover"
            >
              {hero.cta1}
            </a>
            <a
              href="#work"
              className="rounded-xl border border-line bg-surface px-[26px] py-[15px] text-[15px] font-bold text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent"
            >
              {hero.cta2}
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative flex h-[440px] items-center justify-center">
          <div
            className="absolute z-0 h-[360px] w-[360px] opacity-90"
            style={{
              borderRadius: BLOB,
              transform: "translate(26px, 22px) rotate(-6deg)",
              background:
                "linear-gradient(135deg, var(--accent-2), var(--accent) 55%, #7c3aed)",
            }}
          />
          <div className="absolute right-[30px] top-10 z-[1] h-[15px] w-[15px] rounded-full bg-accent-2" />
          <div className="absolute bottom-14 left-[22px] z-[1] h-[10px] w-[10px] rounded-full bg-accent" />

          <div
            className="relative z-[2] h-[340px] w-[340px] overflow-hidden bg-chip shadow-hover"
            style={{ borderRadius: BLOB }}
          >
            <Image
              src="/images/linkedin.png"
              alt={hero.photoAlt}
              fill
              sizes="340px"
              priority
              className="object-cover"
            />
          </div>

          <div className="absolute -left-2.5 bottom-6 z-[3] flex items-center gap-3 rounded-[14px] border border-line bg-surface px-[17px] py-[13px] shadow-hover">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#2f8f52]"
              style={{ animation: "var(--animate-pulse-ring)" }}
            />
            <div>
              <div className="text-[13.5px] font-bold text-ink">
                {hero.cardTitle}
              </div>
              <div className="mt-0.5 text-[11px] text-faint">
                {hero.cardSub}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-[52px] flex flex-wrap gap-[14px]">
        {stats.map((st) => (
          <div
            key={st.big}
            className="min-w-[180px] flex-1 rounded-2xl border border-line bg-surface px-6 py-[22px] shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-hover"
          >
            <div className="flex items-center gap-1.5 text-2xl font-extrabold tracking-[-0.02em]">
              {st.big.split("→").map((part, i, parts) => (
                <Fragment key={i}>
                  {part.trim()}
                  {i < parts.length - 1 && (
                    <ChevronRight size={22} className="shrink-0 text-accent" />
                  )}
                </Fragment>
              ))}
            </div>
            <div className="mt-[5px] text-[12px] text-faint">
              {st.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

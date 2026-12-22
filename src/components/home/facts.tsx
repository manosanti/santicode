import type { ReactNode } from "react";
import { CakeSlice, Hammer, KeyRound, Smartphone, Stethoscope } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { FACTS, type FactId } from "@/content/home";

/** Four facts overlapping the bottom edge of the hero, each with its own drawing. */
export function Facts() {
  return (
    <section aria-label="Em resumo" className="relative z-10 -mt-[84px]">
      <Container>
        <ul className="grid grid-cols-2 gap-3.5 min-[900px]:grid-cols-4">
          {FACTS.map(({ id, title, note }) => {
            const { art, card, muted } = LOOKS[id];
            return (
              <li
                key={id}
                className={`fact flex flex-col rounded-[22px] p-[clamp(18px,1.9vw,28px)] ${card}`}
              >
                <svg
                  viewBox="0 0 240 112"
                  preserveAspectRatio="xMinYMid meet"
                  aria-hidden="true"
                  className="block h-auto w-full max-w-[264px] overflow-visible"
                >
                  {art}
                </svg>
                <strong className="mt-[clamp(20px,2vw,30px)] whitespace-nowrap text-[clamp(25px,3vw,44px)] font-semibold leading-none tracking-[-0.035em]">
                  {title}
                </strong>
                <span className={`mt-2.5 ${muted}`}>{note}</span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

const APPS = [
  { icon: Hammer, dark: true, tilt: -9 },
  { icon: Stethoscope, dark: false, tilt: 4 },
  { icon: Smartphone, dark: true, tilt: -4 },
  { icon: CakeSlice, dark: false, tilt: 8 },
];

/** The four systems, fanned out. */
const systems = APPS.map(({ icon: Icon, dark, tilt }, i) => {
  const x = 6 + i * 54;
  return (
    <g key={x} className="fact-app">
      <g transform={`rotate(${tilt} ${x + 33} 56)`}>
        <rect
          x={x}
          y="22"
          width="68"
          height="68"
          rx="19"
          strokeWidth="4"
          className={`stroke-accent ${dark ? "fill-ink" : "fill-surface"}`}
        />
        <Icon x={x + 17} y={39} size={34} className={dark ? "text-accent" : "text-ink"} />
      </g>
    </g>
  );
});

/** A message and the reply being typed. */
const reply = (
  <>
    <path
      d="M20 4H128a16 16 0 0 1 16 16V32a16 16 0 0 1-16 16H22L4 58V20A16 16 0 0 1 20 4Z"
      className="fill-line-soft"
    />
    <path d="M24 20H118M24 33H84" strokeWidth="6" strokeLinecap="round" className="stroke-[#a9a598]" />
    <path
      d="M106 56H218a16 16 0 0 1 16 16V110L216 100H106a16 16 0 0 1-16-16V72a16 16 0 0 1 16-16Z"
      className="fill-accent"
    />
    {[138, 162, 186].map((cx) => (
      <circle key={cx} cx={cx} cy="78" r="6.5" className="fact-dot fill-ink" />
    ))}
  </>
);

/** Three work weeks, each ending with a new version. */
const weeks = [0, 1, 2].map((week) => {
  const y = 4 + week * 36;
  return (
    <g key={week}>
      {[0, 1, 2, 3].map((day) => (
        <rect key={day} x={2 + day * 46} y={y} width="38" height="28" rx="8" className="fill-line-soft" />
      ))}
      <g className="fact-check">
        <rect x="186" y={y} width="38" height="28" rx="8" className="fill-accent" />
        <path
          d={`M198 ${y + 14.5}l5 5 9.5-10`}
          fill="none"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-ink"
        />
      </g>
    </g>
  );
});

/** A code window and its key. */
const ownership = (
  <>
    <rect x="2" y="6" width="164" height="100" rx="15" className="fill-ink" />
    <g className="fill-[#5a5b60]">
      <circle cx="19" cy="22" r="4" />
      <circle cx="32" cy="22" r="4" />
      <circle cx="45" cy="22" r="4" />
    </g>
    <path d="M20 45H62M20 63H92M20 81H52" strokeWidth="7" strokeLinecap="round" className="stroke-[#5a5b60]" />
    <path d="M78 45H104" strokeWidth="7" strokeLinecap="round" className="stroke-accent" />
    <g className="fact-key">
      <KeyRound x={122} y={8} size={98} strokeWidth={4.4} className="text-coal" />
      <KeyRound x={122} y={8} size={98} strokeWidth={2.2} className="text-accent" />
    </g>
  </>
);

const LOOKS: Record<FactId, { art: ReactNode; card: string; muted: string }> = {
  systems: { art: systems, card: "bg-accent text-ink", muted: "" },
  reply: { art: reply, card: "bg-surface text-ink", muted: "text-muted" },
  weekly: { art: weeks, card: "bg-surface text-ink", muted: "text-muted" },
  ownership: { art: ownership, card: "bg-coal text-page", muted: "text-[#d3d4cc]" },
};

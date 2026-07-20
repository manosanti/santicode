import type { Dictionary } from "@/i18n";

interface AboutProps {
  dictionary: Dictionary;
}

export function About({ dictionary }: AboutProps) {
  const { about } = dictionary;

  return (
    <section
      id="about"
      className="grid scroll-mt-[88px] items-start gap-14 pt-9 pb-[62px] md:grid-cols-2"
    >
      <div>
        <p className="mb-[18px] font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-accent-ink">
          {about.label}
        </p>
        <h2 className="text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.15] tracking-[-0.025em]">
          {about.title}
        </h2>
        <p className="mt-5 text-[16px] leading-[1.65] text-muted">
          {about.body}
        </p>
      </div>

      <div className="flex flex-col gap-3.5 pt-1.5">
        {about.diffs.map((d) => (
          <div
            key={d.n}
            className="flex items-start gap-[15px] rounded-[14px] border border-line bg-surface px-[22px] py-5 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-hover"
          >
            <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-lg bg-accent-soft text-[13px] font-extrabold text-accent">
              {d.n}
            </div>
            <p className="text-[15px] leading-[1.55] text-ink">{d.t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

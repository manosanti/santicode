import type { Dictionary } from "@/i18n";
import { SectionTitle } from "@/components/ui/section-title";

export function Process({ dictionary }: { dictionary: Dictionary }) {
  const { process } = dictionary;

  return (
    <section id="processo" className="scroll-mt-20 pt-[clamp(80px,10vw,128px)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle className="max-w-[20ch]">{process.title}</SectionTitle>
        <p className="max-w-[40ch] text-[17px] leading-[1.55] text-muted">{process.subtitle}</p>
      </div>
      <ol className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-4">
        {process.steps.map((step, i) => (
          <li key={step.title} className="lift flex flex-col gap-3.5 rounded-3xl bg-surface px-6 pt-[26px] pb-7">
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-full bg-accent text-base font-semibold tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="rounded-full bg-chip px-[11px] py-1.5 text-[13px] font-medium text-muted">{step.when}</span>
            </div>
            <h3 className="mt-1.5 text-[21px] font-semibold tracking-[-0.015em]">{step.title}</h3>
            <p className="text-[15.5px] leading-[1.55] text-muted">{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

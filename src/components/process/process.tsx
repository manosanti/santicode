import type { Dictionary } from "@/i18n";

interface ProcessProps {
  dictionary: Dictionary;
}

export function Process({ dictionary }: ProcessProps) {
  const { process } = dictionary;

  return (
    <section className="pt-9 pb-[62px]">
      <h2 className="max-w-[18ch] text-[clamp(28px,3.4vw,42px)] font-extrabold tracking-[-0.025em]">
        {process.title}
      </h2>
      <div className="mt-10 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((st) => (
          <div
            key={st.num}
            className="rounded-2xl border border-line bg-surface px-[22px] py-[26px] shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-hover"
          >
            <div className="mb-4 font-mono text-[13px] font-medium text-accent">
              {st.num}
            </div>
            <h3 className="mb-2 text-[17px] font-bold">{st.title}</h3>
            <p className="text-[14px] leading-[1.55] text-muted">{st.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

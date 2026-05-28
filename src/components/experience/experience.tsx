import type { Dictionary } from "@/i18n";
import { Button } from "../ui/button";

interface ExperienceProps {
  dictionary: Dictionary;
}

export function Experience({ dictionary }: ExperienceProps) {
  const { items } = dictionary.experience;

  return (
    <section className="px-8 lg:px-16 py-12 lg:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Title card */}
        <div className="glass-card rounded-2xl p-8 flex flex-col justify-between gap-6 min-h-[160px]">
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight max-w-[280px]">
            {dictionary.experience.title}
          </h2>
          <div>
            <Button size="sm">{dictionary.experience.cta}</Button>
          </div>
        </div>

        {/* Experience cards */}
        {items.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="glass-card rounded-2xl p-8 flex flex-col justify-between gap-4 min-h-[160px]"
          >
            <span className="text-xl font-semibold text-foreground/40">
              {item.company}
            </span>
            <div>
              <p className="text-sm font-semibold">{item.role}</p>
              <p className="text-sm text-foreground/40 mt-1">{item.period}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

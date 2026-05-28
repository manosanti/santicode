import type { Dictionary } from "@/i18n";
import { ServiceCard } from "./service-card";

interface ServicesProps {
  dictionary: Dictionary;
}

const cardMeta: { iconColor: "purple" | "teal"; iconLetter: string }[] = [
  { iconColor: "purple", iconLetter: "U" },
  { iconColor: "teal", iconLetter: "D" },
  { iconColor: "teal", iconLetter: "G" },
  { iconColor: "purple", iconLetter: "T" },
];

export function Services({ dictionary }: ServicesProps) {
  return (
    <section className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16 px-8 lg:px-16 py-12 lg:py-16">
      {/* Title */}
      <h2 className="text-4xl lg:text-5xl font-bold leading-tight max-w-[260px] shrink-0">
        {dictionary.services.title}
      </h2>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {dictionary.services.items.map((item, i) => (
          <ServiceCard
            key={item.number}
            title={item.title}
            description={item.description}
            number={item.number}
            iconColor={cardMeta[i].iconColor}
            iconLetter={cardMeta[i].iconLetter}
          />
        ))}
      </div>
    </section>
  );
}

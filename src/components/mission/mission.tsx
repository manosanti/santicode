import type { Dictionary } from "@/i18n";

const brands = ["Jeep", "amazon", "bitcoin", "HubSpot", "stripe", "Google"];

interface MissionProps {
  dictionary: Dictionary;
}

export function Mission({ dictionary }: MissionProps) {
  return (
    <section className="px-8 lg:px-16 pb-12">
      {/* Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-teal-500 to-teal-600 p-8 lg:p-12 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]" />
        <p className="relative text-2xl lg:text-4xl font-bold text-white leading-snug max-w-4xl">
          {dictionary.mission.text}
        </p>
      </div>

      {/* Brand logos */}
      <div className="flex flex-wrap items-center gap-6 lg:gap-10 mt-6 px-2">
        {brands.map((brand) => (
          <span
            key={brand}
            className="text-sm lg:text-base font-semibold text-foreground/40 tracking-wide"
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
}

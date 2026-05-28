import type { Dictionary } from "@/i18n";

interface BrandsCardProps {
  dictionary: Dictionary;
}

export function BrandsCard({ dictionary }: BrandsCardProps) {
  return (
    <div className="glass-accent rounded-2xl p-5 flex flex-col justify-between min-h-[120px]">
      <div>
        <p className="text-sm font-medium text-foreground/70">
          {dictionary.hero.brandsTitle}
        </p>
        <p className="text-sm font-medium text-foreground/70">
          {dictionary.hero.brandsSubtitle}
        </p>
      </div>

      <div className="flex items-center gap-4 mt-3">
        <span className="text-xs font-bold tracking-wider uppercase text-foreground/50">
          Squarespace
        </span>
        <span className="text-xs font-bold tracking-wider text-foreground/50">
          asana
        </span>
        <span className="text-xs font-bold tracking-wider text-foreground/50">
          attentive
        </span>
      </div>
    </div>
  );
}

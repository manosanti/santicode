import type { Dictionary } from "@/i18n";

interface ProfileCardProps {
  dictionary: Dictionary;
}

export function ProfileCard({ dictionary }: ProfileCardProps) {
  return (
    <div className="glass-card rounded-2xl p-4 flex flex-col gap-3 min-w-[220px]">
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold text-base">{dictionary.hero.name}</h3>
        <p className="text-xs text-foreground/50">{dictionary.hero.location}</p>
      </div>

      {/* Project thumbnails */}
      <div className="flex gap-2">
        <div className="w-16 h-12 bg-white/40 rounded-lg border border-white/30" />
        <div className="w-16 h-12 bg-white/40 rounded-lg border border-white/30" />
      </div>

      {/* Framer Expert badge */}
      <div className="flex items-center gap-2 bg-white/40 rounded-lg px-3 py-2 border border-white/20">
        <div className="w-4 h-4 bg-foreground/90 rounded-sm flex items-center justify-center">
          <span className="text-white text-[8px] font-bold">F</span>
        </div>
        <span className="text-xs font-semibold tracking-wide">
          {dictionary.hero.framerExpert}
        </span>
      </div>

      {/* Hourly rate */}
      <div className="px-3">
        <span className="text-sm font-semibold text-emerald-600">
          {dictionary.hero.hourlyRate}
        </span>
      </div>
    </div>
  );
}

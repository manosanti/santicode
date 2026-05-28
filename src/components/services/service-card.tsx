interface ServiceCardProps {
  title: string;
  description: string;
  number: string;
  iconColor: "purple" | "teal";
  iconLetter: string;
}

const iconColors = {
  purple: "bg-purple-500/80",
  teal: "bg-teal-500/80",
};

export function ServiceCard({
  title,
  description,
  number,
  iconColor,
  iconLetter,
}: ServiceCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4 hover:scale-[1.02] transition-all duration-300">
      <div className="flex items-start gap-3">
        <div
          className={`w-10 h-10 ${iconColors[iconColor]} rounded-xl flex items-center justify-center shrink-0 shadow-sm`}
        >
          <span className="text-white text-sm font-bold">{iconLetter}</span>
        </div>
        <p className="text-xs text-foreground/55 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex items-end justify-between">
        <h3 className="text-base font-semibold">{title}</h3>
        <span className="text-sm text-foreground/30 font-medium">{number}</span>
      </div>
    </div>
  );
}

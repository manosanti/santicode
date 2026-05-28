interface ProjectCardProps {
  title: string;
  year: string;
  tags: string[];
  image: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  year,
  tags,
  image,
  featured = false,
}: ProjectCardProps) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden hover:scale-[1.01] transition-all duration-300 cursor-pointer group">
      {/* Image */}
      <div
        className={`w-full overflow-hidden bg-white/30 ${
          featured ? "h-[340px] lg:h-[420px]" : "h-[220px] lg:h-[280px]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold tracking-wide">{title}</h3>
          <span className="text-sm text-foreground/40">{year}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium border border-foreground/10 text-teal-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export interface Tech {
  name: string;
  slug: string;
  color: string;
}

export function TechBadge({ name, slug, color }: Tech) {
  return (
    <div
      className="flex cursor-default items-center gap-2.5 rounded-full py-[7px] pl-2 pr-4 transition-all duration-300 ease-out hover:-translate-y-[3px] hover:shadow-soft"
      style={{
        background: `${color}18`,
        border: `1px solid ${color}40`,
      }}
    >
      <span
        className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full"
        style={{ background: `${color}22` }}
      >
        {slug ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://cdn.simpleicons.org/${slug}/${color.slice(1)}`}
            alt={name}
            width={17}
            height={17}
            className="block h-[17px] w-[17px]"
          />
        ) : (
          <span
            className="h-3 w-3 rounded-full"
            style={{ background: color }}
          />
        )}
      </span>
      <span
        className="text-[13.5px] font-bold tracking-[-0.005em]"
        style={{ color }}
      >
        {name}
      </span>
    </div>
  );
}

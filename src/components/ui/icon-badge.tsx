import type { LucideIcon } from "lucide-react";

const SIZES = {
  sm: { box: "size-[34px] rounded-[10px]", icon: 18 },
  md: { box: "size-[42px] rounded-xl", icon: 22 },
  xl: { box: "size-16 rounded-[20px]", icon: 28 },
  lg: { box: "size-[46px] rounded-2xl min-[900px]:size-14", icon: 28 },
} as const;

/** Lucide icon on a yellow tile. Decorative. */
export function IconBadge({
  icon: Icon,
  size,
  className = "",
}: {
  icon: LucideIcon;
  size: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-accent text-ink ${SIZES[size].box} ${className}`}
    >
      <Icon size={SIZES[size].icon} strokeWidth={2.1} aria-hidden="true" />
    </span>
  );
}

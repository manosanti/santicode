import type { Dictionary } from "@/i18n";
import { TechBadge, type Tech } from "./tech-badge";

interface StackProps {
  dictionary: Dictionary;
}

const TECHS: Tech[] = [
  { name: "Angular", slug: "angular", color: "#DD0031" },
  { name: "React", slug: "react", color: "#149ECA" },
  { name: "TypeScript", slug: "typescript", color: "#3178C6" },
  { name: "Docker", slug: "docker", color: "#2496ED" },
  { name: "PostgreSQL", slug: "postgresql", color: "#4169E1" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "#06B6D4" },
  { name: "REST APIs", slug: "", color: "#2f8f52" },
  { name: "TDD", slug: "", color: "#8b5cf6" },
];

export function Stack({ dictionary }: StackProps) {
  return (
    <section className="pt-[18px] pb-[62px]">
      <div className="rounded-[20px] border border-line bg-surface px-9 py-8 shadow-soft">
        <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.08em] text-accent-ink">
          {dictionary.stack.label}
        </p>
        <div className="flex flex-wrap gap-3">
          {TECHS.map((tech) => (
            <TechBadge key={tech.name} {...tech} />
          ))}
        </div>
      </div>
    </section>
  );
}

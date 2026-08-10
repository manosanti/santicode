import type { Dictionary } from "@/i18n";
import { TechBadge, type Tech } from "./tech-badge";

interface StackProps {
  dictionary: Dictionary;
}

type GroupKey = keyof Dictionary["stack"]["groups"];

const GROUPS: { key: GroupKey; techs: Tech[] }[] = [
  {
    key: "frontend",
    techs: [
      { name: "Angular", slug: "angular", color: "#DD0031" },
      { name: "React", slug: "react", color: "#149ECA" },
      { name: "Vite", slug: "vite", color: "#646CFF" },
      { name: "TypeScript", slug: "typescript", color: "#3178C6" },
      { name: "JavaScript", slug: "javascript", color: "#CA8A04" },
      { name: "Tailwind CSS", slug: "tailwindcss", color: "#06B6D4" },
    ],
  },
  {
    key: "backend",
    techs: [
      { name: "PHP", slug: "php", color: "#777BB4" },
      { name: "WordPress", slug: "wordpress", color: "#3858E9" },
      { name: "PostgreSQL", slug: "postgresql", color: "#4169E1" },
      { name: "MySQL", slug: "mysql", color: "#00758F" },
      { name: "Supabase", slug: "supabase", color: "#3ECF8E" },
      { name: "REST APIs", slug: "", color: "#2f8f52" },
      { name: "Swagger", slug: "swagger", color: "#85EA2D" },
      { name: "Azure OCR", slug: "microsoftazure", color: "#0078D4" },
      { name: "Postman", slug: "postman", color: "#FF6C37" },
      { name: "Insomnia", slug: "insomnia", color: "#4000BF" },
    ],
  },
  {
    key: "infra",
    techs: [
      { name: "AWS", slug: "", color: "#FF9900" },
      { name: "Azure AKS", slug: "kubernetes", color: "#326CE5" },
      { name: "Docker", slug: "docker", color: "#2496ED" },
      { name: "Linux / Ubuntu", slug: "ubuntu", color: "#E95420" },
    ],
  },
  {
    key: "design",
    techs: [
      { name: "Figma", slug: "figma", color: "#F24E1E" },
      { name: "Adobe XD", slug: "adobexd", color: "#FF61F6" },
      { name: "Lovable", slug: "", color: "#F97362" },
      { name: "Claude Design", slug: "claude", color: "#D97757" },
    ],
  },
];

export function Stack({ dictionary }: StackProps) {
  return (
    <section className="pt-[18px] pb-[62px]">
      <div className="rounded-[20px] border border-line bg-surface px-9 py-8 shadow-soft">
        <p className="mb-6 text-[12px] font-medium uppercase tracking-[0.08em] text-accent-ink">
          {dictionary.stack.label}
        </p>
        <div className="flex flex-col gap-6">
          {GROUPS.map((group) => (
            <div key={group.key}>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                {dictionary.stack.groups[group.key]}
              </p>
              <div className="flex flex-wrap gap-3">
                {group.techs.map((tech) => (
                  <TechBadge key={tech.name} {...tech} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

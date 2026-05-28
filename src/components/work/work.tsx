import type { Dictionary } from "@/i18n";
import { Button } from "../ui/button";
import { ProjectCard } from "./project-card";

interface WorkProps {
  dictionary: Dictionary;
}

export function Work({ dictionary }: WorkProps) {
  const featured = dictionary.work.projects.find((p) => p.featured);
  const grid = dictionary.work.projects.filter((p) => !p.featured);

  return (
    <section className="px-8 lg:px-16 py-12 lg:py-16">
      {/* Row 1: title left (same width as services title) + featured right */}
      <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16">
        <div className="flex flex-col gap-4 max-w-[260px] shrink-0">
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
            {dictionary.work.title}
          </h2>
          <Button size="sm">{dictionary.work.seeAll}</Button>
        </div>

        {featured && (
          <div className="w-full">
            <ProjectCard
              title={featured.title}
              year={featured.year}
              tags={featured.tags}
              image={featured.image}
              featured
            />
          </div>
        )}
      </div>

      {/* Row 2: grid 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {grid.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            year={project.year}
            tags={project.tags}
            image={project.image}
          />
        ))}
      </div>
    </section>
  );
}

import type { Dictionary } from "@/i18n";
import { CASES } from "@/content/cases";
import { Backdrop, mask } from "@/components/ui/decor";
import { CasesCarousel } from "./cases-carousel";

/** #trabalhos: joins case data (content/cases.ts) with its copy. */
export function Work({ dictionary }: { dictionary: Dictionary }) {
  const { work, external } = dictionary;

  const slides = CASES.map((item) => {
    const copy = work.items[item.slug];
    return { ...item, ...copy, imageAlt: work.imageAlt.replace("{title}", copy.title) };
  });

  return (
    <section id="trabalhos" className="relative isolate scroll-mt-20 pt-[clamp(80px,10vw,128px)]">
      <Backdrop
        style={{
          background:
            "radial-gradient(min(680px,60vw) 520px at 98% 25%, rgba(190,170,245,.24), transparent 70%), radial-gradient(min(520px,50vw) 420px at 10% 85%, rgba(147,184,247,.16), transparent 70%), repeating-radial-gradient(circle at 92% 8%, rgba(23,24,26,.055) 0 1px, transparent 1.5px 38px)",
          ...mask("radial-gradient(ellipse 60% 55% at 85% 20%, #000 0%, transparent 80%)"),
        }}
      />
      <CasesCarousel
        title={work.title}
        note={work.note}
        slides={slides}
        labels={{
          prev: work.prev,
          next: work.next,
          caseStudy: work.caseStudy,
          site: work.site,
          github: work.github,
          private: work.private,
          stack: work.stack,
          external,
        }}
      />
    </section>
  );
}

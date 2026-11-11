import { Link2 } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { getTimeline } from "@/content/timeline";
import { SOCIALS } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand";
import { Backdrop, mask } from "@/components/ui/decor";
import { SectionTitle } from "@/components/ui/section-title";
import { TimelineTabs } from "./timeline-tabs";

const CROSSES =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30'%3E%3Cpath d='M15 11v8M11 15h8' stroke='%2317181a' stroke-opacity='.16' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E\") 0 0 / 30px 30px";

const BADGE =
  "flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-medium text-white transition-[background-color,transform] duration-400 ease-out-soft hover:-translate-y-px";

/** #experiencia: heading + profile badges, then the tabbed timeline. */
export function Experience({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  const { experience, external } = dictionary;

  return (
    <section
      id="experiencia"
      className="relative isolate grid scroll-mt-20 grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-x-[clamp(40px,6vw,96px)] gap-y-8 pt-[clamp(80px,10vw,128px)]"
    >
      <Backdrop
        style={{
          background: `radial-gradient(min(620px,56vw) 460px at 96% 55%, rgba(147,184,247,.22), transparent 70%), ${CROSSES}`,
          ...mask("radial-gradient(ellipse 50% 70% at 80% 50%, #000 0%, transparent 75%)"),
        }}
      />
      <div>
        <SectionTitle>{experience.title}</SectionTitle>
        <div className="mt-[22px] flex flex-wrap gap-2.5">
          <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className={`${BADGE} bg-[#0a66c2] hover:bg-[#004182]`}>
            <LinkedInIcon size={16} />
            {experience.linkedin}
            <Link2 size={14} strokeWidth={2.2} aria-hidden="true" />
            <span className="sr-only"> ({external})</span>
          </a>
          <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className={`${BADGE} bg-[#181717] hover:bg-[#3a3a3a]`}>
            <GitHubIcon size={16} />
            {experience.github}
            <Link2 size={14} strokeWidth={2.2} aria-hidden="true" />
            <span className="sr-only"> ({external})</span>
          </a>
        </div>
      </div>
      <TimelineTabs
        groups={getTimeline(locale)}
        labels={{
          tabsLabel: experience.tabsLabel,
          tabs: experience.tabs,
          kinds: experience.kinds,
          viewCertificate: experience.viewCertificate,
          external,
        }}
      />
    </section>
  );
}

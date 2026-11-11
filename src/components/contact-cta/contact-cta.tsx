import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { ICONS } from "@/content/icons";
import { SOCIALS } from "@/lib/site";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons/brand";
import { ExternalMark } from "@/components/ui/section-title";

const OUTLINE =
  "flex items-center gap-2 rounded-full border border-[#44463f] px-[26px] py-4 text-base font-medium text-page transition-colors hover:border-page";

/** Final call to action on ink. */
export function ContactCta({ dictionary }: { dictionary: Dictionary }) {
  const { cta, external } = dictionary;

  return (
    <section
      className="relative isolate mt-[clamp(80px,10vw,128px)] flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[32px] p-[clamp(40px,6vw,72px)] text-page"
      style={{
        background: "#17181a radial-gradient(45% 90% at 100% 100%, rgba(200,245,58,.16), rgba(200,245,58,0) 70%)",
      }}
    >
      <div className="flex items-center gap-5">
        <Image src={ICONS.speechBalloon} alt="" width={72} height={72} className="shrink-0" />
        <div>
          <h2 className="text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.08] tracking-[-0.03em]">{cta.title}</h2>
          <p className="mt-2 text-[17px] text-[#b9bbb2]">{cta.subtitle}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href={SOCIALS.whatsapp}
          className="flex items-center gap-2 rounded-full bg-accent px-[26px] py-4 text-base font-semibold text-ink transition-colors hover:bg-[#dcff6e]"
        >
          <WhatsAppIcon size={18} />
          {SOCIALS.phone}
        </a>
        <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className={OUTLINE}>
          <LinkedInIcon size={16} />
          {cta.linkedin}
          <ExternalMark label={external} />
        </a>
        <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className={OUTLINE}>
          <GitHubIcon size={16} />
          {cta.github}
          <ExternalMark label={external} />
        </a>
      </div>
    </section>
  );
}

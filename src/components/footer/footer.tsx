import type { Dictionary } from "@/i18n";
import { SOCIALS } from "@/lib/site";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons/brand";
import { Backdrop, mask } from "@/components/ui/decor";

const ICON_LINK =
  "lift flex size-10 items-center justify-center rounded-full bg-surface transition-colors hover:bg-accent";

export function Footer({ dictionary }: { dictionary: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate flex flex-wrap justify-between gap-3 pt-8 pb-10 text-sm text-faint">
      <Backdrop
        className="-top-[260px] bottom-0"
        style={{
          background:
            "radial-gradient(min(700px,60vw) 360px at 50% 100%, rgba(200,245,58,.2), transparent 70%), radial-gradient(rgba(23,24,26,.08) 1px, transparent 1.3px) 0 0 / 14px 14px",
          ...mask("linear-gradient(0deg, #000 0%, transparent 100%)"),
        }}
      />
      <p className="self-center">{dictionary.footer.copyright.replace("{year}", String(year))}</p>
      <div className="flex gap-2 text-ink">
        <a href={SOCIALS.whatsapp} aria-label="WhatsApp" className={ICON_LINK}>
          <WhatsAppIcon size={18} />
        </a>
        <a href={SOCIALS.linkedin} aria-label="LinkedIn" className={ICON_LINK}>
          <LinkedInIcon size={18} />
        </a>
        <a href={SOCIALS.github} aria-label="GitHub" className={ICON_LINK}>
          <GitHubIcon size={18} />
        </a>
      </div>
    </footer>
  );
}

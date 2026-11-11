import type { Dictionary, Locale } from "@/i18n";
import { SOCIALS } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons/brand";
import { LangSwitch } from "./lang-switch";

interface NavProps {
  dictionary: Dictionary;
  locale: Locale;
}

export function Nav({ dictionary, locale }: NavProps) {
  const { nav } = dictionary;
  const links = [
    { href: "#trabalhos", label: nav.work },
    { href: "#servicos", label: nav.services },
    { href: "#processo", label: nav.process },
    { href: "#experiencia", label: nav.experience },
  ];

  return (
    <header className="sticky top-0 z-10 bg-page/90 backdrop-blur-[10px]">
      <nav className="flex items-center justify-between gap-4 px-[clamp(20px,4.5vw,56px)] py-[18px] text-[15px]">
        <a
          href="#topo"
          className="whitespace-nowrap font-semibold tracking-[-0.01em] transition-colors hover:text-accent-ink"
        >
          {nav.brand}
        </a>
        <div className="flex items-center gap-7 max-[760px]:gap-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted transition-colors hover:text-accent-ink max-[760px]:hidden"
            >
              {link.label}
            </a>
          ))}
          <LangSwitch locale={locale} label={nav.language} />
          <a
            href={SOCIALS.whatsapp}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-[18px] py-2.5 font-medium text-page transition-colors hover:bg-[#33352f]"
          >
            <WhatsAppIcon size={16} />
            {nav.whatsapp}
          </a>
        </div>
      </nav>
    </header>
  );
}

import type { Dictionary, Locale } from "@/i18n";
import { LangSwitch } from "./lang-switch";
import { ThemeToggle } from "./theme/theme-toggle";

interface HeaderProps {
  dictionary: Dictionary;
  locale: Locale;
}

export function Header({ dictionary, locale }: HeaderProps) {
  const { brand, nav } = dictionary;

  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between border-b border-line py-[22px] backdrop-blur-[12px]"
      style={{ background: "color-mix(in srgb, var(--bg) 82%, transparent)" }}
    >
      <div className="flex items-center gap-[11px]">
        <div className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-accent text-[15px] font-extrabold text-white">
          {brand.initials}
        </div>
        <span className="text-[15px] font-bold tracking-[-0.01em]">
          {brand.name}
        </span>
      </div>

      <nav className="flex items-center gap-[22px]">
        <a
          href="#services"
          className="hidden text-[14.5px] font-semibold text-muted hover:text-accent-ink sm:inline"
        >
          {nav.services}
        </a>
        <a
          href="#work"
          className="hidden text-[14.5px] font-semibold text-muted hover:text-accent-ink sm:inline"
        >
          {nav.work}
        </a>
        <a
          href="#about"
          className="hidden text-[14.5px] font-semibold text-muted hover:text-accent-ink sm:inline"
        >
          {nav.about}
        </a>

        <LangSwitch locale={locale} />
        <ThemeToggle />

        <a
          href="#contact"
          className="rounded-[10px] bg-ink px-[17px] py-2.5 text-[14px] font-bold text-page hover:opacity-90"
        >
          {nav.cta}
        </a>
      </nav>
    </header>
  );
}

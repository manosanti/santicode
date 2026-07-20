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
    <header className="liquid-glass fixed left-1/2 top-4 z-50 flex w-[min(94vw,1140px)] -translate-x-1/2 items-center justify-between rounded-full py-2.5 pl-5 pr-3">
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
          className="rounded-full bg-accent px-[18px] py-2.5 text-[14px] font-bold text-white shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-hover"
        >
          {nav.cta}
        </a>
      </nav>
    </header>
  );
}

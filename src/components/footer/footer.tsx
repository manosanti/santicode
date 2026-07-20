import type { Dictionary } from "@/i18n";
import { SOCIALS } from "@/lib/site";

interface FooterProps {
  dictionary: Dictionary;
}

const LINKS = [
  { label: "LinkedIn", href: SOCIALS.linkedin },
  { label: "GitHub", href: SOCIALS.github },
  { label: "Email", href: `mailto:${SOCIALS.email}` },
].filter((l) => l.href && l.href !== "mailto:");

export function Footer({ dictionary }: FooterProps) {
  const { brand, footer } = dictionary;

  return (
    <footer className="mt-[30px] flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 pb-12">
      <span className="text-[14px] text-faint">
        © 2026 {brand.name} — {footer.role}
      </span>
      <div className="flex gap-5">
        {LINKS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="text-[13px] text-muted hover:text-accent-ink"
          >
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

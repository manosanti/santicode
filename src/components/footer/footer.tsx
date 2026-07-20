import type { Dictionary } from "@/i18n";

interface FooterProps {
  dictionary: Dictionary;
}

const SOCIALS = [
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "Behance", href: "#" },
];

export function Footer({ dictionary }: FooterProps) {
  const { brand, footer } = dictionary;

  return (
    <footer className="mt-[30px] flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 pb-12">
      <span className="text-[14px] text-faint">
        © 2026 {brand.name} — {footer.role}
      </span>
      <div className="flex gap-5">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            className="font-mono text-[13px] text-muted hover:text-accent-ink"
          >
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

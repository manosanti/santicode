import type { Dictionary } from "@/i18n";
import { Button } from "../ui/button";

interface FooterProps {
  dictionary: Dictionary;
}

export function Footer({ dictionary }: FooterProps) {
  return (
    <footer className="flex items-center justify-between px-8 lg:px-16 py-6">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 bg-foreground/90 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">C</span>
        </div>
        <span className="text-xs font-semibold tracking-widest uppercase">
          {dictionary.footer.brand}
        </span>
      </div>

      <span className="text-sm text-foreground/40">
        {dictionary.footer.copyright}
      </span>

      <Button size="sm">{dictionary.footer.cta}</Button>
    </footer>
  );
}

"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLocale } from "@/i18n/actions";
import type { Locale } from "@/i18n";

const OPTIONS: { code: Locale; label: string }[] = [
  { code: "pt-BR", label: "PT" },
  { code: "en", label: "EN" },
];

export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const select = (code: Locale) => {
    if (code === locale) return;
    startTransition(async () => {
      await setLocale(code);
      router.refresh();
    });
  };

  return (
    <div role="group" aria-label={label} className="flex gap-0.5 rounded-full bg-track p-[3px] text-[13px] font-medium">
      {OPTIONS.map(({ code, label: short }) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            disabled={isPending}
            onClick={() => select(code)}
            className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
              active ? "bg-surface text-ink" : "text-faint hover:text-ink"
            }`}
          >
            {short}
          </button>
        );
      })}
    </div>
  );
}

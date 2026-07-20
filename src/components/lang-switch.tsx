"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLocale } from "@/i18n/actions";
import type { Locale } from "@/i18n";

interface LangSwitchProps {
  locale: Locale;
}

const options: { code: Locale; label: string }[] = [
  { code: "pt-BR", label: "PT" },
  { code: "en", label: "EN" },
];

export function LangSwitch({ locale }: LangSwitchProps) {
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
    <div className="flex h-9 items-center gap-0.5 rounded-full border border-line bg-chip p-1">
      {options.map(({ code, label }) => {
        const active = code === locale;
        return (
          <button
            key={code}
            onClick={() => select(code)}
            disabled={isPending}
            className={`cursor-pointer rounded-full px-3 py-1 text-[12.5px] font-bold transition-all duration-200 ${
              active
                ? "bg-surface text-ink shadow-soft"
                : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

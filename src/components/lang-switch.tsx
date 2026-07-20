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
    <div className="flex items-center gap-0.5 rounded-[9px] bg-chip p-[3px]">
      {options.map(({ code, label }) => {
        const active = code === locale;
        return (
          <button
            key={code}
            onClick={() => select(code)}
            disabled={isPending}
            className={`cursor-pointer rounded-[7px] px-[11px] py-1.5 font-mono text-[12.5px] font-bold transition-colors ${
              active ? "bg-ink text-page" : "bg-transparent text-faint"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

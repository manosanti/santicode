import type { Metadata } from "next";
import { getLocale } from "@/i18n";
import { getResume } from "@/content/resume";
import { buildPageMetadata } from "@/lib/site";
import { Resume } from "@/components/resume/resume";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = getResume(locale);
  return buildPageMetadata(locale, { path: "/curriculo", ...meta });
}

export default async function CurriculoPage() {
  const locale = await getLocale();

  return (
    <div lang={locale} className="min-h-dvh print:bg-white">
      <Resume resume={getResume(locale)} locale={locale} />
    </div>
  );
}

import { getLocale, getDictionary } from "@/i18n";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero/hero";
import { Stack } from "@/components/stack/stack";
import { Services } from "@/components/services/services";
import { Work } from "@/components/work/work";
import { Process } from "@/components/process/process";
import { About } from "@/components/about/about";
import { Contact } from "@/components/contact/contact";
import { Footer } from "@/components/footer/footer";

export default async function Home() {
  const locale = await getLocale();
  const dictionary = await getDictionary(locale);

  return (
    <div className="relative min-h-screen text-ink">
      {/* Subtle warm ambient wash so the background isn't flat. */}
      <div aria-hidden="true" className="page-glow pointer-events-none fixed inset-0 -z-10" />
      <div className="relative z-[1] mx-auto max-w-[1180px] px-7">
        <Header dictionary={dictionary} locale={locale} />
        <main>
          <Hero dictionary={dictionary} />
          <Stack dictionary={dictionary} />
          <Services dictionary={dictionary} />
          <Work dictionary={dictionary} />
          <Process dictionary={dictionary} />
          <About dictionary={dictionary} />
          <Contact dictionary={dictionary} />
          <Footer dictionary={dictionary} />
        </main>
      </div>
    </div>
  );
}

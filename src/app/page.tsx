import { getLocale, getDictionary } from "@/i18n";
import { Nav } from "@/components/nav/nav";
import { Hero } from "@/components/hero/hero";
import { Turns } from "@/components/turns/turns";
import { Work } from "@/components/cases-carousel/work";
import { Services } from "@/components/services/services";
import { Process } from "@/components/process/process";
import { Experience } from "@/components/timeline/experience";
import { ContactCta } from "@/components/contact-cta/contact-cta";
import { Footer } from "@/components/footer/footer";

/** Home (Portfolio v3, Bento hero). */
export default async function Home() {
  const locale = await getLocale();
  const dictionary = await getDictionary(locale);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <Nav dictionary={dictionary} locale={locale} />
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,4.5vw,56px)]">
        <main id="topo">
          <Hero dictionary={dictionary} />
          <Turns dictionary={dictionary} />
          <Work dictionary={dictionary} />
          <Services dictionary={dictionary} />
          <Process dictionary={dictionary} />
          <Experience dictionary={dictionary} locale={locale} />
          <ContactCta dictionary={dictionary} />
        </main>
        <Footer dictionary={dictionary} />
      </div>
    </div>
  );
}

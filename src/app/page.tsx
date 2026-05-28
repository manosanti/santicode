import { getLocale, getDictionary } from "@/i18n";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero/hero";
import { Mission } from "@/components/mission/mission";
import { Services } from "@/components/services/services";
import { Work } from "@/components/work/work";
import { Experience } from "@/components/experience/experience";
import { Connect } from "@/components/connect/connect";
import { Contact } from "@/components/contact/contact";
import { Footer } from "@/components/footer/footer";

export default async function Home() {
  const locale = await getLocale();
  const dictionary = await getDictionary(locale);

  return (
    <div className="min-h-screen relative">
      <Header dictionary={dictionary} />
      <main className="max-w-7xl rounded-3xl my-6 mx-4 lg:mx-auto shadow-lg bg-white/40 border border-white/45">
        <Hero dictionary={dictionary} />
        <Mission dictionary={dictionary} />
        <Services dictionary={dictionary} />
        <Work dictionary={dictionary} />
        <Experience dictionary={dictionary} />
        <Connect dictionary={dictionary} />
        <Contact dictionary={dictionary} />
        <Footer dictionary={dictionary} />
      </main>
    </div>
  );
}

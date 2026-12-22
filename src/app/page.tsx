import { ContactCta, Footer } from "@/components/home/footer";
import { Facts } from "@/components/home/facts";
import { Hero, Navbar } from "@/components/home/hero";
import { Industries } from "@/components/home/industries";
import { Projects } from "@/components/home/projects";
import { Questions } from "@/components/home/questions";
import { Reviews } from "@/components/home/reviews";
import { Services } from "@/components/home/services";
import { Steps } from "@/components/home/steps";
import { SERVICES } from "@/content/home";
import { buildJsonLd } from "@/lib/site";

export default function Home() {
  return (
    <div id="topo" className="overflow-x-clip text-lg leading-normal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd(SERVICES)).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Facts />
        <Projects />
        <Industries />
        <Services />
        <Steps />
        <Reviews />
        <Questions />
        <ContactCta />
      </main>
      <Footer />
    </div>
  );
}

import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { SERVICES } from "@/content/services";
import { Backdrop, Decor, mask } from "@/components/ui/decor";
import { SectionTitle } from "@/components/ui/section-title";

export function Services({ dictionary }: { dictionary: Dictionary }) {
  const { services } = dictionary;

  return (
    <section id="servicos" className="relative isolate scroll-mt-20 pt-[clamp(80px,10vw,128px)]">
      <Backdrop
        style={{
          background:
            "radial-gradient(min(640px,58vw) 460px at 2% 40%, rgba(200,245,58,.22), transparent 70%), repeating-linear-gradient(135deg, rgba(23,24,26,.05) 0 1px, transparent 1px 13px)",
          ...mask("radial-gradient(ellipse 45% 60% at 12% 45%, #000 0%, transparent 75%)"),
        }}
      />
      <SectionTitle className="max-w-[20ch]">{services.title}</SectionTitle>
      <ul className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-4">
        {SERVICES.map(({ id, icon }) => {
          const copy = services.items[id];
          return (
            <li key={id} className="lift relative isolate overflow-hidden rounded-3xl bg-surface px-[26px] py-7">
              <Decor style={{ background: "radial-gradient(120% 70% at 100% 0%, #f3f1ea 0%, rgba(243,241,234,0) 60%)" }} />
              <Image src={icon} alt="" width={56} height={56} />
              <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.015em]">{copy.title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-muted">{copy.desc}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

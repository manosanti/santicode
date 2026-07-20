import type { Dictionary } from "@/i18n";

interface ContactProps {
  dictionary: Dictionary;
}

export function Contact({ dictionary }: ContactProps) {
  const { contact, hero } = dictionary;
  const mailto = `mailto:${contact.email}`;

  return (
    <section id="contact" className="scroll-mt-[88px] pt-[70px] pb-[30px]">
      <div
        className="relative overflow-hidden rounded-[26px] p-[clamp(38px,6vw,74px)] text-white"
        style={{
          background:
            "linear-gradient(135deg, var(--accent-2), var(--accent) 55%, #7c3aed)",
        }}
      >
        <div className="pointer-events-none absolute -bottom-20 -right-10 h-80 w-80 rounded-full bg-white/10" />
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/[0.16] px-[13px] py-1.5 text-[12px] font-semibold text-white">
            <span className="h-[7px] w-[7px] rounded-full bg-[#c9f5d5]" />
            {hero.available}
          </div>
          <h2 className="max-w-[16ch] text-[clamp(30px,4.4vw,52px)] font-extrabold leading-[1.04] tracking-[-0.03em]">
            {contact.title}
          </h2>
          <p className="mt-5 max-w-[50ch] text-[17px] leading-[1.55] text-white/[0.88]">
            {contact.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-[13px]">
            <a
              href={mailto}
              className="rounded-xl bg-white px-7 py-[15px] text-[15px] font-bold text-accent-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-hover"
            >
              {contact.cta}
            </a>
            <a
              href={mailto}
              className="text-[14.5px] text-white hover:opacity-90"
            >
              {contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Symbol } from "@/components/brand/logo";
import { IconBadge } from "@/components/ui/icon-badge";
import { Container, SECTION, SectionTitle } from "@/components/ui/layout";
import { INDUSTRIES } from "@/content/home";

/** Each row opens the matching project in the carousel (see Projects). */
export function Industries() {
  return (
    <section id="pra-quem" className={SECTION}>
      <Container>
        <SectionTitle>Qual é o seu negócio?</SectionTitle>
        <ul className="mt-10 border-t-2 border-ink">
          {INDUSTRIES.map(({ icon, title, note, project }) => (
            <li key={project} className="border-b border-line">
              <a
                href={`#${project}`}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1 py-[22px] transition-[background-color,padding] duration-200 hover:bg-accent hover:px-6 motion-reduce:transition-none min-[900px]:grid-cols-[1.1fr_1fr_auto]"
              >
                <strong className="flex items-center gap-[18px] text-[clamp(28px,3.4vw,48px)] font-semibold leading-[1.05] tracking-[-0.035em]">
                  <IconBadge
                    icon={icon}
                    size="lg"
                    className="transition-colors group-hover:bg-ink group-hover:text-accent"
                  />
                  {title}
                </strong>
                <span className="col-span-full row-start-2 text-xl text-muted group-hover:text-ink min-[900px]:col-span-1 min-[900px]:row-start-1 min-[900px]:col-start-2">
                  {note}
                </span>
                <Symbol className="w-[30px] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import { IconBadge } from "@/components/ui/icon-badge";
import { Container, SECTION, SectionTitle } from "@/components/ui/layout";
import { STEPS } from "@/content/home";

export function Steps() {
  return (
    <section className={SECTION}>
      <Container>
        <SectionTitle>Da conversa ao ar</SectionTitle>
        <ol className="mt-12 grid gap-x-7 gap-y-8 min-[620px]:grid-cols-2 min-[1000px]:grid-cols-4">
          {STEPS.map(({ icon, title, text }) => (
            <li key={title} className="border-t-8 border-accent pt-[22px] text-[19px]">
              <IconBadge icon={icon} size="lg" className="mb-4" />
              <h3 className="mb-2 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em]">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

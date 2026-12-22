import { IconBadge } from "@/components/ui/icon-badge";
import { Container, SECTION, SectionTitle } from "@/components/ui/layout";
import { STEPS } from "@/content/home";

/** Steps joined by a dashed path (.step in globals.css) that ends at the launch. */
export function Steps() {
  return (
    <section className={SECTION}>
      <Container>
        <SectionTitle>Da conversa ao ar</SectionTitle>
        <ol className="mt-12 grid min-[900px]:grid-cols-4 min-[900px]:gap-7">
          {STEPS.map(({ icon, title, text }) => (
            <li key={title} className="step flex gap-5 pb-[34px] text-[19px] last:pb-0 min-[900px]:block min-[900px]:pb-0">
              <IconBadge icon={icon} size="xl" className="min-[900px]:mb-[22px]" />
              <div>
                <h3 className="mb-2 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em]">{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

import { Plus } from "lucide-react";
import { Container, SECTION, SectionTitle } from "@/components/ui/layout";
import { QUESTIONS } from "@/content/home";

export function Questions() {
  return (
    <section id="perguntas" className={`${SECTION} pb-[clamp(88px,10vw,150px)]`}>
      <Container className="grid gap-x-16 gap-y-8 min-[900px]:grid-cols-[1fr_2fr]">
        <SectionTitle>Perguntas de sempre</SectionTitle>
        <div className="border-t-2 border-ink">
          {QUESTIONS.map(({ question, answer }, i) => (
            <details key={question} open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-6 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                {question}
                <Plus
                  size={28}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="pr-10 pb-[26px]">{answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

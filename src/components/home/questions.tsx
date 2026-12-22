import { Plus } from "lucide-react";
import { Container, SECTION, SectionTitle } from "@/components/ui/layout";
import { QUESTIONS } from "@/content/home";

export function Questions() {
  return (
    <section id="perguntas" className={`${SECTION} pb-[clamp(88px,10vw,150px)]`}>
      <Container className="grid gap-x-16 gap-y-8 min-[900px]:grid-cols-[1fr_2fr]">
        <div>
          <SectionTitle className="text-balance">Perguntas de sempre</SectionTitle>
          <Bubbles />
        </div>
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

/** Question and answer bubbles. Large screens only, where the column has room. */
function Bubbles() {
  return (
    <svg
      viewBox="0 0 300 230"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-11 hidden h-auto w-[min(250px,80%)] min-[900px]:block"
    >
      <path
        d="M30 6H182a24 24 0 0 1 24 24V112a24 24 0 0 1-24 24H62L22 166V136A24 24 0 0 1 6 112V30A24 24 0 0 1 30 6Z"
        className="fill-accent"
      />
      <path d="M84 53a23 23 0 1 1 33 21c-8 4-11 8-11 15M106 107v1" strokeWidth="13" className="stroke-ink" />
      <path
        d="M166 104H270a22 22 0 0 1 22 22V178a22 22 0 0 1-12 19V226L246 200H166a22 22 0 0 1-22-22V126a22 22 0 0 1 22-22Z"
        strokeWidth="8"
        className="fill-ink stroke-page"
      />
      <path d="m196 152 16 16 30-32" strokeWidth="12" className="stroke-accent" />
    </svg>
  );
}

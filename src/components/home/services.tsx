import type { ReactNode } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { Symbol } from "@/components/brand/logo";
import { IconBadge } from "@/components/ui/icon-badge";
import { Container, SECTION, SectionTitle } from "@/components/ui/layout";
import { SERVICES } from "@/content/home";

export function Services() {
  return (
    <section id="servicos" className={`relative isolate ${SECTION}`}>
      <Symbol className="absolute top-[clamp(24px,3vw,44px)] right-[-9vw] -z-10 h-auto w-[max(50vw,400px)] text-tint" />
      <Container>
        <SectionTitle>O que a gente faz</SectionTitle>
        <ul className="mt-12 grid gap-5 min-[900px]:grid-cols-3">
          {SERVICES.map(({ image, title, description, includes }) => (
            <li key={title} className="flex flex-col gap-3 rounded-3xl bg-surface px-8 pt-7 pb-[34px] text-[19px]">
              <div className="flex h-[250px] items-center justify-center">
                <Image {...image} alt="" sizes="260px" className="h-auto max-h-60 w-auto max-w-[250px]" />
              </div>
              <h3 className="mt-3.5 text-[34px] font-semibold leading-[1.05] tracking-[-0.032em]">{title}</h3>
              <p>{description}</p>
              <ul className="mt-auto flex flex-col gap-2.5 border-t border-line pt-[18px] text-lg">
                {includes.map(({ icon, text }) => (
                  <li key={text} className="flex items-center gap-3">
                    <IconBadge icon={icon} size="sm" />
                    {text}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <Included />
      </Container>
    </section>
  );
}

const BARS = [26, 34, 30, 48, 56, 70, 100];

/** Yellow block: what every project ships with. The drawings are decorative. */
function Included() {
  return (
    <div className="relative mt-5 overflow-hidden rounded-[28px] bg-accent p-[clamp(28px,4.4vw,60px)]">
      <Symbol className="absolute -top-1/3 -right-[4%] w-[min(62%,720px)] text-accent-strong" />
      <div className="relative">
        <h3 className="max-w-[620px] text-balance text-[clamp(38px,5vw,70px)] font-semibold leading-[.95] tracking-[-0.038em]">
          Todo projeto já sai com isso
        </h3>
        <ul className="mt-10 grid gap-4 min-[620px]:grid-cols-2 min-[1100px]:grid-cols-4">
          <Feature title="SEO para o Google">
            <div className="flex flex-col gap-2.5 text-[15px] leading-[1.3]">
              <span className="flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border-2 border-ink px-3.5 py-[9px]">
                <Search size={17} strokeWidth={2.6} className="shrink-0" />
                marcenaria perto daqui
              </span>
              <span className="rounded-xl bg-accent-wash px-3.5 py-3">
                <strong className="block text-[17px] font-semibold">Sua empresa aqui</strong>
                suaempresa.com.br
              </span>
              <span className="ml-3.5 h-2.5 w-[78%] rounded-full bg-line-soft" />
              <span className="ml-3.5 h-2.5 w-[56%] rounded-full bg-line-soft" />
            </div>
          </Feature>
          <Feature title={"Abre rápido, até no\u00a04G"}>
            <svg viewBox="0 0 220 128" className="max-h-[150px] w-full" fill="none" strokeLinecap="round">
              <path d="M24 112a86 86 0 0 1 172 0" strokeWidth="20" className="stroke-line-soft" />
              <path d="M24 112a86 86 0 0 1 150-57" strokeWidth="20" className="stroke-accent" />
              <path d="M110 112 158 62" strokeWidth="8" className="stroke-ink" />
              <circle cx="110" cy="112" r="12" className="fill-ink" />
            </svg>
          </Feature>
          <Feature title="Fácil de ler, pra qualquer idade">
            <div className="grid h-[140px] grid-cols-2 gap-3 text-[60px] font-semibold tracking-[-0.04em]">
              <span className="flex items-center justify-center rounded-2xl bg-ink text-surface">Aa</span>
              <span className="flex items-center justify-center rounded-2xl bg-chip">Aa</span>
            </div>
          </Feature>
          <Feature title="Medição de cada contato">
            <div className="flex h-[140px] items-end gap-2 border-b-[3px] border-ink">
              {BARS.map((height) => (
                <span
                  key={height}
                  style={{ height: `${height}%` }}
                  className="flex-1 rounded-t-md bg-ink last:bg-accent"
                />
              ))}
            </div>
          </Feature>
        </ul>
      </div>
    </div>
  );
}

function Feature({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="flex min-h-[290px] flex-col justify-between gap-5 rounded-[20px] bg-surface p-6">
      <div aria-hidden="true">{children}</div>
      <h4 className="text-balance text-[26px] font-semibold leading-[1.1] tracking-[-0.03em]">{title}</h4>
    </li>
  );
}

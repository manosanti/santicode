import Image from "next/image";
import { Logo } from "@/components/brand/logo";
import { ActionLink } from "@/components/ui/action-link";
import { Container } from "@/components/ui/layout";
import { showReviews } from "@/content/reviews";
import { COMPANY } from "@/lib/site";

const LINKS = [
  { href: "#projetos", label: "Projetos" },
  { href: "#servicos", label: "Serviços" },
  ...(showReviews ? [{ href: "#avaliacoes", label: "Avaliações" }] : []),
  { href: "#perguntas", label: "Perguntas" },
];

/** Menu bar. Follows the visitor down the page. Outside the home, pass `home="/"` so the anchors lead back to it. */
export function Navbar({ home = "" }: { home?: string }) {
  return (
    <header className="sticky top-0 z-50 bg-ink text-page">
      <Container>
        <nav aria-label="Principal" className="flex items-center justify-between gap-4 py-3 min-[900px]:py-4">
          <a href={`${home}#topo`} aria-label={`${COMPANY.name}, início`}>
            <Logo className="h-7 w-auto min-[900px]:h-8" />
          </a>
          <ul className="hidden gap-9 text-lg min-[900px]:flex">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={`${home}${href}`} className="block py-2.5 transition-colors hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ActionLink href={COMPANY.whatsapp} tone="whatsapp" small>
            WhatsApp
          </ActionLink>
        </nav>
      </Container>
    </header>
  );
}

/** Headline and the 3D arrow. */
export function Hero() {
  return (
    <section className="bg-ink pb-[150px] text-page">
      <Container className="relative">
        <Image
          src="/images/marca/seta.webp"
          alt=""
          width={1034}
          height={1095}
          preload
          sizes="(min-width: 900px) min(42vw, 620px), 50vw"
          className="-mb-[26px] ml-auto block h-auto w-1/2 min-[900px]:absolute min-[900px]:top-3.5 min-[900px]:-right-12 min-[900px]:mb-0 min-[900px]:w-[min(42vw,620px)]"
        />

        <div className="relative z-10 max-w-[860px] pt-[clamp(32px,7vw,104px)]">
          <h1 className="text-balance text-[clamp(48px,7.2vw,106px)] font-semibold leading-[.95] tracking-[-0.038em]">
            Sites e sistemas, do clique à venda.
          </h1>
          <p className="mt-8 max-w-[480px] text-[22px] leading-[1.4] text-[#d3d4cc]">
            A santicode põe o seu comércio pra vender e atender pela internet.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-4">
            <ActionLink href={COMPANY.whatsapp} tone="yellow">
              Pedir orçamento
            </ActionLink>
            <ActionLink href="#projetos" tone="coal">
              Ver projetos
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

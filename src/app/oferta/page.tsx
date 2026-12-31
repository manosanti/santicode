import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { Logo, Symbol } from "@/components/brand/logo";
import { Footer } from "@/components/home/footer";
import { ActionLink } from "@/components/ui/action-link";
import { IconBadge } from "@/components/ui/icon-badge";
import { Container, SECTION, SectionTitle } from "@/components/ui/layout";
import {
  COMPARISON,
  INCLUDED,
  MODELS,
  NOT_INCLUDED,
  OFFER_CASH,
  OFFER_INSTALLMENTS,
  OFFER_LINK,
  OFFER_PRICE,
  OFFER_QUESTIONS,
  OFFER_STEPS,
  SPEED_TEST_LINK,
} from "@/content/offer";
import { COMPANY, rootMetadata } from "@/lib/site";

const title = `Site pra pequeno negócio, em 3x sem juros | ${COMPANY.name}`;
const description = `Uma página completa, com WhatsApp e preparada pro Google, por ${OFFER_PRICE} e sem mensalidade. Não gostou da primeira versão, a gente devolve tudo.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/oferta" },
  openGraph: { ...rootMetadata.openGraph, title, description, url: "/oferta" },
  twitter: { ...rootMetadata.twitter, title, description },
};

export default function OfferPage() {
  return (
    <div className="overflow-x-clip text-lg leading-normal">
      <header className="sticky top-0 z-50 bg-ink text-page">
        <Container className="flex items-center justify-between gap-4 py-3 min-[900px]:py-4">
          <Link href="/" aria-label={`${COMPANY.name}, início`}>
            <Logo className="h-7 w-auto min-[900px]:h-8" />
          </Link>
          <ActionLink href={OFFER_LINK} tone="whatsapp" small>
            WhatsApp
          </ActionLink>
        </Container>
      </header>
      <main>
        <Hero />
        <Models />
        <Included />
        <Comparison />
        <Steps />
        <Questions />
        <Closing />
      </main>
      <Footer home="/" />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-accent">
      <Symbol className="absolute -bottom-[24%] -left-[12%] w-[min(80vw,900px)] text-accent-strong" />
      <Container className="relative grid items-center gap-x-10 min-[1000px]:grid-cols-[1fr_1.02fr]">
        {/* The price and the main button have to fit above the cookie notice, on phones and laptops. */}
        <div className="pt-[clamp(32px,7vw,104px)] min-[1000px]:pt-[clamp(36px,4.2vw,88px)] min-[1000px]:pb-[clamp(56px,7vw,104px)]">
          <h1 className="text-balance text-[min(13vw,max(52px,7.4vw))] font-semibold leading-[.92] tracking-[-0.042em] min-[1000px]:text-[clamp(48px,5.2vw,92px)]">
            Site de verdade, preço que cabe.
          </h1>
          <p className="mt-5 max-w-[500px] text-[19px] leading-[1.4] min-[500px]:mt-7 min-[500px]:text-[22px]">
            Uma página completa pro seu negócio por <strong className="font-semibold">{OFFER_PRICE}</strong>, em{" "}
            {OFFER_INSTALLMENTS}, ou {OFFER_CASH}. Não gostou da
            primeira versão, a gente devolve tudo.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-4 min-[500px]:mt-9">
            <ActionLink href={OFFER_LINK} tone="whatsappOnYellow">
              Quero o meu
            </ActionLink>
            <ActionLink href="#modelos" tone="inkOnYellow">
              Ver modelos
            </ActionLink>
          </div>
        </div>
        <Image
          src="/images/marca/oferta.webp"
          alt={`Três sites no celular, de dentista, advocacia e marcenaria, com a etiqueta ${OFFER_PRICE}`}
          width={1400}
          height={1320}
          preload
          sizes="(min-width: 1000px) 50vw, 100vw"
          className="mx-auto mt-6 h-auto w-full max-w-[640px] min-[1000px]:mt-0 min-[1000px]:max-w-none"
        />
      </Container>
    </section>
  );
}

function Models() {
  return (
    <section id="modelos" className={SECTION}>
      <Container>
        <SectionTitle className="max-w-[900px] text-balance">Abre um e mexe à vontade</SectionTitle>
        <ul className="mt-12 grid gap-5 min-[900px]:grid-cols-3">
          {MODELS.map(({ slug, title, text }) => (
            <li key={slug}>
              <Link
                href={`/modelos/${slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-surface transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:transition-none"
              >
                <Image
                  src={`/images/modelos/${slug}.webp`}
                  alt=""
                  width={1200}
                  height={660}
                  sizes="(min-width: 900px) 32vw, 100vw"
                  className="h-auto w-full"
                />
                <span className="flex grow flex-col px-7 pt-6 pb-7">
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-[32px] font-semibold leading-[1.05] tracking-[-0.032em]">{title}</span>
                    <ArrowUpRight
                      size={34}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-2">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[22px] leading-[1.4]">
          Seu ramo não está aqui?{" "}
          <a href={OFFER_LINK} className="font-semibold underline decoration-accent decoration-4 underline-offset-[6px]">
            Pergunta pelo seu
          </a>
          .
        </p>
      </Container>
    </section>
  );
}

function Included() {
  return (
    <section className={SECTION}>
      <Container>
        <div className="grid overflow-hidden rounded-[28px] min-[900px]:grid-cols-[1.5fr_1fr]">
          <div className="bg-ink p-[clamp(28px,4.4vw,64px)] text-page">
            <SectionTitle className="text-balance">O que vem nos {OFFER_PRICE}</SectionTitle>
            <ul className="mt-10 grid gap-5 text-[20px] leading-[1.35]">
              {INCLUDED.map(({ icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <IconBadge icon={icon} size="md" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface p-[clamp(28px,4.4vw,64px)]">
            <h3 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.032em]">O que não vem</h3>
            <ul className="mt-7 grid gap-5">
              {NOT_INCLUDED.map((text) => (
                <li key={text} className="flex gap-3">
                  <X size={24} strokeWidth={2.2} aria-hidden="true" className="mt-0.5 shrink-0 text-faint" />
                  {text}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-line pt-6">Precisa de algo daqui? A gente faz, com orçamento à parte.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Comparison() {
  const row = "grid grid-cols-2 border-t border-ink/15 min-[900px]:grid-cols-[1fr_1.35fr_1.35fr]";
  const cell = "px-5 pb-6 min-[900px]:px-9 min-[900px]:py-7";
  return (
    <section className={SECTION}>
      <Container>
        <SectionTitle className="max-w-[900px] text-balance">E se eu fizer com IA?</SectionTitle>
        <p className="mt-6 max-w-[640px] text-[22px] leading-[1.4]">
          Dá pra fazer. Se você tem tempo e gosta de mexer, vai em frente. Se prefere receber pronto, compara antes.
        </p>
        <table
          role="table"
          className="mt-12 block overflow-hidden rounded-[28px] bg-[linear-gradient(90deg,var(--color-surface)_50%,var(--color-accent)_50%)] text-left leading-[1.35] min-[900px]:bg-[linear-gradient(90deg,var(--color-surface)_63.51%,var(--color-accent)_63.51%)] min-[900px]:text-[20px]"
        >
          <thead role="rowgroup" className="block">
            <tr role="row" className={`${row} border-t-0 text-[21px] tracking-[-0.03em] min-[900px]:text-[32px]`}>
              <th role="columnheader" scope="col" className="hidden min-[900px]:block">
                <span className="sr-only">Assunto</span>
              </th>
              <th role="columnheader" scope="col" className={`${cell} pt-6 font-semibold`}>
                Com IA
              </th>
              <th role="columnheader" scope="col" className={`${cell} pt-6 font-semibold`}>
                Com a gente
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="block">
            {COMPARISON.map(({ topic, ai, us }) => (
              <tr key={topic} role="row" className={row}>
                <th
                  role="rowheader"
                  scope="row"
                  className="col-span-2 px-5 pt-5 pb-2 font-semibold min-[900px]:col-span-1 min-[900px]:px-9 min-[900px]:py-7"
                >
                  {topic}
                </th>
                <td role="cell" className={cell}>
                  {ai}
                </td>
                <td role="cell" className={`${cell} font-semibold`}>
                  {us}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8 text-[22px] leading-[1.4]">
          Quer uma prova?{" "}
          <a
            href={SPEED_TEST_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-accent decoration-4 underline-offset-[6px]"
          >
            Passa esta página no teste de velocidade do Google
          </a>
          .
        </p>
      </Container>
    </section>
  );
}

function Steps() {
  return (
    <section className={SECTION}>
      <Container>
        <SectionTitle className="max-w-[900px] text-balance">Do WhatsApp até o site no ar</SectionTitle>
        <ol className="mt-12 grid min-[900px]:grid-cols-4 min-[900px]:gap-7">
          {OFFER_STEPS.map(({ icon, title, text }) => (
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

function Questions() {
  return (
    <section className={`${SECTION} pb-[clamp(88px,10vw,150px)]`}>
      <Container className="grid gap-x-16 gap-y-8 min-[900px]:grid-cols-[1fr_2fr]">
        <SectionTitle className="text-balance">Antes de chamar</SectionTitle>
        <div className="border-t-2 border-ink">
          {OFFER_QUESTIONS.map(({ question, answer }, i) => (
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

function Closing() {
  return (
    <section className="relative overflow-hidden bg-accent py-[clamp(72px,9vw,128px)]">
      <Symbol className="absolute -top-[60px] -right-10 w-[min(52vw,700px)] text-accent-strong" />
      <Container className="relative">
        <h2 className="max-w-[1000px] text-balance text-[clamp(50px,8.6vw,124px)] font-semibold leading-[.92] tracking-[-0.04em]">
          Bora fazer o seu.
        </h2>
        <p className="mt-6 mb-9 max-w-[480px] text-[22px] leading-[1.4]">
          Manda o nome do seu negócio e o que você vende. A conversa não custa nada.
        </p>
        <ActionLink href={OFFER_LINK} tone="whatsappOnYellow">
          Chamar no WhatsApp
        </ActionLink>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ConsentStatus } from "@/components/analytics";
import { Footer } from "@/components/home/footer";
import { Navbar } from "@/components/home/hero";
import { Container } from "@/components/ui/layout";
import { PRIVACY, PRIVACY_UPDATED_AT } from "@/content/privacy";
import { COMPANY, rootMetadata } from "@/lib/site";

const title = `Política de privacidade | ${COMPANY.name}`;
const description = `O que a ${COMPANY.name} faz com os seus dados no site e no WhatsApp, e como pedir pra apagar.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacidade" },
  openGraph: { ...rootMetadata.openGraph, title, description, url: "/privacidade" },
  twitter: { ...rootMetadata.twitter, title, description },
};

const updatedAt = new Date(PRIVACY_UPDATED_AT).toLocaleDateString("pt-BR", { dateStyle: "long", timeZone: "UTC" });

export default function PrivacyPage() {
  return (
    <div className="overflow-x-clip text-lg leading-normal">
      <Navbar home="/" />
      <main>
        <div className="bg-ink py-[clamp(48px,7vw,96px)] text-page">
          <Container>
            <h1 className="text-[clamp(42px,5.6vw,80px)] font-semibold leading-[.95] tracking-[-0.038em]">
              Política de privacidade
            </h1>
            <p className="mt-6 max-w-[560px] text-[22px] leading-[1.4] text-[#d3d4cc]">
              O que a {COMPANY.name} faz com os seus dados quando você visita o site ou chama a gente no WhatsApp.
            </p>
            <p className="mt-6 text-base text-[#c9cac2]">
              Atualizada em <time dateTime={PRIVACY_UPDATED_AT}>{updatedAt}</time>
            </p>
          </Container>
        </div>
        <Container className="py-[clamp(48px,6vw,88px)]">
          {PRIVACY.map(({ title, paragraphs, items }) => (
            <Row key={title} title={title}>
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {items && (
                <ul className="list-disc space-y-1.5 pl-6">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </Row>
          ))}
          <Row id="cookies" title="Cookies neste navegador">
            <ConsentStatus />
          </Row>
          <Row id="excluir" title="Ver, corrigir ou apagar">
            <p>
              Escreva pra <ContactLink /> com o assunto “Meus dados” e o número que você usou no WhatsApp. A gente confirma que o
              número é seu e resolve em até 15 dias.
            </p>
            <p>Se não ficar satisfeito, você pode reclamar na Autoridade Nacional de Proteção de Dados (ANPD).</p>
          </Row>
        </Container>
      </main>
      <Footer home="/" />
    </div>
  );
}

function Row({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="grid scroll-mt-20! gap-x-16 gap-y-3 border-b border-line py-8 first:pt-0 last:border-b-0 last:pb-0 min-[900px]:grid-cols-[1fr_2fr]"
    >
      <h2 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.02em]">{title}</h2>
      <div className="max-w-[680px] space-y-4">{children}</div>
    </section>
  );
}

function ContactLink() {
  const [href, label] = COMPANY.email ? [`mailto:${COMPANY.email}`, COMPANY.email] : [COMPANY.whatsapp, COMPANY.phone];
  return (
    <a href={href} className="font-semibold underline underline-offset-4">
      {label}
    </a>
  );
}

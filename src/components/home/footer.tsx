import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo, Symbol } from "@/components/brand/logo";
import { InstagramIcon, LinkedInIcon, TikTokIcon, YouTubeIcon } from "@/components/icons/brand";
import { ActionLink } from "@/components/ui/action-link";
import { Container } from "@/components/ui/layout";
import { SERVICES } from "@/content/home";
import { PROJECTS } from "@/content/projects";
import { showReviews } from "@/content/reviews";
import { COMPANY } from "@/lib/site";

export function ContactCta() {
  return (
    <section id="contato" className="relative overflow-hidden bg-accent py-[clamp(72px,9vw,128px)]">
      <Symbol className="absolute -top-[60px] -right-10 w-[min(52vw,700px)] text-accent-strong" />
      <Container className="relative">
        <h2 className="max-w-[1000px] text-balance text-[clamp(50px,8.6vw,124px)] font-semibold leading-[.92] tracking-[-0.04em]">
          Bora tirar do papel?
        </h2>
        <p className="mt-6 mb-9 max-w-[460px] text-[22px] leading-[1.4]">
          Conte o que você precisa. A primeira resposta chega em até 24h.
        </p>
        <ActionLink href={COMPANY.whatsapp} tone="whatsappOnYellow">
          Chamar no WhatsApp
        </ActionLink>
      </Container>
    </section>
  );
}

const SOCIAL_LINKS = [
  { label: "Instagram", href: COMPANY.social.instagram, icon: <InstagramIcon size={24} /> },
  { label: "TikTok", href: COMPANY.social.tiktok, icon: <TikTokIcon size={24} /> },
  { label: "LinkedIn", href: COMPANY.social.linkedin, icon: <LinkedInIcon size={22} /> },
  { label: "YouTube", href: COMPANY.social.youtube, icon: <YouTubeIcon size={24} /> },
  { label: "Perfil no Google", href: COMPANY.social.google, icon: <MapPin size={24} aria-hidden="true" /> },
].filter((link): link is typeof link & { href: string } => link.href !== null);

const COLUMNS: { title: string; links: { href: string; label: ReactNode }[] }[] = [
  { title: "Projetos", links: PROJECTS.map(({ id, name }) => ({ href: `#${id}`, label: name })) },
  { title: "Serviços", links: SERVICES.map(({ title }) => ({ href: "#servicos", label: title })) },
  {
    title: "Empresa",
    links: [
      { href: "#pra-quem", label: "Pra quem é" },
      ...(showReviews ? [{ href: "#avaliacoes", label: "Avaliações" }] : []),
      { href: "#perguntas", label: "Perguntas" },
      { href: "/privacidade", label: "Privacidade" },
    ],
  },
  {
    title: "Contato",
    links: [
      { href: COMPANY.whatsapp, label: <IconLabel icon={<Phone size={19} aria-hidden="true" />}>{COMPANY.phone}</IconLabel> },
      ...(COMPANY.email
        ? [
            {
              href: `mailto:${COMPANY.email}`,
              label: <IconLabel icon={<Mail size={19} aria-hidden="true" />}>{COMPANY.email}</IconLabel>,
            },
          ]
        : []),
    ],
  },
];

function IconLabel({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2.5">
      {icon}
      {children}
    </span>
  );
}

/** Outside the home, pass `home="/"` so the anchors lead back to it. */
export function Footer({ home = "" }: { home?: string }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink pt-[clamp(56px,7vw,96px)] pb-[clamp(28px,3vw,44px)] text-lg text-page">
      <Container>
        <div className="grid gap-x-16 gap-y-12 min-[1200px]:grid-cols-[1fr_2fr]">
          <div>
            <p className="max-w-[380px] text-[28px] font-semibold leading-[1.15] tracking-[-0.03em]">{COMPANY.tagline}</p>
            {SOCIAL_LINKS.length > 0 && (
              <ul className="mt-7 flex gap-2.5">
                {SOCIAL_LINKS.map(({ label, href, icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={`${label} da ${COMPANY.name}`}
                      className="flex size-14 items-center justify-center rounded-2xl bg-coal transition-colors hover:bg-accent hover:text-ink"
                    >
                      {icon}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-7 gap-y-9 min-[700px]:grid-cols-[1fr_1fr_auto_auto]">
            {COLUMNS.map(({ title, links }) => (
              <div key={title} className="last:col-span-full min-[700px]:last:col-span-1">
                <h2 className="mb-3.5 font-semibold text-accent">{title}</h2>
                <ul>
                  {links.map(({ href, label }, i) => (
                    <li key={i}>
                      <a href={href.startsWith("#") ? `${home}${href}` : href} className="inline-block py-[7px] transition-colors hover:text-accent">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-[clamp(48px,6vw,80px)] flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-[#45464a] py-[22px] text-base text-[#c9cac2]">
          <p>
            © {year} {COMPANY.name}
            {COMPANY.cnpj && `, CNPJ ${COMPANY.cnpj}`}
          </p>
          <p>
            {COMPANY.city}
            {COMPANY.hours && `. ${COMPANY.hours}`}
          </p>
        </div>
        <Logo className="mt-[clamp(20px,3vw,44px)] h-auto w-full text-[#2b2c30]" />
      </Container>
    </footer>
  );
}

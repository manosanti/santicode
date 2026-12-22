import type { Metadata } from "next";
import type { Locale } from "@/i18n";

/**
 * Central SEO / site configuration.
 *
 * Override the production URL at deploy time with the NEXT_PUBLIC_SITE_URL
 * environment variable (e.g. on Vercel). Falls back to the canonical domain.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://santicode.com.br"
).replace(/\/$/, "");

/**
 * Company data. Fields set to `null` are hidden on the site:
 * fill them in and they show up on their own.
 */
export const COMPANY = {
  name: "santicode",
  tagline: "Sites, lojas virtuais e sistemas pra comércio.",
  whatsapp: "https://wa.me/5511939212463",
  /** Display form of the WhatsApp number. */
  phone: "(11) 93921-2463",
  email: "santicode.contato@gmail.com" as string | null,
  cnpj: null as string | null,
  /** E.g. "Seg a sex, 9h às 18h". */
  hours: "Seg a sex, 9h às 19h. Sáb, 9h às 13h" as string | null,
  city: "São Paulo, SP",
  social: {
    instagram: "https://www.instagram.com/santicode.com.br/" as string | null,
    linkedin: null as string | null,
    youtube: null as string | null,
    /** Public URL of the Google Business Profile. */
    google: "https://maps.google.com/maps?cid=14764611286274245242" as string | null,
  },
};

/** WhatsApp link with the first message already written. */
export const whatsappLink = (message: string) =>
  `${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;

/** Résumé owner (/curriculo only; the home speaks as the company). */
export const AUTHOR_NAME = "Lucas Santiago";
export const AUTHOR = {
  /** Personal number: recruiters should not land on the company's WhatsApp. */
  whatsapp: "https://wa.me/5511980491434",
  phone: "(11) 98049-1434",
  github: "https://github.com/manosanti",
  linkedin: "https://www.linkedin.com/in/santiagolucas1/",
} as const;

/** Share image (1200×630). */
const OG_IMAGE = {
  url: "/images/marca/compartilhamento.png",
  width: 1200,
  height: 630,
  alt: "santicode: sites e sistemas, do clique à venda",
} as const;

const TITLE = "santicode | Sites, lojas virtuais e sistemas para comércio";
const DESCRIPTION =
  "Criação de sites, landing pages, lojas virtuais e sistemas sob medida para comércio. Veja os projetos funcionando e peça seu orçamento pelo WhatsApp.";

const OG_LOCALE: Record<Locale, string> = {
  "pt-BR": "pt_BR",
  en: "en_US",
};

/** Root metadata: the home, and the defaults for every other page. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${COMPANY.name}` },
  description: DESCRIPTION,
  applicationName: COMPANY.name,
  creator: COMPANY.name,
  publisher: COMPANY.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: OG_LOCALE["pt-BR"],
    url: "/",
    siteName: COMPANY.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { email: false, telephone: false },
};

/**
 * Metadata for a subpage (e.g. /curriculo). Metadata merges shallowly, so the
 * page's `openGraph`/`twitter` replace the root's, share image included.
 * The title is absolute, so it skips the root "%s | santicode" template.
 */
export function buildPageMetadata(
  locale: Locale,
  page: { path: string; title: string; description: string },
): Metadata {
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      url: page.path,
      siteName: COMPANY.name,
      title: page.title,
      description: page.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [OG_IMAGE],
    },
  };
}

/** Organization + WebSite structured data for the home. */
export function buildJsonLd(services: { title: string; description: string }[]) {
  const organizationId = `${SITE_URL}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: COMPANY.name,
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}${OG_IMAGE.url}`,
        description: DESCRIPTION,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+5511939212463",
          contactType: "sales",
          areaServed: "BR",
          availableLanguage: "pt-BR",
        },
        ...(COMPANY.email && { email: COMPANY.email }),
        ...(COMPANY.cnpj && { taxID: COMPANY.cnpj }),
        sameAs: Object.values(COMPANY.social).filter(Boolean),
        makesOffer: services.map(({ title, description }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: title, description },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: COMPANY.name,
        inLanguage: "pt-BR",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

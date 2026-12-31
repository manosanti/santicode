import type { Metadata } from "next";

/**
 * Central SEO / site configuration.
 *
 * Override the production URL at deploy time with the NEXT_PUBLIC_SITE_URL
 * environment variable (e.g. on Vercel). Falls back to the canonical domain,
 * with www: the bare domain redirects to it.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.santicode.com.br"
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
    tiktok: "https://www.tiktok.com/@santicode.com.br" as string | null,
    linkedin: null as string | null,
    youtube: null as string | null,
    /** Public URL of the Google Business Profile. */
    google: "https://maps.google.com/maps?cid=14764611286274245242" as string | null,
  },
};

/** WhatsApp link with the first message already written. */
export const whatsappLink = (message: string) =>
  `${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;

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

/** Site metadata. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: COMPANY.name,
  creator: COMPANY.name,
  publisher: COMPANY.name,
  alternates: { canonical: "/" },
  /** Proves to Search Console that the site is ours. Removing it drops the access. */
  verification: { google: "tS1ZT5sG5fRSaIpXUA8FqNIDjtVwgii9uJb23UDK9nA" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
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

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

export const AUTHOR_NAME = "Lucas Santiago";

/**
 * Public profiles used in the Person structured data (JSON-LD).
 * Fill these in with the real URLs — empty values are automatically omitted,
 * so a broken/placeholder link is never emitted.
 */
export const SOCIALS = {
  email: "lucas.santiago@g2tecnologia.com.br",
  github: "", // TODO: e.g. "https://github.com/seu-usuario"
  linkedin: "", // TODO: e.g. "https://www.linkedin.com/in/seu-perfil"
} as const;

const SEO: Record<Locale, { title: string; description: string; keywords: string[] }> = {
  "pt-BR": {
    title: "Lucas Santiago — Desenvolvedor Front-End (Angular & React)",
    description:
      "Desenvolvedor front-end (Angular e React + TypeScript) com visão de produto. Crio sistemas corporativos, interfaces complexas e automações com IA — do protótipo no Figma à solução em produção.",
    keywords: [
      "desenvolvedor front-end",
      "desenvolvedor Angular",
      "desenvolvedor React",
      "TypeScript",
      "sistemas corporativos",
      "automação com IA",
      "interfaces complexas",
      "freelancer front-end",
      "desenvolvimento de software sob medida",
      "Lucas Santiago",
    ],
  },
  en: {
    title: "Lucas Santiago — Front-End Developer (Angular & React)",
    description:
      "Front-end developer (Angular and React + TypeScript) with a product mindset. I build corporate systems, complex interfaces and AI automation — from the Figma prototype to production.",
    keywords: [
      "front-end developer",
      "Angular developer",
      "React developer",
      "TypeScript",
      "corporate systems",
      "AI automation",
      "complex interfaces",
      "freelance front-end developer",
      "custom software development",
      "Lucas Santiago",
    ],
  },
};

const OG_LOCALE: Record<Locale, string> = {
  "pt-BR": "pt_BR",
  en: "en_US",
};

/** Build the full Metadata object for a given locale. */
export function buildMetadata(locale: Locale): Metadata {
  const seo = SEO[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: seo.title,
      template: `%s — ${AUTHOR_NAME}`,
    },
    description: seo.description,
    keywords: seo.keywords,
    applicationName: `${AUTHOR_NAME} — Portfolio`,
    authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
    creator: AUTHOR_NAME,
    publisher: AUTHOR_NAME,
    category: "technology",
    alternates: {
      // Cookie-based i18n serves every locale at the same URL,
      // so there is a single canonical.
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      url: SITE_URL,
      siteName: `${AUTHOR_NAME} — Portfolio`,
      title: seo.title,
      description: seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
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
    formatDetection: {
      email: false,
      telephone: false,
    },
  };
}

/**
 * Person + WebSite structured data (JSON-LD) for rich results and
 * personal-brand / knowledge-panel eligibility.
 */
export function buildJsonLd(locale: Locale) {
  const seo = SEO[locale];
  const sameAs = [SOCIALS.github, SOCIALS.linkedin].filter(Boolean);

  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: AUTHOR_NAME,
    url: SITE_URL,
    jobTitle:
      locale === "pt-BR" ? "Desenvolvedor Front-End" : "Front-End Developer",
    description: seo.description,
    email: SOCIALS.email ? `mailto:${SOCIALS.email}` : undefined,
    knowsAbout: [
      "Angular",
      "React",
      "TypeScript",
      "Front-End Development",
      "UI/UX",
      "AI Automation",
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${AUTHOR_NAME} — Portfolio`,
    inLanguage: locale,
    publisher: { "@id": `${SITE_URL}/#person` },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, website],
  };
}

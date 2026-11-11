import type { Locale } from "@/i18n";
import type { MonthYear } from "@/lib/dates";
import { AUTHOR_NAME, SOCIALS } from "@/lib/site";

/**
 * /curriculo content. pt-BR is verbatim from the design (Curriculo.dc.html).
 * Dates are "MM/YYYY" and rendered as "fev 2026" / "Feb 2026".
 */

export interface ResumeRole {
  title: string;
  start: MonthYear;
  /** `null` = current role. */
  end: MonthYear | null;
}

export interface ResumeJob {
  org: string;
  /** Drives the timeline icon on the home (briefcase vs. backpack). */
  kind: "job" | "internship";
  logo: string;
  roles: ResumeRole[];
  bullets: string[];
}

export interface ResumeEducation {
  course: string;
  level: "degree" | "technical";
  org: string;
  logo: string;
  start: MonthYear;
  end: MonthYear;
}

export interface ResumeCertificate {
  title: string;
  issuer: string;
  url: string;
  logo: string;
}

export interface ResumeContact {
  label: string;
  href?: string;
}

export interface Resume {
  meta: { title: string; description: string };
  labels: {
    back: string;
    download: string;
    present: string;
    photoAlt: string;
    summary: string;
    experience: string;
    education: string;
    languages: string;
    skills: string;
    /** "Ensino superior" / "Técnico": timeline on the home; "(técnico)" here. */
    educationLevels: Record<ResumeEducation["level"], string>;
  };
  name: string;
  headline: string;
  /** The design uses profile-2.png; swap it here once that file is in /public. */
  photo: string;
  contacts: ResumeContact[];
  summary: string;
  jobs: ResumeJob[];
  education: ResumeEducation[];
  certificates: ResumeCertificate[];
  languages: string[];
  skills: string[];
}

const PHOTO = "/images/linkedin.png";
const EMAIL = "luccassantiago.contato@gmail.com";

const LOGOS = {
  g2: "/images/logos/g2.jpg",
  actmob: "/images/logos/actmob.jpg",
  uninove: "/images/logos/uninove.jpg",
  proa: "/images/logos/proa.jpg",
  efset: "/images/logos/efset.jpg",
} as const;

const EFSET_URL = "https://cert.efset.org/Bv8DQd";

/** "https://www.linkedin.com/in/santiagolucas1/" → "linkedin.com/in/santiagolucas1" */
const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function contacts(location: string, phone: string): ResumeContact[] {
  return [
    { label: location },
    { label: EMAIL, href: `mailto:${EMAIL}` },
    { label: phone, href: SOCIALS.whatsapp },
    { label: displayUrl(SOCIALS.linkedin), href: SOCIALS.linkedin },
    { label: displayUrl(SOCIALS.github), href: SOCIALS.github },
  ];
}

const ptBR: Resume = {
  meta: {
    title: "Currículo | Lucas Santiago, Desenvolvedor Front-End e Tech Lead",
    description:
      "Currículo de Lucas Santiago: Tech Lead de front-end na G2 Tecnologia, React, Next.js, Angular e TypeScript. São Paulo, SP.",
  },
  labels: {
    back: "Voltar ao portfólio",
    download: "Baixar PDF",
    present: "atual",
    photoAlt: "Foto de Lucas Santiago",
    summary: "Resumo",
    experience: "Experiência",
    education: "Formação",
    languages: "Idiomas e certificações",
    skills: "Competências",
    educationLevels: { degree: "Ensino superior", technical: "Técnico" },
  },
  name: AUTHOR_NAME,
  headline: "Desenvolvedor Front-end Pleno · Tech Lead",
  photo: PHOTO,
  contacts: contacts("São Paulo, SP", SOCIALS.phone),
  summary:
    "Desenvolvedor front-end com três anos de experiência, de estagiário a Tech Lead. Lidero o front de plataformas corporativas na G2 Tecnologia, cuidando do design no Figma até a produção, com React, Next.js e Angular. Experiência com design systems, micro-frontends, integrações com SAP e automações com OCR e LLMs.",
  jobs: [
    {
      org: "G2 Tecnologia",
      kind: "job",
      logo: LOGOS.g2,
      roles: [
        { title: "Desenvolvedor Front-end Pleno I · Tech Lead", start: "02/2026", end: null },
        { title: "Desenvolvedor Front-end Jr II", start: "06/2025", end: "02/2026" },
        { title: "Desenvolvedor Front-end Jr.", start: "04/2024", end: "09/2025" },
      ],
      bullets: [
        "Lidero o front-end de uma plataforma que unifica três produtos, com design system compartilhado em Storybook e micro-frontends em Next.js.",
        "Desenvolvi a interface de leitura automática de notas fiscais com Azure OCR e LLM, entregando os itens prontos para conferência.",
        "Desenhei no Figma e construí em Angular 18 a plataforma interna de projetos, sprints, horas, contratos e chamados.",
        "Criei um portal de cadastro de clientes B2B integrado ao SAP, com fluxo guiado e validação em tempo real.",
      ],
    },
    {
      org: "ACTMOB Marketing Digital",
      kind: "internship",
      logo: LOGOS.actmob,
      roles: [{ title: "Estagiário Front-end", start: "06/2023", end: "04/2024" }],
      bullets: ["Desenvolvimento de sites e landing pages para clientes da agência."],
    },
  ],
  education: [
    {
      course: "Análise e Desenvolvimento de Sistemas",
      level: "degree",
      org: "Uninove",
      logo: LOGOS.uninove,
      start: "04/2022",
      end: "04/2025",
    },
    {
      course: "Tecnologia de Software",
      level: "technical",
      org: "Instituto PROA",
      logo: LOGOS.proa,
      start: "03/2022",
      end: "08/2022",
    },
  ],
  certificates: [
    {
      title: "Inglês C2 Proficient",
      issuer: "EF SET English Certificate",
      url: EFSET_URL,
      logo: LOGOS.efset,
    },
  ],
  languages: ["Português nativo"],
  skills: [
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "RxJS",
    "Storybook",
    "Design systems",
    "Micro-frontends",
    "Figma",
    "UI/UX",
    "Integração SAP",
    "OCR e LLMs",
    "Go",
  ],
};

const en: Resume = {
  meta: {
    title: "Résumé | Lucas Santiago, Front-End Developer and Tech Lead",
    description:
      "Résumé of Lucas Santiago: front-end Tech Lead at G2 Tecnologia, working with React, Next.js, Angular and TypeScript. São Paulo, Brazil.",
  },
  labels: {
    back: "Back to portfolio",
    download: "Download PDF",
    present: "present",
    photoAlt: "Photo of Lucas Santiago",
    summary: "Summary",
    experience: "Experience",
    education: "Education",
    languages: "Languages & certifications",
    skills: "Skills",
    educationLevels: { degree: "Higher education", technical: "Technical course" },
  },
  name: AUTHOR_NAME,
  headline: "Mid-level Front-end Developer · Tech Lead",
  photo: PHOTO,
  contacts: contacts("São Paulo, Brazil", `+55 ${SOCIALS.phone}`),
  summary:
    "Front-end developer with three years of experience, from intern to Tech Lead. I lead the front end of enterprise platforms at G2 Tecnologia, taking products from design in Figma to production with React, Next.js and Angular. Experienced with design systems, micro-frontends, SAP integrations and OCR and LLM automation.",
  jobs: [
    {
      org: "G2 Tecnologia",
      kind: "job",
      logo: LOGOS.g2,
      roles: [
        { title: "Mid-level Front-end Developer I · Tech Lead", start: "02/2026", end: null },
        { title: "Junior Front-end Developer II", start: "06/2025", end: "02/2026" },
        { title: "Junior Front-end Developer", start: "04/2024", end: "09/2025" },
      ],
      bullets: [
        "Lead the front end of a platform that unifies three products, with a shared Storybook design system and Next.js micro-frontends.",
        "Built the interface for automatic invoice reading with Azure OCR and an LLM, delivering line items ready for review.",
        "Designed in Figma and built in Angular 18 the internal platform for projects, sprints, time tracking, contracts and support tickets.",
        "Built a B2B customer onboarding portal integrated with SAP, with a guided flow and real-time validation.",
      ],
    },
    {
      org: "ACTMOB Marketing Digital",
      kind: "internship",
      logo: LOGOS.actmob,
      roles: [{ title: "Front-end Intern", start: "06/2023", end: "04/2024" }],
      bullets: ["Built websites and landing pages for the agency's clients."],
    },
  ],
  education: [
    {
      course: "Systems Analysis and Development",
      level: "degree",
      org: "Uninove",
      logo: LOGOS.uninove,
      start: "04/2022",
      end: "04/2025",
    },
    {
      course: "Software Technology",
      level: "technical",
      org: "Instituto PROA",
      logo: LOGOS.proa,
      start: "03/2022",
      end: "08/2022",
    },
  ],
  certificates: [
    {
      title: "English C2 Proficient",
      issuer: "EF SET English Certificate",
      url: EFSET_URL,
      logo: LOGOS.efset,
    },
  ],
  languages: ["Portuguese (native)"],
  skills: [
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "RxJS",
    "Storybook",
    "Design systems",
    "Micro-frontends",
    "Figma",
    "UI/UX",
    "SAP integration",
    "OCR & LLMs",
    "Go",
  ],
};

const resumes: Record<Locale, Resume> = { "pt-BR": ptBR, en };

export function getResume(locale: Locale): Resume {
  return resumes[locale];
}

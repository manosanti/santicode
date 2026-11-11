import { ICONS } from "./icons";

/**
 * Case studies on the home carousel. Text (meta, title, desc) lives in the
 * dictionaries under `work.items[slug]`. All of them are private projects: no
 * public site or repo, and no case page yet (/cases/[slug] is pending), so
 * `href`, `site` and `github` are empty and their buttons do not render.
 */
export interface CaseStudy {
  slug: "plataforma-unificada" | "notas-fiscais-ia" | "portal-b2b-sap";
  /** Tailwind background class for the illustration panel. */
  tint: string;
  icon: string;
  stack: string[];
  href?: string;
  site?: string;
  github?: string;
}

export const CASES: CaseStudy[] = [
  {
    slug: "plataforma-unificada",
    tint: "bg-tint-blue",
    icon: ICONS.puzzlePiece,
    stack: ["Next.js", "React", "TypeScript", "Micro-frontends", "Storybook"],
  },
  {
    slug: "notas-fiscais-ia",
    tint: "bg-tint-peach",
    icon: ICONS.receipt,
    stack: ["React", "TypeScript", "Azure OCR", "LLM", "Go"],
  },
  {
    slug: "portal-b2b-sap",
    tint: "bg-tint-mint",
    icon: ICONS.clipboard,
    stack: ["Angular 18", "Reactive Forms", "SAP", "TypeScript"],
  },
];

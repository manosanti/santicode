import type { Locale } from "@/i18n";
import { formatPeriod, type MonthYear } from "@/lib/dates";
import { getResume } from "./resume";
import { ICONS } from "./icons";

/**
 * Home timeline (Experiência), derived from the résumé so roles and dates live
 * in one place (src/content/resume.ts).
 */
export type TimelineKind = "job" | "internship" | "education" | "certificate";

export interface TimelineItem {
  kind: TimelineKind;
  title: string;
  org: string;
  logo: string;
  /** "fev 2026 – atual". Absent when the item links out instead (certificate). */
  period?: string;
  href?: string;
  /** Current role: highlighted in lime. */
  current: boolean;
}

export interface TimelineGroup {
  id: "work" | "education" | "certificates";
  items: TimelineItem[];
}

export const KIND_ICONS: Record<TimelineKind, string> = {
  job: ICONS.briefcase,
  internship: ICONS.backpack,
  education: ICONS.graduationCap,
  certificate: ICONS.sportsMedal,
};

export function getTimeline(locale: Locale): TimelineGroup[] {
  const resume = getResume(locale);
  const { present, educationLevels } = resume.labels;
  const period = (start: MonthYear, end: MonthYear | null) =>
    formatPeriod(start, end, locale, present);

  return [
    {
      id: "work",
      items: resume.jobs.flatMap((job) =>
        job.roles.map((role) => ({
          kind: job.kind,
          title: role.title,
          org: job.org,
          logo: job.logo,
          period: period(role.start, role.end),
          current: role.end === null,
        })),
      ),
    },
    {
      id: "education",
      items: resume.education.map((item) => ({
        kind: "education" as const,
        title: item.course,
        org: `${item.org} · ${educationLevels[item.level]}`,
        logo: item.logo,
        period: period(item.start, item.end),
        current: false,
      })),
    },
    {
      id: "certificates",
      items: resume.certificates.map((cert) => ({
        kind: "certificate" as const,
        title: cert.title,
        org: cert.issuer,
        logo: cert.logo,
        href: cert.url,
        current: false,
      })),
    },
  ];
}

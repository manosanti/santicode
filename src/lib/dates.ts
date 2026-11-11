import type { Locale } from "@/i18n";

/** Month-precision date, stored as "MM/YYYY" (e.g. "02/2026"). */
export type MonthYear = `${number}/${number}`;

function toTime(value: MonthYear): number {
  const [month, year] = value.split("/").map(Number);
  return Date.UTC(year, month - 1, 1);
}

/** "02/2026" → "fev 2026" (pt-BR) / "Feb 2026" (en). */
export function formatMonthYear(value: MonthYear, locale: Locale): string {
  const date = new Date(toTime(value));
  const month = new Intl.DateTimeFormat(locale, {
    month: "short",
    timeZone: "UTC",
  })
    .format(date)
    .replace(/\.$/, "");
  return `${month} ${date.getUTCFullYear()}`;
}

/** "fev 2026 – atual". A `null` end means the period is ongoing. */
export function formatPeriod(
  start: MonthYear,
  end: MonthYear | null,
  locale: Locale,
  presentLabel: string,
): string {
  const to = end ? formatMonthYear(end, locale) : presentLabel;
  return `${formatMonthYear(start, locale)} – ${to}`;
}

/** Earliest start and latest end of a set of periods (`null` = ongoing). */
export function spanOf(
  periods: { start: MonthYear; end: MonthYear | null }[],
): { start: MonthYear; end: MonthYear | null } {
  const byTime = (a: MonthYear, b: MonthYear) => toTime(a) - toTime(b);
  const start = periods.map((p) => p.start).sort(byTime)[0];
  const ends = periods.map((p) => p.end);
  const end = ends.includes(null)
    ? null
    : (ends as MonthYear[]).sort(byTime).at(-1)!;
  return { start, end };
}

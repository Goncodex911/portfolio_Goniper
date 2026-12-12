import { getDictionary, type Locale } from "../i18n";
import type { Zone } from "../schema";

type Period = { start: string; end: string | null };

const ONGOING = "9999-12";
const enMonth = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Sort comparator, newest first: ongoing, then latest end, then latest start. "YYYY-MM" sorts as text. */
export const byNewest = (a: Period, b: Period): number =>
  (b.end ?? ONGOING).localeCompare(a.end ?? ONGOING) || b.start.localeCompare(a.start);

/** "2025-11" → "Nov 2025" (en) or "11/2025" (vi). */
const formatMonth = (ym: string, locale: Locale): string => {
  const [year, month] = [ym.slice(0, 4), ym.slice(5, 7)];
  return locale === "vi"
    ? `${month}/${year}`
    : enMonth.format(Date.UTC(Number(year), Number(month) - 1));
};

/** "Nov 2025 – Jun 2026"; an ongoing period ends with "Present"/"Hiện tại". */
export const formatPeriod = ({ start, end }: Period, locale: Locale): string =>
  `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : getDictionary(locale).time.present}`;

/** Keeps the original order; "all" returns every item. */
export const filterByZone = <T extends { zone: Zone }>(
  items: readonly T[],
  zone: Zone | "all",
): T[] => items.filter((item) => zone === "all" || item.zone === zone);

import type { Experience, Transition, TimelineItem } from '../types/passport';

const MONTH_MAP: Record<string, number> = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  sept: 9,
  oct: 10,
  nov: 11,
  dec: 12,
  spring: 3,
  summer: 6,
  fall: 9,
  autumn: 9,
  winter: 12,
};

/**
 * Extracts a robust numeric sort key from date strings like:
 * "Aug 2023", "2023-08", "Present", "Summer 2022", "Mar 2020 – Dec 2022", "Sep 2019 – Feb 2020"
 * Returns year * 100 + month (e.g., 202308). Present returns 999999.
 */
export function parseDateScore(dateStr?: string): number {
  if (!dateStr) return 0;

  const lower = dateStr.toLowerCase().trim();
  if (lower.includes('present')) {
    return 999999;
  }

  // If a range is provided (e.g. "Sep 2019 – Feb 2020" or "Jan 2023 - Jul 2023"),
  // split and examine the latter (end) part for chronological placement.
  const parts = lower.split(/[–—\-\bto\b]/i).map((p) => p.trim()).filter(Boolean);
  const target = parts.length > 1 ? parts[parts.length - 1] : parts[0] || lower;

  // Extract 4-digit year from target, or fallback to the last 4-digit year in entire string
  const targetYears = target.match(/\b(19\d{2}|20\d{2})\b/);
  let year = 0;
  if (targetYears) {
    year = parseInt(targetYears[1], 10);
  } else {
    const allYears = lower.match(/\b(19\d{2}|20\d{2})\b/g);
    if (allYears && allYears.length > 0) {
      year = parseInt(allYears[allYears.length - 1], 10);
    }
  }

  if (year === 0) return 0;

  // Extract month
  let month = 6; // default mid-year if month is unspecified
  for (const [key, val] of Object.entries(MONTH_MAP)) {
    const regex = new RegExp(`\\b${key}\\b`, 'i');
    if (regex.test(target)) {
      month = val;
      break;
    }
  }

  return year * 100 + month;
}

/**
 * Merges experiences and transitions into a unified chronological list.
 * Default is reverse chronological (most recent at the top).
 */
export function buildTimeline(
  experiences: Experience[],
  transitions: Transition[]
): TimelineItem[] {
  const items: TimelineItem[] = [];

  experiences.forEach((exp) => {
    items.push({
      type: 'experience',
      id: exp.id,
      dateKey: exp.endDate || exp.startDate,
      data: exp,
    });
  });

  transitions.forEach((trans) => {
    items.push({
      type: 'transition',
      id: trans.id,
      dateKey: trans.date,
      data: trans,
    });
  });

  // Sort descending by calculated date score
  return items.sort((a, b) => {
    const scoreA = parseDateScore(a.dateKey);
    const scoreB = parseDateScore(b.dateKey);
    return scoreB - scoreA;
  });
}

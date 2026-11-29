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
  oct: 10,
  nov: 11,
  dec: 12,
  spring: 3,
  summer: 6,
  fall: 9,
  autumn: 9,
  winter: 12,
};

const DISPLAY_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats an ISO date string into Indian-friendly DD MMM YYYY (e.g. "29 Nov 2026").
 */
export function formatIndianDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  const day = String(d.getDate()).padStart(2, '0');
  const month = DISPLAY_MONTHS[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

/**
 * Extracts a numeric sort key from date strings like:
 * "03 Mar 2025", "Aug 2023", "2023-08", "Present",
 * "15 Oct 2022 – 15 Jun 2023", "2020–2022"
 * Returns year * 10000 + month * 100 + day (e.g., 20250303). "Present" returns 99999999.
 */
export function parseDateScore(dateStr?: string): number {
  if (!dateStr) return 0;

  const lower = dateStr.toLowerCase().trim();
  if (lower.includes('present')) {
    return 99999999;
  }

  // Split range expressions (e.g. "15 Oct 2022 – 15 Jun 2023", "2020–2022", "Jan 2023 to Jul 2023")
  // without breaking ISO dates like "2023-08".
  const parts = lower
    .split(/(?:\s*[–—]\s*|\s+-\s+|\s+\bto\b\s+|(?<=\d{4})-(?=\d{4}))/i)
    .map((p) => p.trim())
    .filter(Boolean);
  const target = parts.length > 1 ? parts[parts.length - 1] : parts[0] || lower;

  // Handle ISO YYYY-MM-DD or YYYY-MM format directly if present
  const isoMatch = target.match(/\b(19\d{2}|20\d{2})-(0?[1-9]|1[0-2])(?:-(0?[1-9]|[12]\d|3[01]))?\b/);
  if (isoMatch) {
    const y = parseInt(isoMatch[1], 10);
    const m = parseInt(isoMatch[2], 10);
    const d = isoMatch[3] ? parseInt(isoMatch[3], 10) : 15;
    return y * 10000 + m * 100 + d;
  }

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

  // Extract month prefix (matches "Aug", "August", "Sept", "September", etc.)
  let month = 6; // default mid-year if month is unspecified
  for (const [key, val] of Object.entries(MONTH_MAP)) {
    const regex = new RegExp(`\\b${key}`, 'i');
    if (regex.test(target)) {
      month = val;
      break;
    }
  }

  // Extract 1-2 digit day after stripping out 4-digit years
  const targetWithoutYears = target.replace(/\b(19\d{2}|20\d{2})\b/g, '');
  const dayMatch = targetWithoutYears.match(/\b(0?[1-9]|[12]\d|3[01])\b/);
  const day = dayMatch ? parseInt(dayMatch[1], 10) : 15;

  return year * 10000 + month * 100 + day;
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

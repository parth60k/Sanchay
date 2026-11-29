import type { Experience, Transition, TimelineItem } from '../types/passport';

/**
 * Extracts a rough year/date comparison key from strings like:
 * "Aug 2023", "2023-08", "Summer 2022", "Mar 2020", "2016", etc.
 */
export function parseDateToYear(dateStr?: string): number {
  if (!dateStr) return 0;
  if (dateStr.toLowerCase().includes('present')) {
    return 9999;
  }
  const match = dateStr.match(/\b(19\d{2}|20\d{2})\b/);
  if (match) {
    return parseInt(match[1], 10);
  }
  return 0;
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

  // Sort descending by parsed year
  return items.sort((a, b) => {
    const yearA = parseDateToYear(a.dateKey);
    const yearB = parseDateToYear(b.dateKey);
    return yearB - yearA;
  });
}

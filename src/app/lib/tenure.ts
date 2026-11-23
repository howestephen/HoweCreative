/** Career dates live here so no figure on the site has to be hand-updated. */
export const CAREER_START = new Date(2005, 4, 1); // May 2005, Good Salon Guide
/** Whole months elapsed between two dates, not counting a partial final month. */
function monthsBetween(start: Date, end: Date): number {
  let months =
    (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  if (end.getDate() < start.getDate()) months -= 1;
  return Math.max(0, months);
}

/** Whole years elapsed, for coarser copy like "21 years". */
export function yearsSince(start: Date, now: Date = new Date()): number {
  return Math.floor(monthsBetween(start, now) / 12);
}

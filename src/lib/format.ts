/** "Apr 2025 - Apr 2025" -> "Apr 2025"; "Sep 2022 — Jun 2025" -> "Sep 2022 – Jun 2025" */
export function formatPeriod(period: string): string {
  const [start, end] = period.split(/\s+[-–—]\s+/);
  return !end || start === end ? start : `${start} – ${end}`;
}

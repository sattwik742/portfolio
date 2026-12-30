export interface HeatmapDay {
  key: string;
  label: string;
  count: number;
}

export function formatShortDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatDateRange(
  start: string | null,
  end: string | null
): string {
  if (!start || !end) return "No active streak yet";
  if (start === end) return formatShortDate(start);
  const s = new Date(`${start}T00:00:00Z`);
  const e = new Date(`${end}T00:00:00Z`);
  const sLabel = s.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const eLabel = e.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${sLabel} – ${eLabel}`;
}

export function buildCalendarWeeks(
  calendar: Record<string, number>,
  weeksCount = 26
): HeatmapDay[][] {
  const dayCounts = new Map<string, number>();
  for (const [ts, count] of Object.entries(calendar)) {
    const ms = Number(ts) * 1000;
    if (!Number.isFinite(ms)) continue;
    const key = new Date(ms).toISOString().slice(0, 10);
    dayCounts.set(key, (dayCounts.get(key) ?? 0) + count);
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  const totalDays = weeksCount * 7;
  const endOffset = 6 - today.getUTCDay();
  const start = new Date(today);
  start.setUTCDate(today.getUTCDate() - (totalDays - 1) + endOffset);

  const weeks: HeatmapDay[][] = [];
  for (let w = 0; w < weeksCount; w++) {
    const week: HeatmapDay[] = [];
    for (let d = 0; d < 7; d++) {
      const curr = new Date(start);
      curr.setUTCDate(start.getUTCDate() + w * 7 + d);
      const key = curr.toISOString().slice(0, 10);
      const isFuture = curr.getTime() > today.getTime();
      const count = isFuture ? -1 : (dayCounts.get(key) ?? 0);
      const label = curr.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
      week.push({ key, label, count });
    }
    weeks.push(week);
  }
  return weeks;
}

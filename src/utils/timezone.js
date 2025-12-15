// src/utils/timezone.js
export function getZonedDayRangeUtcMillis(tz, anchorDate = new Date()) {
  // anchorDate is a Date (JS local)
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(anchorDate);

  const y = parts.find(p => p.type === "year").value;
  const m = parts.find(p => p.type === "month").value;
  const d = parts.find(p => p.type === "day").value;

  const startGuessUtc = new Date(`${y}-${m}-${d}T00:00:00.000Z`);

  const tzParts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hour12: false,
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  }).formatToParts(startGuessUtc);

  const hh = +tzParts.find(p => p.type === "hour").value;
  const mm = +tzParts.find(p => p.type === "minute").value;
  const ss = +tzParts.find(p => p.type === "second").value;

  const deltaMs = ((hh * 3600) + (mm * 60) + ss) * 1000;
  const startUtc = startGuessUtc.getTime() - deltaMs;
  const endUtc = startUtc + (24 * 60 * 60 * 1000) - 1;

  return { startUtc, endUtc, y, m, d };
}

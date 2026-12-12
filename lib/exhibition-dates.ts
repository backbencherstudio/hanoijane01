export const EXPO_DATE_LABEL = "8–9 January 2027";

// Event settings store calendar dates at UTC midnight.
const exhibitionDateFormatter = new Intl.DateTimeFormat("en-IE", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatExhibitionDateRange(
  startedAt?: string | null,
  endedAt?: string | null,
) {
  if (!startedAt || !endedAt) return;

  const start = Date.parse(startedAt);
  const end = Date.parse(endedAt);
  if (!(start <= end)) return;

  return exhibitionDateFormatter.formatRange(start, end);
}

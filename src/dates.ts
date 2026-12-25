const istanbul = { timeZone: "Europe/Istanbul" } as const;

export function formatHeartDate(iso: string) {
  const parts = new Intl.DateTimeFormat("tr-TR", {
    ...istanbul,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(new Date(iso));

  const day = parts.find((part) => part.type === "day")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const year = parts.find((part) => part.type === "year")?.value ?? "";
  return `${day}.${month}.${year}`;
}

export function formatLongDate(iso: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    ...istanbul,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

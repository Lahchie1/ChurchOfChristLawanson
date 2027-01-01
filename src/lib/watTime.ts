export function getWatNow(): Date {
  const now = new Date();
  const watString = now.toLocaleString("en-US", { timeZone: "Africa/Lagos" });
  return new Date(watString);
}

export function getWatYear(): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Lagos",
    year: "numeric",
  }).formatToParts(new Date());
  const yearPart = parts.find((p) => p.type === "year");
  return yearPart ? Number(yearPart.value) : new Date().getFullYear();
}

import { hours } from "@/content/site";

export function formatHour(h: number): string {
  if (h === 0) return "12am";
  if (h === 12) return "12pm";
  return h < 12 ? `${h}am` : `${h - 12}pm`;
}

/** Current day of week and fractional hour in Perth, whatever the visitor's timezone. */
export function perthNow(date = new Date()): { day: number; hour: number } {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Perth",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const day = days.indexOf(get("weekday"));
  const hour = Number(get("hour")) + Number(get("minute")) / 60;
  return { day, hour };
}

export type OpenStatus = {
  open: boolean;
  /** Short status, e.g. "Open now" */
  headline: string;
  /** e.g. "Closes at 8pm" */
  detail: string;
  /** Written like the directions on a medicine label. */
  directions: string;
};

export function openStatus(now = perthNow()): OpenStatus {
  const today = hours[now.day];
  if (today.open !== null && today.close !== null) {
    if (now.hour >= today.open && now.hour < today.close) {
      return {
        open: true,
        headline: "Open now",
        detail: `Closes at ${formatHour(today.close)} today`,
        directions: `Come in any time before ${formatHour(today.close)} today.`,
      };
    }
    if (now.hour < today.open) {
      return {
        open: false,
        headline: "Closed now",
        detail: `Opens at ${formatHour(today.open)} today`,
        directions: `Come in from ${formatHour(today.open)} today.`,
      };
    }
  }
  for (let i = 1; i <= 7; i++) {
    const d = hours[(now.day + i) % 7];
    if (d.open !== null) {
      const when = i === 1 ? "tomorrow" : d.day;
      return {
        open: false,
        headline: "Closed now",
        detail: `Opens at ${formatHour(d.open)} ${when}`,
        directions: `Come in from ${formatHour(d.open)} ${when}.`,
      };
    }
  }
  return { open: false, headline: "Closed", detail: "", directions: "" };
}

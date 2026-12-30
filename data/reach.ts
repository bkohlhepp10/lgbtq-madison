// How long the bus takes from each neighborhood to free or low-cost HIV testing.
// The numbers in reach.json are worked out by scripts/bus-times.mjs.
import rows from "./reach.json";

export type Reach = { name: string; lat: number; lng: number; stop: number; minutes: number | null; clinic: string | null; routes: string[] };
export const REACH = rows as Reach[];

export const BANDS = [
  { id: "near", label: "30 minutes or less", upTo: 30, color: "#157A4E", edge: "#ffffff", size: 7 },
  { id: "mid", label: "31 to 45 minutes", upTo: 45, color: "#FFCB2E", edge: "#12284B", size: 8 },
  { id: "far", label: "46 to 60 minutes", upTo: 60, color: "#F58220", edge: "#12284B", size: 9 },
  { id: "over", label: "More than an hour", upTo: 999, color: "#C8202F", edge: "#ffffff", size: 10 },
  { id: "none", label: "No all-day bus within a 20-minute walk", upTo: -1, color: "#12284B", edge: "#ffffff", size: 10 },
];
export const bandOf = (r: Reach) => (r.minutes === null ? BANDS[4] : BANDS.find((b) => r.minutes! <= b.upTo)!);
export const minutesText = (r: Reach, t: (s: string, v?: any) => string) =>
  r.minutes === null ? t("no all-day bus nearby") : t("about {n} minutes", { n: r.minutes });

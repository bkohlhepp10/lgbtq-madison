type P = { lat?: number; lng?: number };
export const miles = (a: P, b: P) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat! - a.lat!) / 2) ** 2 + Math.cos(r(a.lat!)) * Math.cos(r(b.lat!)) * Math.sin(r(b.lng! - a.lng!) / 2) ** 2;
  return 7918 * Math.asin(Math.sqrt(h));
};
// Streets aren't straight lines, so add 30 percent, at 3 miles an hour.
export const walkMinutes = (a: P, b: P) => Math.max(1, Math.round(((miles(a, b) * 1.3) / 3) * 60));

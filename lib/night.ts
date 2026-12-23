import { Place, placeById } from "../data/places";
import { miles } from "./geo";

export const VIBES = [
  { id: "dance", label: "Dancing", stops: [
    { title: "Start with food", ids: ["dvino", "rigby", "square-wine"] },
    { title: "Warm up", ids: ["woofs", "shamrock", "cardinal-bar"] },
    { title: "Dance", ids: ["sotto", "cardinal-bar"] } ] },
  { id: "chill", label: "Low-key", stops: [
    { title: "Coffee first", ids: ["forward-craft", "cargo-coffee", "mother-fools", "fair-trade-coffee"] },
    { title: "Something to do", ids: ["room-of-ones-own", "square-wine", "leopolds"] },
    { title: "One last drink", ids: ["herbiery", "giant-jones", "shamrock"] } ] },
  { id: "date", label: "A date", stops: [
    { title: "Wine to break the ice", ids: ["square-wine", "giant-jones"] },
    { title: "Dinner", ids: ["dvino", "rigby"] },
    { title: "Keep it going", ids: ["cardinal-bar", "stageq", "high-noon-saloon"] } ] },
  { id: "sober", label: "No alcohol", stops: [
    { title: "Coffee and a treat", ids: ["mother-fools", "fair-trade-coffee", "shop-by-ebns"] },
    { title: "Something to see", ids: ["gscc", "stageq", "room-of-ones-own"] } ] },
] as const;
export type Vibe = (typeof VIBES)[number]["id"];

type Plan = { stops: { title: string; place: Place }[]; miles: number };

// Tries every combination and keeps the ones that are easy to walk.
export function plans(vibe: Vibe): Plan[] {
  const v = VIBES.find((x) => x.id === vibe)!;
  let combos: Place[][] = [[]];
  for (const s of v.stops) {
    combos = combos.flatMap((c) => s.ids.map((id) => placeById(id)!).filter((p) => !c.includes(p)).map((p) => [...c, p]));
  }
  const sorted = combos
    .map((c) => ({
      stops: c.map((place, i) => ({ title: v.stops[i].title, place })),
      miles: c.slice(1).reduce((n, p, i) => n + miles(c[i], p), 0),
    }))
    .sort((a, b) => a.miles - b.miles);
  const close = sorted.filter((p) => p.miles <= 1.05);
  return (close.length ? close : sorted.slice(0, 1)).slice(0, 6);
}

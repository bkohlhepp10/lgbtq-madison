// Lists English text that has no Spanish yet. Run: node scripts/check-spanish.mjs
import { readFileSync, readdirSync } from "node:fs";
import { ES } from "../data/es.ts";
import { PLACES, NEEDS, TIES, CLOSED } from "../data/places.ts";
import { SPOTS, EVENTS } from "../data/history.ts";
import { TOUR } from "../data/tour.ts";
import { PEOPLE } from "../data/people.ts";
import { CARE, CARE_NEEDS } from "../data/care.ts";

const need = new Set();
const add = (...x) => x.flat().forEach((s) => s && need.add(s));
for (const p of PLACES) add(p.kind, p.about, p.why, p.notice);
for (const n of NEEDS) add(n.label, n.short);
add(Object.values(TIES), CLOSED.map((c) => c.when));
SPOTS.forEach((s) => add(s.note));
EVENTS.forEach((e) => add(e.text));
TOUR.forEach((s) => add(s.title, s.story, s.today));
CARE.forEach((c) => add(c.cost, c.gettingIn, c.hours, c.note, c.sources.map((s) => s.label)));
CARE_NEEDS.forEach((n) => add(n.label, n.about));
PEOPLE.forEach((p) => add(p.years, p.known, p.story, p.see?.label));
for (const m of readFileSync("data/reach.ts", "utf8").matchAll(/(?:label: |\bt\()"([^"]+)"/g)) add(m[1]);
const files = [...readdirSync("components").map((f) => `components/${f}`), ...readdirSync("pages").filter((f) => f.endsWith(".tsx")).map((f) => `pages/${f}`), "pages/place/[id].tsx"];
for (const f of files) {
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/\bt\(("(?:[^"\\]|\\.)*")/g)) add(JSON.parse(m[1]));
  for (const m of src.matchAll(/\bt\([^"()]*\? ("(?:[^"\\]|\\.)*") : ("(?:[^"\\]|\\.)*")/g)) add(JSON.parse(m[1]), JSON.parse(m[2]));
  // Lists written at the top of a page.
  if (!f.includes("santiago")) for (const m of src.matchAll(/\b(?:about|when|what|where|who|extra|title|label): ("(?:[^"\\]|\\.)*")/g)) add(JSON.parse(m[1]));
}
for (const m of readFileSync("lib/night.ts", "utf8").matchAll(/(?:title|label): "([^"]+)"/g)) add(m[1]);
for (const m of readFileSync("lib/search.ts", "utf8").matchAll(/label: "([^"]+)"/g)) add(m[1]);
const missing = [...need].filter((s) => !(s in ES));
console.log(missing.length ? missing.map((s) => JSON.stringify(s)).join("\n") : "Everything has a Spanish version.");
process.exitCode = missing.length ? 1 : 0;

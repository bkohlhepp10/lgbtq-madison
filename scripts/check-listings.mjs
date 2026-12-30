// Visits every link in the guide and lists what needs a look.
// Run it yourself with: node scripts/check-listings.mjs
import { PLACES } from "../data/places.ts";
import { SANTIAGO } from "../data/santiago.ts";
import { EVENTS } from "../data/history.ts";

const OLD_DAYS = 120;
const links = new Map();
const add = (url, who) => url && links.set(url, [...new Set([...(links.get(url) ?? []), who])]);
for (const p of PLACES) { add(p.url, p.name); add(p.source?.url, `${p.name} (source)`); }
for (const p of SANTIAGO) { add(p.url, p.name); add(p.source.url, `${p.name} (source)`); }
for (const e of EVENTS) add(e.url, `History, ${e.year}`);

const visit = async (url) => {
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(20000), headers: { "User-Agent": "Mozilla/5.0 (compatible; OutInMadisonLinkCheck; +https://github.com/bkohlhepp10/lgbtq-madison)" } });
      await r.body?.cancel();
      if (r.status === 404 || r.status === 410) return "gone";
      return r.ok ? "ok" : "unsure";
    } catch (e) {
      if (i) return ["ENOTFOUND", "ERR_TLS_CERT_ALTNAME_INVALID"].includes(e.cause?.code) ? "gone" : "unsure";
    }
  }
};

const gone = [], unsure = [], queue = [...links];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let next; (next = queue.shift()); ) {
    const s = await visit(next[0]);
    if (s === "gone") gone.push(next);
    if (s === "unsure") unsure.push(next);
  }
}));
const old = PLACES.filter((p) => (Date.now() - Date.parse(p.checked)) / 864e5 > OLD_DAYS);

const line = ([u, who]) => `- [ ] ${who.join(", ")}: ${u}`;
const out = [`Checked ${links.size} links on ${new Date().toISOString().slice(0, 10)}.`];
if (gone.length) out.push("", "## Broken links", "The place may have closed or moved.", "", ...gone.map(line));
if (old.length) out.push("", `## Not checked in ${OLD_DAYS} days`, "", ...old.map((p) => `- [ ] ${p.name} (last checked ${p.checked})`));
if (unsure.length) out.push("", "## Couldn't tell", "These sites block automatic checks or didn't answer. They're usually fine.", "", ...unsure.map(line));
console.log(out.join("\n"));
process.exitCode = gone.length || old.length ? 1 : 0;

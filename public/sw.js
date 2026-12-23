// Only runs for people who choose "Save this guide for offline".
const C = "pride-guide-v3";
const PAGES = ["/", "/help", "/plan", "/history", "/tour", "/people", "/santiago", "/events", "/resources", "/coming-out", "/about", "/icon.svg", "/skyline.svg"];
const ALL = [...PAGES, ...PAGES.filter((p) => !p.endsWith(".svg")).map((p) => (p === "/" ? "/es" : "/es" + p))];

// Saves a file only while the offline copy exists, so removing it really removes it.
const keep = async (key, res) => { if (await caches.has(C)) (await caches.open(C)).put(key, res); };

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("message", (e) => {
  if (!e.data || !e.data.save) return;
  e.waitUntil((async () => {
    try {
      const c = await caches.open(C);
      const assets = new Set(e.data.save);
      for (const p of ALL) {
        const r = await fetch(p);
        if (!r.ok) throw new Error(p);
        await c.put(p, r.clone());
        // Save the scripts, styles and fonts that each page asks for.
        for (const m of (await r.text()).matchAll(/\/_next\/static\/[^"'\\ )]+/g)) assets.add(new URL(m[0], location.origin).href);
      }
      await Promise.all([...assets].map(async (u) => { const r = await fetch(u); if (r.ok) await c.put(u, r); }));
      e.ports[0].postMessage("ok");
    } catch {
      e.ports[0].postMessage("no");
    }
  })());
});

self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/") || u.pathname.startsWith("/_vercel/")) return;
  if (u.pathname.startsWith("/_next/static/")) {
    e.respondWith(caches.match(e.request, { ignoreVary: true }).then((hit) => hit || fetch(e.request).then((r) => {
      if (r.ok) { const copy = r.clone(); keep(e.request, copy); }
      return r;
    })));
    return;
  }
  // Pages: always try the network first, so listings are never stale while online.
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && e.request.mode === "navigate") { const copy = r.clone(); keep(u.pathname, copy); }
    return r;
  }).catch(async () => {
    const hit = await caches.match(u.pathname, { ignoreVary: true });
    if (hit) return hit;
    if (e.request.mode === "navigate") return (await caches.match(u.pathname.startsWith("/es") ? "/es" : "/", { ignoreVary: true })) || Response.error();
    return Response.error();
  }));
});

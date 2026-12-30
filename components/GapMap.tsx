import { useEffect, useRef } from "react";
import type { CircleMarker, Map as LMap } from "leaflet";
import { useT } from "../lib/i18n";
import { BANDS, bandOf, minutesText, REACH, type Reach } from "../data/reach";
import { CARE } from "../data/care";

// One dot for the middle of each neighborhood, colored by how long the bus takes.
export default function GapMap({ selected, onSelect }: { selected: string | null; onSelect: (name: string) => void }) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const dots = useRef<Record<string, CircleMarker>>({});
  const pick = useRef(onSelect);
  pick.current = onSelect;
  const now = useRef(selected);
  now.current = selected;

  const paint = (r: Reach, on: boolean) => {
    const b = bandOf(r);
    dots.current[r.name]?.setStyle({ color: on ? "#12284B" : b.edge, weight: on ? 5 : 2 }).setRadius(on ? b.size + 4 : b.size);
  };

  useEffect(() => {
    let dead = false;
    let ro: ResizeObserver | undefined;
    import("leaflet").then((mod) => {
      const L = (mod as any).default ?? mod;
      if (dead || !box.current) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const m: LMap = L.map(box.current, { scrollWheelZoom: false, zoomAnimation: !still, fadeAnimation: !still, zoomSnap: 0.5 });
      map.current = m;
      const all = REACH.map((r) => [r.lat, r.lng] as [number, number]);
      m.fitBounds(all as any, { padding: [14, 14] });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(m);
      for (const r of REACH) {
        const b = bandOf(r);
        const dot: CircleMarker = L.circleMarker([r.lat, r.lng], { radius: b.size, color: b.edge, weight: 2, fillColor: b.color, fillOpacity: 1 });
        dot.bindTooltip(document.createTextNode(`${r.name}: ${minutesText(r, t)}`) as any, { direction: "top", offset: [0, -8] });
        dot.on("click", () => pick.current(r.name));
        dot.addTo(m);
        dots.current[r.name] = dot;
      }
      for (const c of CARE.filter((x) => REACH.some((r) => r.clinic === x.id))) {
        L.marker([c.lat, c.lng], { icon: L.divIcon({ className: "clinic-pin", html: "+", iconSize: [26, 26] }), title: c.name, alt: c.name, keyboard: false, zIndexOffset: 1000 }).addTo(m);
      }
      ro = new ResizeObserver(() => m.invalidateSize());
      ro.observe(box.current);
      const cur = REACH.find((r) => r.name === now.current);
      if (cur) paint(cur, true);
    });
    return () => { dead = true; ro?.disconnect(); map.current?.remove(); map.current = null; dots.current = {}; };
  }, []);

  useEffect(() => {
    REACH.forEach((r) => paint(r, r.name === selected));
    const dot = selected && dots.current[selected];
    if (dot && map.current) {
      dot.bringToFront();
      if (!map.current.getBounds().pad(-0.1).contains(dot.getLatLng())) map.current.panTo(dot.getLatLng());
    }
  }, [selected]);

  return <div ref={box} className="map" role="region" aria-label={t("Map of bus times. Every neighborhood on it is also in the list.")} />;
}

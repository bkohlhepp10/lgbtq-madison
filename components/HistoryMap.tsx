import { useT } from "../lib/i18n";
import { useEffect, useRef } from "react";
import type { LayerGroup, Map as LMap } from "leaflet";
import { SPOTS, openIn, type Spot } from "../data/history";

export default function HistoryMap({ year, pick, onPick }: { year: number; pick: string | null; onPick: (n: string) => void }) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const lib = useRef<any>(null);
  const cb = useRef(onPick);
  cb.current = onPick;
  const now = useRef({ year, pick });
  now.current = { year, pick };

  const draw = () => {
    const L = lib.current;
    if (!L || !layer.current) return;
    const { year, pick } = now.current;
    layer.current.clearLayers();
    const seen: Record<string, number> = {};
    SPOTS.filter((s) => openIn(s, year)).forEach((s: Spot) => {
      const k = `${s.lat},${s.lng}`;
      const n = (seen[k] = (seen[k] ?? -1) + 1);
      const fresh = s.spans.some(([a]) => a === year);
      const leaving = s.spans.some(([, b]) => b === year && year !== 2026);
      L.circleMarker([s.lat, s.lng + n * 0.0006], {
        radius: s.name === pick ? 14 : fresh ? 12 : 9,
        color: s.name === pick ? "#1B1448" : "#fff",
        weight: s.name === pick ? 4 : 2,
        fillColor: fresh ? "#FFC21F" : leaving ? "#615B86" : "#E3203F",
        fillOpacity: 1,
      })
        .bindTooltip(document.createTextNode(s.name), { direction: "top", offset: [0, -8] })
        .on("click", () => cb.current(s.name))
        .addTo(layer.current);
    });
  };

  useEffect(() => {
    let dead = false;
    let ro: ResizeObserver | undefined;
    import("leaflet").then((mod) => {
      const L = (mod as any).default ?? mod;
      if (dead || !box.current) return;
      lib.current = L;
      const m: LMap = L.map(box.current, { scrollWheelZoom: false }).setView([43.0765, -89.382], window.innerWidth < 700 ? 13 : 14);
      map.current = m;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(m);
      layer.current = L.layerGroup().addTo(m);
      ro = new ResizeObserver(() => m.invalidateSize());
      ro.observe(box.current);
      draw();
    });
    return () => { dead = true; ro?.disconnect(); map.current?.remove(); layer.current = null; lib.current = null; };
  }, []);
  useEffect(draw, [year, pick]);

  return <div ref={box} className="map short" role="region" aria-label={t("Map of bars open in the chosen year. The same bars are in the list.")} />;
}

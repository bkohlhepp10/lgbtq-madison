import { useT } from "../lib/i18n";
import { useEffect, useRef } from "react";
import type { CircleMarker, LayerGroup, Map as LMap } from "leaflet";
import type { Place, Need } from "../data/places";

export const PIN: Record<Need, string> = {
  night: "#E3203F",
  food: "#FF7A1A",
  shop: "#FFC21F",
  people: "#0A8255",
  health: "#1F63F0",
  faith: "#9238E0",
};

export default function PlaceMap({
  places,
  selected,
  onSelect,
  me,
  fit = false,
  route = false,
}: {
  places: Place[];
  selected: string | null;
  onSelect: (id: string) => void;
  me: [number, number] | null;
  fit?: boolean;
  route?: boolean;
}) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const pins = useRef<Record<string, CircleMarker>>({});
  const select = useRef(onSelect);
  select.current = onSelect;
  const latest = useRef({ places, selected, me });
  latest.current = { places, selected, me };
  const draw = useRef<() => void>(() => {});
  // Zooms so that every pin is in view.
  const frame = useRef(() => {
    const pts = latest.current.places.filter((p) => p.lat != null).map((p) => [p.lat!, p.lng!] as [number, number]);
    if (pts.length) map.current?.fitBounds(pts, { padding: [45, 45], maxZoom: 16 });
  });

  useEffect(() => {
    let dead = false;
    let ro: ResizeObserver | undefined;
    import("leaflet").then((mod) => {
      const L = (mod as any).default ?? mod;
      if (dead || !box.current) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const m: LMap = L.map(box.current, { scrollWheelZoom: false, zoomAnimation: !still, fadeAnimation: !still }).setView([43.0765, -89.384], 13);
      map.current = m;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(m);
      layer.current = L.layerGroup().addTo(m);
      ro = new ResizeObserver(() => m.invalidateSize());
      ro.observe(box.current);

      draw.current = () => {
        const { places, selected, me } = latest.current;
        layer.current!.clearLayers();
        pins.current = {};
        // A straight dashed line shows the order of stops, not the exact streets.
        if (route) {
          L.polyline(places.map((p) => [p.lat!, p.lng!] as [number, number]), { color: "#1B1448", weight: 3, dashArray: "4 8", interactive: false }).addTo(layer.current!);
        }
        const seen: Record<string, number> = {};
        for (const p of places) {
          if (p.lat == null || p.lng == null) continue;
          // Nudge places that share an address, so each pin can be tapped.
          const key = `${p.lat},${p.lng}`;
          const n = (seen[key] = (seen[key] ?? -1) + 1);
          const pin: CircleMarker = L.circleMarker([p.lat, p.lng + n * 0.00035], {
            radius: p.id === selected ? 13 : 8,
            color: p.id === selected ? "#1B1448" : "#ffffff",
            weight: p.id === selected ? 4 : 2,
            fillColor: PIN[p.need],
            fillOpacity: 1,
          });
          pin.bindTooltip(document.createTextNode(p.name) as any, { direction: "top", offset: [0, -8] });
          pin.on("click", () => select.current(p.id));
          pin.addTo(layer.current!);
          pins.current[p.id] = pin;
        }
        if (me) {
          L.circleMarker(me, { radius: 7, color: "#1B1448", weight: 3, fillColor: "#fff", fillOpacity: 1 })
            .bindTooltip("You are here")
            .addTo(layer.current!);
        }
      };
      draw.current();
      if (fit) frame.current();
    });
    return () => {
      dead = true;
      ro?.disconnect();
      map.current?.remove();
      map.current = null;
      draw.current = () => {};
    };
  }, []);

  // Redraw when the list or the selection changes.
  const ids = places.map((p) => p.id).join();
  useEffect(() => {
    if (fit) frame.current();
  }, [ids, fit]);
  useEffect(() => {
    draw.current();
    const pin = selected && pins.current[selected];
    if (pin && map.current) {
      pin.bringToFront();
      pin.openTooltip();
      if (!map.current.getBounds().pad(-0.15).contains(pin.getLatLng())) map.current.panTo(pin.getLatLng());
    }
  }, [ids, selected, me]);

  return <div ref={box} className="map" role="region" aria-label={t("Map of places. Every place on it is also in the list.")} />;
}

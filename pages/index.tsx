import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState } from "react";
import Layout from "../components/Layout";
import PlaceMap from "../components/PlaceMap";
import PlaceRow from "../components/PlaceRow";
import { useSaved } from "../components/saved";
import { NEEDS, Need, PLACES, Place } from "../data/places";

const count = (n: Need) => PLACES.filter((p) => p.need === n).length;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g, "");

const milesFrom = (a: [number, number], p: Place) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const h =
    Math.sin(r(p.lat! - a[0]) / 2) ** 2 +
    Math.cos(r(a[0])) * Math.cos(r(p.lat!)) * Math.sin(r(p.lng! - a[1]) / 2) ** 2;
  return 7918 * Math.asin(Math.sqrt(h));
};

export default function Home() {
  const router = useRouter();
  const { saved } = useSaved();
  const [need, setNeed] = useState<Need | null>(null);
  const [q, setQ] = useState("");
  const [ours, setOurs] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [shared, setShared] = useState<string[] | null>(null);
  const [view, setView] = useState<"list" | "map">("list");
  const [selected, setSelected] = useState<string | null>(null);
  const [me, setMe] = useState<[number, number] | null>(null);
  const [msg, setMsg] = useState("");
  const results = useRef<HTMLElement>(null);
  const mapBox = useRef<HTMLDivElement>(null);

  // Read the address bar once, so links to a filtered or shared list work.
  useEffect(() => {
    if (!router.isReady) return;
    const { need: n, view: v, list } = router.query;
    if (typeof n === "string" && NEEDS.some((x) => x.id === n)) setNeed(n as Need);
    if (v === "map") setView("map");
    if (typeof list === "string") setShared(list.split(",").filter((id) => PLACES.some((p) => p.id === id)));
    if (n || v || list) requestAnimationFrame(() => results.current?.scrollIntoView());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady]);

  const shown = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    const list = PLACES.filter((p) => {
      if (shared && !shared.includes(p.id)) return false;
      if (need && p.need !== need) return false;
      if (ours && p.tie === "welcoming") return false;
      if (onlySaved && !saved.includes(p.id)) return false;
      const text = norm(`${p.name} ${p.kind} ${p.about} ${p.why} ${p.address ?? ""}`);
      return words.every((w) => text.includes(w));
    });
    if (me) {
      const far = (p: Place) => (p.lat == null ? Infinity : milesFrom(me, p));
      list.sort((a, b) => (far(a) === far(b) ? 0 : far(a) - far(b)));
    }
    return list;
  }, [q, need, ours, onlySaved, saved, shared, me]);

  const mapped = shown.filter((p) => p.lat != null).length;

  const pick = (n: Need | null, jump = false) => {
    setNeed(n);
    setSelected(null);
    window.history.replaceState(window.history.state, "", n ? `/?need=${n}` : "/");
    if (jump) results.current?.scrollIntoView();
  };

  const clear = () => {
    setQ(""); setOurs(false); setOnlySaved(false); setShared(null); pick(null);
  };

  const nearMe = () => {
    if (me) { setMe(null); setMsg(""); return; }
    if (!navigator.geolocation) { setMsg("This browser can't share a location."); return; }
    setMsg("Finding you…");
    navigator.geolocation.getCurrentPosition(
      (p) => { setMe([p.coords.latitude, p.coords.longitude]); setMsg("Sorted by distance. Your location stays on this device."); },
      () => setMsg("Your location is off. Turn it on for this site in your browser settings, then try again."),
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  const share = async () => {
    const url = `${window.location.origin}/?list=${saved.join(",")}`;
    try {
      if (navigator.share) await navigator.share({ title: "My Pride Guide list", url });
      else { await navigator.clipboard.writeText(url); setMsg("Link copied."); }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMsg(`Copy this link: ${url}`);
    }
  };

  const showOnMap = (id: string) => {
    setView("map");
    setSelected(id);
    if (window.innerWidth < 960) requestAnimationFrame(() => mapBox.current?.scrollIntoView({ block: "center" }));
  };

  const fromPin = (id: string) => {
    setSelected(id);
    if (window.innerWidth >= 960) document.getElementById(`p-${id}`)?.scrollIntoView({ block: "center" });
  };

  const current = selected ? shown.find((p) => p.id === selected) : undefined;

  return (
    <Layout
      title="The Pride Guide: LGBTQ+ places in Madison, Wisconsin"
      description={`${PLACES.length} LGBTQ+ places, groups and services in Madison, on one map. Every listing says why it's here and when it was checked.`}
    >
      <section className="hero">
        <h1>What do you need in queer Madison?</h1>
        <ul className="flag">
          {NEEDS.map((n) => (
            <li key={n.id}>
              <button className={`stripe n-${n.id}`} aria-pressed={need === n.id} onClick={() => pick(n.id, true)}>
                <span className="s-label">{n.label}</span>
                <span className="s-count">{count(n.id)}<span className="sr"> places</span></span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section ref={results} className="results" aria-label="Places">
        <div className="tools">
          <div className="chips" role="group" aria-label="Filter by need">
            <button className="chip" aria-pressed={!need} onClick={() => pick(null)}>All</button>
            {NEEDS.map((n) => (
              <button key={n.id} className={`chip n-${n.id}`} aria-pressed={need === n.id} onClick={() => pick(need === n.id ? null : n.id)}>
                {n.short}
              </button>
            ))}
          </div>
          <div className="line">
            <label className="search">
              <span className="sr">Search places</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search drag, coffee, PrEP…" />
            </label>
            <button className="opt" aria-pressed={ours} onClick={() => setOurs(!ours)}>LGBTQ+ run only</button>
            <button className="opt" aria-pressed={!!me} onClick={nearMe}>Near me</button>
            <button className="opt" aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}>Saved ({saved.length})</button>
            <div className="views" role="group" aria-label="View">
              <button aria-pressed={view === "list"} onClick={() => setView("list")}>List</button>
              <button aria-pressed={view === "map"} onClick={() => setView("map")}>Map</button>
            </div>
          </div>
        </div>

        {shared && (
          <p className="banner">
            Someone shared this list with you. <button className="link" onClick={clear}>See every place</button>
          </p>
        )}
        <p className="status" role="status">
          {shown.length} {shown.length === 1 ? "place" : "places"}, {mapped} on the map. {msg}
        </p>
        {onlySaved && saved.length > 0 && <button className="opt share" onClick={share}>Share my list</button>}

        <div className={`split v-${view}`}>
          <div className="col-list">
            {shown.length ? (
              <ul className="rows">
                {shown.map((p) => (
                  <PlaceRow key={p.id} place={p} selected={p.id === selected} onMap={showOnMap}
                    miles={me && p.lat != null ? milesFrom(me, p) : undefined} />
                ))}
              </ul>
            ) : onlySaved && !saved.length ? (
              <p className="empty">Tap Save on any place to start your list. It stays on this device.</p>
            ) : (
              <p className="empty">
                Nothing matches. <button className="link" onClick={clear}>Clear the filters</button> or{" "}
                <Link href="/suggest">suggest a place</Link>.
              </p>
            )}
          </div>
          <div className="col-map" ref={mapBox}>
            <PlaceMap places={shown} selected={selected} onSelect={fromPin} me={me} />
            {current && (
              <div className={`peek n-${current.need}`}>
                <strong><Link href={`/place/${current.id}`}>{current.name}</Link></strong>
                <span>{current.kind}, {current.address}</span>
              </div>
            )}
            <p className="hint">Pins are approximate. Groups and pop-ups without a fixed address are only in the list.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

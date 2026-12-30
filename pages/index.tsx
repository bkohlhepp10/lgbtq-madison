import { CARE } from "../data/care";
import { useT } from "../lib/i18n";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useRef, useState } from "react";
import Layout from "../components/Layout";
import PlaceMap from "../components/PlaceMap";
import PlaceRow from "../components/PlaceRow";
import Offline from "../components/Offline";
import { useSaved } from "../components/saved";
import { miles } from "../lib/geo";
import { search } from "../lib/search";
import { NEEDS, Need, PLACES, Place } from "../data/places";

const count = (n: Need) => PLACES.filter((p) => p.need === n).length;

const milesFrom = (a: [number, number], p: Place) => miles({ lat: a[0], lng: a[1] }, p);

export default function Home() {
  const t = useT();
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

  const { shown, labels, loose } = useMemo(() => {
    const pool = PLACES.filter((p) => {
      if (shared && !shared.includes(p.id)) return false;
      if (need && p.need !== need) return false;
      if (ours && p.tie === "welcoming") return false;
      if (onlySaved && !saved.includes(p.id)) return false;
      return true;
    });
    const found = search(pool, q, t);
    const list = [...found.list];
    if (me) {
      const far = (p: Place) => (p.lat == null ? Infinity : milesFrom(me, p));
      list.sort((a, b) => (far(a) === far(b) ? 0 : far(a) - far(b)));
    }
    return { shown: list, labels: found.labels, loose: found.loose };
  }, [q, need, ours, onlySaved, saved, shared, me, t.es]);

  const mapped = shown.filter((p) => p.lat != null).length;

  const pick = (n: Need | null, jump = false) => {
    setNeed(n);
    setSelected(null);
    window.history.replaceState(window.history.state, "", (t.es ? "/es" : "/") + (n ? `?need=${n}` : ""));
    if (jump) results.current?.scrollIntoView();
  };

  const clear = () => {
    setQ(""); setOurs(false); setOnlySaved(false); setShared(null); pick(null);
  };

  const nearMe = () => {
    if (me) { setMe(null); setMsg(""); return; }
    if (!navigator.geolocation) { setMsg(t("This browser can't share a location.")); return; }
    setMsg(t("Finding you…"));
    navigator.geolocation.getCurrentPosition(
      (p) => { setMe([p.coords.latitude, p.coords.longitude]); setMsg(t("Sorted by distance. Your location stays on this device.")); },
      () => setMsg(t("Your location is off. Turn it on for this site in your browser settings, then try again.")),
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  const share = async () => {
    const url = `${window.location.origin}${t.es ? "/es" : "/"}?list=${saved.join(",")}`;
    try {
      if (navigator.share) await navigator.share({ title: t("My Out in Madison list"), url });
      else { await navigator.clipboard.writeText(url); setMsg(t("Link copied.")); }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMsg(t("Copy this link: {url}", { url }));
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
      title={t("Out in Madison: LGBTQ+ places, people and care")}
      description={t("{n} LGBTQ+ places, groups and services in Madison, on one map. Every listing says why it's here and when it was checked.", { n: PLACES.length })}
    >
      <section className="hero">
        <h1>{t("What do you need in queer Madison?")}</h1>
        <p className="hero-cap">{t("LGBTQ+ places, people and care, whether you're out or not.")}</p>
        <ul className="flag">
          {NEEDS.map((n) => (
            <li key={n.id}>
              {n.id === "health" ? (
                <Link className="stripe n-health" href="/care">
                  <span className="s-label">{t(n.label)}</span>
                  <span className="s-count">{CARE.length}<span className="sr">{" "}{t("places")}</span></span>
                </Link>
              ) : (
                <button className={`stripe n-${n.id}`} aria-pressed={need === n.id} onClick={() => pick(n.id, true)}>
                  <span className="s-label">{t(n.label)}</span>
                  <span className="s-count">{count(n.id)}<span className="sr">{" "}{t("places")}</span></span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section ref={results} className="results" aria-label={t("Places")}>
        <div className="tools">
          <div className="chips" role="group" aria-label={t("Filter by need")}>
            <button className="chip" aria-pressed={!need} onClick={() => pick(null)}>{t("All")}</button>
            {NEEDS.map((n) => (
              <button key={n.id} className={`chip n-${n.id}`} aria-pressed={need === n.id} onClick={() => pick(need === n.id ? null : n.id)}>
                {t(n.short)}
              </button>
            ))}
          </div>
          <div className="line">
            <label className="search">
              <span className="sr">{t("Search places")}</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Try “quiet and sober” or “bailar”")} />
            </label>
            <button className="opt" aria-pressed={ours} onClick={() => setOurs(!ours)}>{t("LGBTQ+ run only")}</button>
            <button className="opt" aria-pressed={!!me} onClick={nearMe}>{t("Near me")}</button>
            <button className="opt" aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}>{t("Saved ({n})", { n: saved.length })}</button>
            <div className="views" role="group" aria-label={t("View")}>
              <button aria-pressed={view === "list"} onClick={() => setView("list")}>{t("List")}</button>
              <button aria-pressed={view === "map"} onClick={() => setView("map")}>{t("Map")}</button>
            </div>
          </div>
        </div>

        {shared && (
          <p className="banner">{t("Someone shared this list with you.")}{" "}<button className="link" onClick={clear}>{t("See every place")}</button>
          </p>
        )}
        <p className="status" role="status">
          {t(shown.length === 1 ? "{n} place, {m} on the map." : "{n} places, {m} on the map.", { n: shown.length, m: mapped })}{labels.length > 0 && ` ${loose ? t("Nothing fits all of that, so here's the closest to") : t("Matching")}: ${labels.map((l) => t(l)).join(", ")}.`} {msg}
        </p>
        {onlySaved && saved.length > 0 && <button className="opt share" onClick={share}>{t("Share my list")}</button>}

        {onlySaved && <Offline />}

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
              <p className="empty">{t("Tap Save on any place to start your list. It stays on this device.")}</p>
            ) : (
              <p className="empty">{t("Nothing matches.")}{" "}<button className="link" onClick={clear}>{t("Clear the filters")}</button>{" "}{t("or")}{" "}
                <Link href="/suggest">{t("suggest a place")}</Link>.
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
            <p className="hint">{t("Pins are approximate. Groups and pop-ups without a fixed address are only in the list.")}</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

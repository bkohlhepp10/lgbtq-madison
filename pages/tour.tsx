import { BandArt } from "../components/Isthmus";
import { useT } from "../lib/i18n";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Layout from "../components/Layout";
import PlaceMap from "../components/PlaceMap";
import type { Place } from "../data/places";
import { TOUR } from "../data/tour";
import { miles, walkMinutes } from "../lib/geo";

const total = TOUR.slice(1).reduce((n, s, i) => n + walkMinutes(TOUR[i], s), 0);

export default function Tour() {
  const t = useT();
  const [i, setI] = useState(0);
  const [me, setMe] = useState<[number, number] | null>(null);
  const [msg, setMsg] = useState("");
  const [talking, setTalking] = useState(false);
  const [canTalk, setCanTalk] = useState(false);
  const watch = useRef<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const stop = TOUR[i];
  const next = TOUR[i + 1];

  const quiet = () => { window.speechSynthesis?.cancel(); setTalking(false); };
  const unwatch = () => { if (watch.current != null) navigator.geolocation.clearWatch(watch.current); watch.current = null; };
  useEffect(() => {
    setCanTalk("speechSynthesis" in window);
    return () => { window.speechSynthesis?.cancel(); unwatch(); };
  }, []);

  const go = (n: number) => { quiet(); setI(n); top.current?.scrollIntoView(); };

  const follow = () => {
    if (watch.current != null) { unwatch(); setMe(null); setMsg(""); return; }
    if (!navigator.geolocation) { setMsg(t("This browser can't share a location.")); return; }
    setMsg(t("Finding you…"));
    watch.current = navigator.geolocation.watchPosition(
      (p) => { setMe([p.coords.latitude, p.coords.longitude]); setMsg(t("Your location stays on this device.")); },
      () => { unwatch(); setMe(null); setMsg(t("We can't see your location. You can still follow along with the Next button.")); },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 }
    );
  };

  const listen = () => {
    if (talking) return quiet();
    const u = new SpeechSynthesisUtterance([stop.title, ...stop.story, stop.today].map((s) => t(s)).join(". "));
    u.lang = t.es ? "es-US" : "en-US";
    u.rate = 0.95;
    u.onend = u.onerror = () => setTalking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setTalking(true);
  };

  const pins = useMemo(() => TOUR.map((s) => ({ ...s, name: s.title, need: "faith" }) as unknown as Place), []);
  const away = me ? miles({ lat: me[0], lng: me[1] }, stop) : null;
  const to = (s: (typeof TOUR)[number]) =>
    `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${encodeURIComponent(`${s.address}, Madison, WI`)}`;

  return (
    <Layout title={t("Walking tour of queer Madison | The Pride Guide")} description={t("A free {n}-stop walk through downtown Madison's LGBTQ+ history. About {m} minutes of walking.", { n: TOUR.length, m: total })}>
      <div className="band n-faith"><BandArt /><div className="page wide">
        <h1>{t("Walk through queer history")}</h1>
        <p className="lead">{t("{n} stops downtown and about {m} minutes of walking. Go in person or follow along from home.", { n: TOUR.length, m: total })}</p>
      </div></div>
      <div className="page wide" ref={top}>
        <nav className="dots" aria-label={t("Tour stops")}>
          {TOUR.map((s, n) => (
            <button key={s.id} aria-current={n === i ? "step" : undefined} onClick={() => go(n)}>{n + 1}<span className="sr">: {t(s.title)}</span></button>
          ))}
        </nav>
        <div className="split even">
          <div className="tour">
            <div aria-live="polite">
              <p className="step">{t("Stop {i} of {n}", { i: i + 1, n: TOUR.length })}</p>
              <h2>{t(stop.title)}</h2>
              <p className="kind">{stop.years.replace(/now/g, t("now"))}<span>{stop.address}</span></p>
              {stop.story.map((s) => <p key={s} className="story">{t(s)}</p>)}
              <p><strong>{t("Today:")}</strong> {t(stop.today)} {stop.place && <Link href={`/place/${stop.place}`}>{t("See the listing")}</Link>}</p>
              {away != null && (away < 0.04
                ? <p className="here">{t("You're here. Look around you.")}</p>
                : <p className="proof">{away < 0.1 ? t("You're about a block away.") : t("You're about {n} miles away.", { n: away.toFixed(1) })}</p>)}
            </div>
            <div className="acts wide">
              {canTalk && <button onClick={listen}>{talking ? t("Stop reading") : t("Listen to this stop")}</button>}
              <button aria-pressed={!!me} onClick={follow}>{me ? t("Hide my location") : t("Show where I am")}</button>
              <Link href={`/suggest?memory=${stop.id}`}>{t("Share a memory of this place")}</Link>
            </div>
            {msg && <p className="proof" role="status">{msg}</p>}
            <div className="next-leg">
              {next ? (
                <>
                  <p>{t("Next:")}{" "}<strong>{t(next.title)}</strong>{t(", about {n} min on foot.", { n: walkMinutes(stop, next) })}</p>
                  <div className="acts wide">
                    <button className="solid" onClick={() => go(i + 1)}>{t("Next stop")}</button>
                    <a href={to(next)} target="_blank" rel="noopener noreferrer">{t("Directions there")}</a>
                    {i > 0 && <button onClick={() => go(i - 1)}>{t("Back")}</button>}
                  </div>
                </>
              ) : (
                <>
                  <p>{t("That's the end of the walk. Thanks for remembering these places.")}</p>
                  <div className="acts wide">
                    <Link className="solid" href="/history">{t("See the full timeline")}</Link>
                    <Link href="/people">{t("Meet the people")}</Link>
                    <button onClick={() => go(0)}>{t("Start over")}</button>
                    <button onClick={() => go(i - 1)}>{t("Back")}</button>
                  </div>
                </>
              )}
            </div>
            <p className="proof">{t("Source:")}{" "}<a href={stop.source.url} target="_blank" rel="noopener noreferrer">{t(stop.source.label)}</a>{t(". History data shared under")}{" "}<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">{t("CC BY-NC-SA 4.0")}</a>.</p>
          </div>
          <div>
            <PlaceMap places={pins} selected={stop.id} onSelect={(id) => go(TOUR.findIndex((s) => s.id === id))} me={me} fit route />
            <p className="hint">{t("The dashed line shows the order of the stops, not the exact streets.")}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

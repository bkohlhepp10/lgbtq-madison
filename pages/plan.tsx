import { BandArt } from "../components/Isthmus";
import { useT } from "../lib/i18n";
import Link from "next/link";
import { useMemo, useState } from "react";
import Layout from "../components/Layout";
import PlaceMap from "../components/PlaceMap";
import { Vibe, VIBES, plans } from "../lib/night";
import { walkMinutes } from "../lib/geo";

export default function Plan() {
  const t = useT();
  const [vibe, setVibe] = useState<Vibe>("dance");
  const [n, setN] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const all = useMemo(() => plans(vibe), [vibe]);
  const plan = all[n % all.length];
  const places = useMemo(() => plan.stops.map((s) => s.place), [plan]);
  const spot = (i: number) => encodeURIComponent(`${places[i].name}, ${places[i].address}, Madison, WI`);
  const last = places.length - 1;
  const route =
    `https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${spot(0)}&destination=${spot(last)}` +
    (last > 1 ? `&waypoints=${places.slice(1, last).map((_, i) => spot(i + 1)).join("%7C")}` : "");

  return (
    <Layout title={t("Plan a night out | The Pride Guide")} description={t("Pick a mood and get a walkable night out in queer Madison.")}>
      <div className="band n-night"><BandArt /><div className="page wide"><h1>{t("Plan a night out")}</h1></div></div>
      <div className="page wide">
        <fieldset className="chips">
          <legend>{t("What are you in the mood for?")}</legend>
          {VIBES.map((v) => (
            <button key={v.id} className="chip" aria-pressed={vibe === v.id} onClick={() => { setVibe(v.id); setN(0); setSel(null); }}>{t(v.label)}</button>
          ))}
        </fieldset>
        <div className="split even">
          <div aria-live="polite">
            <ol className="stops">
              {plan.stops.map((s, i) => (
                <li key={s.place.id} className={`n-${s.place.need}`}>
                  {i > 0 && <p className="walk">{t("About {n} min walk", { n: walkMinutes(places[i - 1], s.place) })}</p>}
                  <div className="stop">
                    <span className="num">{i + 1}</span>
                    <div>
                      <h2>{t(s.title)}: <Link href={`/place/${s.place.id}`}>{s.place.name}</Link></h2>
                      <p>{t(s.place.about)}</p>
                      <p className="where">{s.place.address}</p>
                      {s.place.notice && <p className="notice">{t(s.place.notice)}</p>}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <div className="acts wide">
              <a className="solid" href={route} target="_blank" rel="noopener noreferrer">{t("Open walking route")}</a>
              <button onClick={() => { setN(n + 1); setSel(null); }}>{t("Show me another")}</button>
            </div>
            <p className="proof">{t("Check opening hours and showtimes before you head out. Walking times are estimates.")}</p>
          </div>
          <PlaceMap places={places} selected={sel} onSelect={setSel} me={null} fit />
        </div>
      </div>
    </Layout>
  );
}

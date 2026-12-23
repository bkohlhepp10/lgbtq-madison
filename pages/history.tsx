import { BandArt } from "../components/Isthmus";
import Link from "next/link";
import { useT } from "../lib/i18n";
import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import HistoryMap from "../components/HistoryMap";
import { EVENTS, FIRST, LAST, SPOTS, openIn } from "../data/history";

const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);
const COUNTS = YEARS.map((y) => SPOTS.filter((s) => openIn(s, y)).length);
const MAX = Math.max(...COUNTS);

export default function History() {
  const t = useT();
  const [year, setYear] = useState(1996);
  const [play, setPlay] = useState(false);
  const [pick, setPick] = useState<string | null>(null);

  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setYear((y) => (y >= LAST ? y : y + 1)), 650);
    return () => clearInterval(t);
  }, [play]);
  useEffect(() => { if (year >= LAST) setPlay(false); }, [year]);

  const open = useMemo(() => SPOTS.filter((s) => openIn(s, year)), [year]);
  const now = EVENTS.filter((e) => e.year === year);
  const go = (y: number) => { setPlay(false); setYear(y); };
  const start = () => { if (!play && year >= LAST) setYear(FIRST); setPlay(!play); };

  return (
    <Layout title={t("Queer Madison through time | The Pride Guide")} description={t("Move through 80 years of LGBTQ+ bars in Madison on a map, from 1946 to today.")}>
      <div className="band n-faith"><BandArt /><div className="page wide"><h1>{t("Queer Madison through time")}</h1>
        <p className="lead">{t("Move the slider to see which LGBTQ+ bars were open each year. You can also")}{" "}<Link href="/tour">{t("take the walking tour")}</Link>{" "}{t("or")}{" "}<Link href="/people">{t("meet the people")}</Link>.</p></div></div>
      <div className="page wide">
        <div className="clock">
          <output className="year" htmlFor="year">{year}</output>
          <div className="track">
            <div className="bars" aria-hidden="true">
              {YEARS.map((y, i) => (
                <i key={y} className={y === year ? "on" : ""} style={{ height: `${(COUNTS[i] / MAX) * 100}%` }} />
              ))}
            </div>
            <input id="year" type="range" min={FIRST} max={LAST} value={year} onChange={(e) => go(+e.target.value)}
              aria-label={t("Year")} aria-valuetext={t("{y}, {n} bars open", { y: year, n: open.length })} />
            <div className="ends"><span>{FIRST}</span><span>{t("Bars open each year")}</span><span>{LAST}</span></div>
          </div>
          <button className="solid" onClick={start}>{play ? t("Pause") : t("Play")}</button>
        </div>
        <div className="moments">
          <span>{t("Jump to")}</span>
          {EVENTS.map((e) => <button key={e.year} aria-pressed={e.year === year} onClick={() => go(e.year)}>{e.year}</button>)}
        </div>
        <div className="now" aria-live={play ? "off" : "polite"}>
          {now.map((e) => <p key={e.text}>{t(e.text)} <a href={e.url} target="_blank" rel="noopener noreferrer">{t("Source")}</a></p>)}
        </div>
        <div className="split even">
          <div>
            <h2 className="flush">{t("{n} open in {y}", { n: open.length, y: year })}</h2>
            <ul className="hist">
              {open.map((s) => (
                <li key={s.name} className={pick === s.name ? "on" : ""}>
                  <button aria-pressed={pick === s.name} onClick={() => setPick(pick === s.name ? null : s.name)}>{s.name}</button>
                  <span>{s.about && t("about ")}{s.spans.map(([a, b]) => `${a}–${b ?? t("now")}`).join(", ")}</span>
                  {pick === s.name && <p>{t(s.note)} {s.address}.</p>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <HistoryMap year={year} pick={pick} onPick={setPick} />
            <p className="key"><i style={{ background: "#FFC21F" }} />{" "}{t("opened this year")}{" "}<i style={{ background: "#E3203F" }} />{" "}{t("open")}{" "}<i style={{ background: "#615B86" }} />{" "}{t("last year open")}</p>
          </div>
        </div>
        <h2>{t("About this history")}</h2>
        <p>{t("Bars were often the only public places to meet, so they left the clearest record. Many early ones weren't gay bars as we'd think of them now. They were places where gay people could gather, sometimes quietly.")}</p>
        <p>{t("This map leaves out house parties, campus groups and coffeehouses, and some dates are approximate. If you remember something we've missed,")}{" "}<Link href="/suggest">{t("tell us")}</Link>.</p>
        <p className="proof">{t("Bar dates and addresses come from the")}{" "}<a href="https://archive.wislgbthistory.com/business/bars-wis.htm">{t("Wisconsin LGBTQ History Project")}</a>{t(", shared under")}{" "}<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">{t("CC BY-NC-SA 4.0")}</a>{t(". We merged some name changes at the same address and wrote our own descriptions. This page's history data is shared under the same license.")}</p>
      </div>
    </Layout>
  );
}

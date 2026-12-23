import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import HistoryMap from "../components/HistoryMap";
import { EVENTS, FIRST, LAST, SPOTS, openIn } from "../data/history";

const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);
const COUNTS = YEARS.map((y) => SPOTS.filter((s) => openIn(s, y)).length);
const MAX = Math.max(...COUNTS);

export default function History() {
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
    <Layout title="Queer Madison through time | The Pride Guide" description="Move through 80 years of LGBTQ+ bars in Madison on a map, from 1946 to today.">
      <div className="band n-faith"><div className="page wide"><h1>Queer Madison through time</h1>
        <p className="lead">Move the slider to see which LGBTQ+ bars were open each year. Or <a href="/tour">take the walking tour</a> downtown.</p></div></div>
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
              aria-label="Year" aria-valuetext={`${year}, ${open.length} bars open`} />
            <div className="ends"><span>{FIRST}</span><span>Bars open each year</span><span>{LAST}</span></div>
          </div>
          <button className="solid" onClick={start}>{play ? "Pause" : "Play"}</button>
        </div>
        <div className="moments">
          <span>Jump to</span>
          {EVENTS.map((e) => <button key={e.year} aria-pressed={e.year === year} onClick={() => go(e.year)}>{e.year}</button>)}
        </div>
        <div className="now" aria-live={play ? "off" : "polite"}>
          {now.map((e) => <p key={e.text}>{e.text} <a href={e.url} target="_blank" rel="noopener noreferrer">Source</a></p>)}
        </div>
        <div className="split even">
          <div>
            <h2 className="flush">{open.length} open in {year}</h2>
            <ul className="hist">
              {open.map((s) => (
                <li key={s.name} className={pick === s.name ? "on" : ""}>
                  <button aria-pressed={pick === s.name} onClick={() => setPick(pick === s.name ? null : s.name)}>{s.name}</button>
                  <span>{s.about && "about "}{s.spans.map(([a, b]) => `${a}–${b ?? "now"}`).join(", ")}</span>
                  {pick === s.name && <p>{s.note} {s.address}.</p>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <HistoryMap year={year} pick={pick} onPick={setPick} />
            <p className="key"><i style={{ background: "#FFCB2E" }} /> opened this year <i style={{ background: "#C8202F" }} /> open <i style={{ background: "#4A5B78" }} /> last year open</p>
          </div>
        </div>
        <h2>About this history</h2>
        <p>Bars were often the only public places to meet, so they left the clearest record. Many early ones weren't gay bars as we'd think of them now. They were places where gay people could gather, sometimes quietly.</p>
        <p>This map leaves out house parties, campus groups and coffeehouses, and some dates are approximate. If you remember something we've missed, <a href="/suggest">tell us</a>.</p>
        <p className="proof">Bar dates and addresses come from the <a href="https://archive.wislgbthistory.com/business/bars-wis.htm">Wisconsin LGBTQ History Project</a>, shared under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>. We merged some name changes at the same address and wrote our own descriptions. This page's history data is shared under the same license.</p>
      </div>
    </Layout>
  );
}

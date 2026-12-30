import Link from "next/link";
import { useState } from "react";
import { useT } from "../lib/i18n";
import Layout from "../components/Layout";
import GapMap from "../components/GapMap";
import { CARE } from "../data/care";
import { BANDS, bandOf, REACH } from "../data/reach";

export default function Gaps() {
  const t = useT();
  const [name, setName] = useState<string | null>(null);
  const picked = REACH.find((r) => r.name === name);
  const clinic = picked && CARE.find((c) => c.id === picked.clinic);
  const near = REACH.filter((r) => bandOf(r).id === "near").length;

  return (
    <Layout title={t("Testing by bus | The Pride Guide")} description={t("How long the bus takes from every Madison neighborhood to free or low-cost HIV testing.")}>
      <div className="band n-health"><div className="page wide"><h1>{t("Testing by bus")}</h1>
        <p className="lead">{t("From {far} of Madison's {all} neighborhoods, free or low-cost HIV testing is more than 30 minutes away by bus, or there's no all-day bus nearby.", { far: REACH.length - near, all: REACH.length })}</p></div></div>
      <div className="page wide">
        <div className="form gap-pick">
          <label>{t("Pick your neighborhood")}
            <select value={name ?? ""} onChange={(e) => setName(e.target.value || null)}>
              <option value="">{t("Choose one")}</option>
              {REACH.map((r) => <option key={r.name}>{r.name}</option>)}
            </select>
          </label>
        </div>
        <div className="gap-answer" role="status">
          {picked && (clinic && picked.minutes !== null ? <>
            <p><strong>{t("About {n} minutes", { n: picked.minutes })}</strong> {t("from {place} to {clinic}.", { place: picked.name, clinic: clinic.name })}{" "}
              {picked.routes.length ? t("Take {routes}.", { routes: picked.routes.map((r) => `${t("Route")} ${r}`).join(t(", then ")) }) : t("You can walk it.")}</p>
          </> : <p><strong>{t("No all-day bus nearby.")}</strong> {t("The closest all-day bus to the middle of {place} is about a {n}-minute walk.", { place: picked.name, n: picked.stop })}</p>)}
          {picked && <p>{t("Public Health also mails free HIV tests.")} <a className="link" href="tel:6082430411">{t("Call")} 608-243-0411</a></p>}
        </div>

        <ul className="gap-key" aria-label={t("What the colors mean")}>
          {BANDS.map((b) => <li key={b.id}><i style={{ background: b.color }} />{t(b.label)}</li>)}
          <li><i className="clinic-pin">+</i>{t("Free or low-cost testing")}</li>
        </ul>
        <div className="gap-map"><GapMap selected={name} onSelect={setName} /></div>

        <h2>{t("Every neighborhood")}</h2>
        {[...BANDS].reverse().map((b) => {
          const list = REACH.filter((r) => bandOf(r) === b).sort((a, z) => (z.minutes ?? 0) - (a.minutes ?? 0) || a.name.localeCompare(z.name));
          return (
            <section key={b.id}>
              <h3>{t(b.label)} ({list.length})</h3>
              <ul className="gap-list">{list.map((r) => <li key={r.name}><span>{r.name}</span>{r.minutes !== null && <span>{r.minutes} min</span>}</li>)}</ul>
            </section>
          );
        })}

        <h2>{t("How we worked this out")}</h2>
        <p>{t("Each time is a typical weekday trip that arrives between noon and 2 pm. It runs from the middle of the neighborhood to the clinic door, with walking and bus changes included. It assumes you leave in time for your bus, so a missed bus adds more.")}</p>
        <p>{t("These are estimates. The four trips we checked against Google Maps came out within about five minutes, so treat 28 and 33 minutes as about the same.")}</p>
        <p>{t("We counted two places: Public Health Madison & Dane County and Vivent Health. We left out campus health, which is only for students, and Planned Parenthood, because its site doesn't say what a test costs.")}</p>
        <p>{t("The list is every area with an active neighborhood association. Rush-hour and school buses aren't counted. University Apartments isn't listed, because we didn't include campus buses. Neither are Monona, Fitchburg, Middleton and Sun Prairie.")}</p>
        <p>{t("Sources:")} <a href="https://www.cityofmadison.com/metro/routes-schedules" target="_blank" rel="noopener noreferrer">{t("Metro Transit timetables, December 6, 2026")}</a>, <a href="https://data-cityofmadison.opendata.arcgis.com/" target="_blank" rel="noopener noreferrer">{t("City of Madison open data")}</a>. {t("Clinic details come from the sources on our Get care page.")}</p>
        <p><Link href="/care">{t("Find a clinic you can afford")}</Link></p>
      </div>
    </Layout>
  );
}

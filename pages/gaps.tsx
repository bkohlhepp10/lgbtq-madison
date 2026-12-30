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
    <Layout title={t("Testing by bus | Out in Madison")} description={t("How long the bus takes from every Madison neighborhood to free or low-cost HIV testing.")}>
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

        <h2>{t("How the times were worked out")}</h2>
        <p>{t("Each time is for a weekday trip that arrives between noon and 2 pm. It goes from the middle of the neighborhood to the clinic door and includes walking and changing buses. If you miss your bus, it will take longer.")}</p>
        <p>{t("These are estimates. Four of the trips were compared with Google Maps and came out within about five minutes, so 28 and 33 minutes are basically the same.")}</p>
        <p>{t("Only two places count here: Public Health Madison & Dane County and Vivent Health. Campus health is only for students, and Planned Parenthood's site doesn't say what a test costs, so they're left out.")}</p>
        <p>{t("The list has every area with an active neighborhood association. It doesn't count rush-hour, school or campus buses, so University Apartments isn't listed. Monona, Fitchburg, Middleton and Sun Prairie aren't either.")}</p>
        <p>{t("Sources:")} <a href="https://www.cityofmadison.com/metro/routes-schedules" target="_blank" rel="noopener noreferrer">{t("Metro Transit timetables, December 6, 2026")}</a>, <a href="https://data-cityofmadison.opendata.arcgis.com/" target="_blank" rel="noopener noreferrer">{t("City of Madison open data")}</a>. {t("Clinic details come from the sources on the Get care page.")}</p>
        <p><Link href="/care">{t("Find a clinic you can afford")}</Link></p>
      </div>
    </Layout>
  );
}

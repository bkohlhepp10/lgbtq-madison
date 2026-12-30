import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { useT } from "../lib/i18n";
import Layout from "../components/Layout";
import PlaceMap from "../components/PlaceMap";
import { CARE, CARE_NEEDS, type Answer, type Care, type CareNeed } from "../data/care";
import { prettyDate, type Place } from "../data/places";

const FILTERS: { id: string; label: string; get: (c: Care) => Answer }[] = [
  { id: "lowCost", label: "Free or low cost", get: (c) => c.lowCost },
  { id: "uninsured", label: "No insurance needed", get: (c) => c.uninsured },
  { id: "spanish", label: "Help in Spanish", get: (c) => c.spanish },
  { id: "walkIn", label: "Walk in", get: (c) => c.walkIn },
  { id: "bus", label: "Near a bus stop", get: (c) => (c.bus ? "yes" : "ask") },
];

const directions = (c: Care) => `https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=${encodeURIComponent(`${c.address}, Madison, WI`)}`;

export default function CarePage() {
  const t = useT();
  const router = useRouter();
  const [need, setNeed] = useState<CareNeed>("testing");
  const [on, setOn] = useState<string[]>([]);
  const [student, setStudent] = useState(false);
  const [sel, setSel] = useState<string | null>(null);

  useEffect(() => {
    const n = router.query.need;
    if (typeof n === "string" && CARE_NEEDS.some((x) => x.id === n)) setNeed(n as CareNeed);
  }, [router.query.need]);

  // Only offer a filter once at least one place is known to match it.
  const filters = FILTERS.filter((f) => CARE.some((c) => f.get(c) === "yes"));
  const { yes, maybe } = useMemo(() => {
    const pool = CARE.filter((c) => c.offers.includes(need) && (student || !c.students));
    const used = FILTERS.filter((f) => on.includes(f.id));
    const yes = pool.filter((c) => used.every((f) => f.get(c) === "yes"));
    const maybe = pool.filter((c) => !yes.includes(c) && used.every((f) => f.get(c) !== "no"));
    return { yes, maybe };
  }, [need, on, student]);
  const pins = useMemo(() => [...yes, ...maybe].map((c) => ({ ...c, need: "health" }) as unknown as Place), [yes, maybe]);
  const flip = (id: string) => { setSel(null); setOn(on.includes(id) ? on.filter((x) => x !== id) : [...on, id]); };
  const about = CARE_NEEDS.find((n) => n.id === need)!;

  const Row = ({ c }: { c: Care }) => {
    const unknown = FILTERS.filter((f) => f.id !== "bus" && f.get(c) === "ask");
    return (
      <li id={`c-${c.id}`} className={`row n-health${sel === c.id ? " on" : ""}`}>
        <h3>{c.name}</h3>
        {c.students && <p className="kind"><span className="tie t-space">{t("UW–Madison students only")}</span></p>}
        <dl className="care">
          <dt>{t("Cost")}</dt><dd>{t(c.cost)}</dd>
          <dt>{t("Getting in")}</dt><dd>{t(c.gettingIn)}{c.days != null && ` ${t("First appointment in about {n} days when we called.", { n: c.days })}`}</dd>
          {c.hours && <><dt>{t("Hours")}</dt><dd>{t(c.hours)}</dd></>}
          {c.bus && <><dt>{t("Bus")}</dt><dd>{t("Routes")} {c.bus}</dd></>}
          {unknown.length > 0 && <><dt>{t("Ask about")}</dt><dd>{unknown.map((f) => t(f.label).toLowerCase()).join(", ")}</dd></>}
        </dl>
        {c.note && <p>{t(c.note)}</p>}
        <div className="acts">
          {c.phone && <a className="solid" href={`tel:${c.phone.replace(/\D/g, "")}`}>{t("Call")} {c.phone}</a>}
          {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer">{t("Website")}<span className="sr"> {t("for")} {c.name}</span></a>}
          <a href={directions(c)} target="_blank" rel="noopener noreferrer">{t("Bus directions")}<span className="sr"> {t("for")} {c.name}</span></a>
          <span className="where">{c.address}</span>
        </div>
        <p className="proof">
          {c.called && <>{t("We called and confirmed this on {d}.", { d: prettyDate(c.called, t.es) })}{" "}</>}
          {c.sources.length > 1 ? t("Sources:") : t("Source:")}{" "}
          {c.sources.map((s, i) => <span key={s.url}>{i > 0 && ", "}<a href={s.url} target="_blank" rel="noopener noreferrer">{t(s.label)}</a></span>)}. {t("Checked")} {prettyDate(c.checked, t.es)}.
        </p>
      </li>
    );
  };

  return (
    <Layout title={t("Get care | The Pride Guide")} description={t("Find HIV testing, PrEP, hormones and therapy in Madison by cost, insurance and language.")}>
      <div className="band n-health"><div className="page wide"><h1>{t("Get care")}</h1>
        <p className="lead">{t("Find a clinic you can afford, that can see you, in your language.")}</p></div></div>
      <div className="page wide">
        <p className="notice"><strong>{t("Exposed to HIV in the last 72 hours?")}</strong> {t("Medicine called PEP can prevent it, and sooner is better. Go to an emergency room or urgent care now.")}</p>

        <fieldset className="chips">
          <legend>{t("What do you need?")}</legend>
          {CARE_NEEDS.map((n) => <button key={n.id} className="chip" aria-pressed={need === n.id} onClick={() => { setNeed(n.id); setSel(null); }}>{t(n.label)}</button>)}
        </fieldset>
        <div className="line" role="group" aria-label={t("What matters to you")}>
          {filters.map((f) => <button key={f.id} className="opt" aria-pressed={on.includes(f.id)} onClick={() => flip(f.id)}>{t(f.label)}</button>)}
          <button className="opt" aria-pressed={student} onClick={() => setStudent(!student)}>{t("I'm a UW–Madison student")}</button>
        </div>
        <p className="status" role="status">{t(about.about)} {t(yes.length === 1 ? "{n} place matches." : "{n} places match.", { n: yes.length })}</p>

        {need === "testing" && <p className="banner">{t("Rather test at home? Public Health mails free HIV tests.")} <a className="link" href="tel:6082430411">{t("Call")} 608-243-0411</a></p>}

        <div className="split">
          <div className="col-list">
            {yes.length > 0 ? <ul className="rows">{yes.map((c) => <Row key={c.id} c={c} />)}</ul>
              : <p className="empty">{t("Nothing matches all of that.")}</p>}
            {maybe.length > 0 && <>
              <h2>{t("Worth a call")}</h2>
              <p>{t("These might match, but their websites don't say.")}</p>
              <ul className="rows">{maybe.map((c) => <Row key={c.id} c={c} />)}</ul>
            </>}
          </div>
          <div className="col-map care-map">
            <PlaceMap places={pins} selected={sel} onSelect={(id) => { setSel(id); document.getElementById(`c-${id}`)?.scrollIntoView({ block: "center" }); }} me={null} fit />
          </div>
        </div>

        <h2>{t("How far is it by bus?")}</h2>
        <p>{t("We worked out the bus trip to free or low-cost HIV testing from every Madison neighborhood.")} <Link href="/gaps">{t("See the map")}</Link>.</p>

        <h2>{t("About this list")}</h2>
        <p>{t("These answers come from clinic and health department websites. We haven't called to check them.")}</p>
        <p>{t("This is general information, not medical advice. Costs and hours change, so confirm when you call.")}</p>
        <p>{t("It isn't every clinic in Madison. We picked places with a clear public source for what they offer.")} <Link href="/suggest">{t("Suggest a place")}</Link>.</p>
        <p>{t("What you choose here stays on your device. If someone checks your phone, clear your history too.")}</p>
        <p>{t("In crisis, or just need to talk?")} <Link href="/help">{t("Go to crisis lines")}</Link>.</p>
      </div>
    </Layout>
  );
}

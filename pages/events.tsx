import { useT } from "../lib/i18n";
import Link from "next/link";
import Layout from "../components/Layout";

const CALENDARS = [
  { name: "Our Lives", about: "The biggest LGBTQ+ calendar for Madison and southern Wisconsin.", url: "https://ourliveswisconsin.com/events/category/madison-south-central/month/" },
  { name: "OutReach", about: "Support groups, socials and community meetings.", url: "https://outreachmadisonlgbt.org/calendar" },
  { name: "Gender and Sexuality Campus Center", about: "Events on the UW–Madison campus.", url: "https://today.wisc.edu/events/tag/gscc" },
  { name: "Destination Madison", about: "Bigger LGBTQ+ events around the city.", url: "https://visitmadison.com/plan/lgbtq/lgbtq-events/" },
  { name: "StageQ", about: "Queer theater at the Bartell.", url: "https://www.stageq.org/" },
];

const REGULARS = [
  { when: "Tuesdays, 5:30 pm", what: "LGBTQ+ Al-Anon", where: "On Zoom. Email steves@lgbtoutreach.org for the link." },
  { when: "First and third Tuesdays, 2 pm", what: "LGBTQ+ 50+ coffee", where: "Java Cat, 4221 Lien Rd", id: "java-cat" },
  { when: "Second and fourth Thursdays, 2–4 pm", what: "Gay, Gray and Beyond", where: "Madison Senior Center, 330 W Mifflin St", id: "gay-gray-beyond" },
  { when: "First and third Saturdays, 3–5 pm", what: "Madison Area Transgender Association", where: "On Zoom. Email leom@lgbtoutreach.org for the link.", id: "mata" },
  { when: "Once a month", what: "Lesbian Pop Up Bar", where: "A different spot each time", id: "lesbian-pop-up-bar" },
];

const YEARLY = [
  { when: "June", what: "CapitalQ Theatre Festival", where: "New queer plays at the Bartell Theatre", id: "stageq" },
  { when: "June", what: "The Big Gay Pride Market", where: "Queer artists and makers", id: "big-gay-market" },
  { when: "August", what: "Magic Pride Festival", where: "Madison's free Pride festival, run by OutReach at Warner Park", id: "outreach" },
];

type Item = { when: string; what: string; where: string; id?: string };
const Table = ({ items }: { items: Item[] }) => { const t = useT(); return (
  <ul className="when">
    {items.map((i) => (
      <li key={i.what}>
        <span className="w">{t(i.when)}</span>
        <span><strong>{i.id ? <Link href={`/place/${i.id}`}>{t(i.what)}</Link> : t(i.what)}</strong><br />{t(i.where)}</span>
      </li>
    ))}
  </ul>
); };

export default function Events() {
  const t = useT();
  return (
    <Layout title={t("LGBTQ+ events in Madison | Out in Madison")} description={t("LGBTQ+ events in Madison, from weekly groups to Pride.")}>
      <div className="band n-shop"><div className="page"><h1>{t("What's on")}</h1></div></div>
      <div className="page">
        <p className="lead">{t("Going out tonight?")}{" "}<Link href="/plan">{t("Plan a walkable night")}</Link>{t(". Free this afternoon?")}{" "}<Link href="/tour">{t("Walk Madison's queer history")}</Link>.</p>
        <figure className="photo narrow">
          <img src="/photos/state-street-crosswalk-2022.jpg" width={1188} height={790} loading="lazy" alt={t("A crosswalk painted as the Progress Pride flag on State Street.")} />
          <figcaption>{t("The Pride crosswalk on State Street in 2022.")}{" "}<a href="https://commons.wikimedia.org/wiki/File:Rainbow_Pride_Flag_Crosswalk,_State_Street,_Madison,_WI_(52734135924).jpg">{t("Photo")}: Warren LeMay</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>{t(", cropped.")}</figcaption>
        </figure>
        <h2>{t("Live calendars")}</h2>
        <p>{t("These are kept up to date by the people who run the events.")}</p>
        <ul className="plain">
          {CALENDARS.map((c) => (
            <li key={c.name}><a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a> <span>{t(c.about)}</span></li>
          ))}
        </ul>
        <h2>{t("Every week or month")}</h2>
        <p className="notice">{t("Some groups are paused or moved until OutReach reopens on February 1, 2027. Check with the group before you go.")}</p>
        <Table items={REGULARS} />
        <h2>{t("Every year")}</h2>
        <Table items={YEARLY} />
        <p className="proof">{t("Checked December 22, 2026.")}</p>
      </div>
    </Layout>
  );
}

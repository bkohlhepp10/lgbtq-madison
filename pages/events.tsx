import Link from "next/link";
import Layout from "../components/Layout";

const CALENDARS = [
  { name: "Our Lives", about: "The widest LGBTQ+ calendar for Madison and southern Wisconsin.", url: "https://ourliveswisconsin.com/events/category/madison-south-central/month/" },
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
const Table = ({ items }: { items: Item[] }) => (
  <ul className="when">
    {items.map((i) => (
      <li key={i.what}>
        <span className="w">{i.when}</span>
        <span><strong>{i.id ? <Link href={`/place/${i.id}`}>{i.what}</Link> : i.what}</strong><br />{i.where}</span>
      </li>
    ))}
  </ul>
);

export default function Events() {
  return (
    <Layout title="LGBTQ+ events in Madison | The Pride Guide" description="Live calendars, regular meetups and yearly festivals for LGBTQ+ Madison.">
      <div className="band n-shop"><div className="page"><h1>What's on</h1></div></div>
      <div className="page">
        <p className="lead">Going out tonight? <Link href="/plan">Plan a walkable night</Link>. Free this afternoon? <Link href="/tour">Walk Madison's queer history</Link>.</p>
        <h2>Live calendars</h2>
        <p>These are kept up to date by the people who run the events.</p>
        <ul className="plain">
          {CALENDARS.map((c) => (
            <li key={c.name}><a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a> <span>{c.about}</span></li>
          ))}
        </ul>
        <h2>Every week or month</h2>
        <p className="notice">Some groups are paused or moved until OutReach reopens on February 1, 2027. Check with the group before you go.</p>
        <Table items={REGULARS} />
        <h2>Every year</h2>
        <Table items={YEARLY} />
        <p className="proof">Checked December 22, 2026.</p>
      </div>
    </Layout>
  );
}

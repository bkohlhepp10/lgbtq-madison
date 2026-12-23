import { BandArt } from "../components/Isthmus";
import Link from "next/link";
import { useT } from "../lib/i18n";
import Layout from "../components/Layout";
import { PEOPLE } from "../data/people";

const COLORS = ["night", "food", "shop", "people", "health", "faith"];

export default function People() {
  const t = useT();
  return (
    <Layout title={t("People who shaped queer Madison | The Pride Guide")} description={t("Ten people who changed LGBTQ+ life in Madison, Wisconsin.")}>
      <div className="band n-people"><BandArt /><div className="page"><h1>{t("People who shaped queer Madison")}</h1>
        <p className="lead">{t("Candidates, bar owners, lawmakers and historians, in rough order of when they made their mark.")}</p></div></div>
      <div className="page">
        <ul>
          {PEOPLE.map((p, i) => (
            <li key={p.id} id={p.id} className={`row person n-${COLORS[i % 6]}`}>
              <h2>{p.name}</h2>
              <p className="kind">{t(p.years)}<span className="tie t-space">{t(p.known)}</span></p>
              {p.story.map((s) => <p key={s}>{t(s)}</p>)}
              <p className="proof">
                {p.see && <><Link href={p.see.href}>{t(p.see.label)}</Link>. </>}
                {p.sources.length > 1 ? t("Sources:") : t("Source:")} {p.sources.map((s, n) => <span key={s.url}>{n > 0 && ", "}<a href={s.url} target="_blank" rel="noopener noreferrer">{t(s.label)}</a></span>)}.
              </p>
            </li>
          ))}
        </ul>
        <h2>{t("Who's missing?")}</h2>
        <p>{t("Plenty of people. History tends to keep the names of those who ran for office or owned a business. Trans people, people of color and quiet organizers often got left out.")}</p>
        <p>{t("Know someone who should be here?")} <Link href="/suggest?memory=person">{t("Tell us about them")}</Link>. {t("We only include people who have shared their own story publicly, or whose family has.")}</p>
        <p>{t("See the rest of the history:")} <Link href="/history">{t("the timeline")}</Link>, <Link href="/tour">{t("the walking tour")}</Link>.</p>
      </div>
    </Layout>
  );
}

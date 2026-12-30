import { useT } from "../lib/i18n";
import Link from "next/link";
import Layout from "../components/Layout";
import Offline from "../components/Offline";
import { CLOSED, PLACES } from "../data/places";

const n = (k: string) => PLACES.filter((p) => p.proof === k).length;

export default function About() {
  const t = useT();
  return (
    <Layout title={t("How places are checked | Out in Madison")} description={t("How Out in Madison decides what to list, and what it does with your information.")}>
      <div className="band n-people"><div className="page"><h1>{t("How this guide works")}</h1></div></div>
      <div className="page prose">
        <p className="lead">{t("A guide like this only helps if you can trust it, so every listing says why it's here and when someone last checked.")}</p>
        <h2>{t("Who makes it")}</h2>
        <p>{t("Bennett Kohlhepp, a student at UW–Madison. The code is")}{" "}<a href="https://github.com/bkohlhepp10/lgbtq-madison">{t("open on GitHub")}</a>.</p>
        <figure className="photo">
          <img src="/photos/santiago-pride-kiss.jpg" width={1500} height={1006} alt={t("Two young men in rainbow headbands beside a Pride flag. One kisses the other on the cheek, and he laughs.")} />
          <figcaption>{t("At Santiago Pride in Chile.")}</figcaption>
        </figure>
        <h2>{t("Where listings come from")}</h2>
        <ul>
          <li><strong>{n("confirmed")}{" "}{t("have recent evidence.")}</strong>{" "}{t("We found a current website, calendar or news story showing the place is open or active.")}</li>
          <li><strong>{n("listed")}{" "}{t("come from another guide.")}</strong>{" "}{t("A local magazine, news outlet or tourism office lists them, but we haven't confirmed the details ourselves.")}</li>
          <li><strong>{n("pick")}{" "}{t("are personal picks.")}</strong>{" "}{t("Bennett, who makes this guide, vouches for them as queer friendly.")}</li>
        </ul>
        <h2>{t("What the labels mean")}</h2>
        <ul>
          <li><strong>{t("By and for LGBTQ+ people:")}</strong>{" "}{t("a space, group or event made for the community.")}</li>
          <li><strong>{t("LGBTQ+ owned:")}</strong>{" "}{t("a source names it as LGBTQ+ owned.")}</li>
          <li><strong>{t("Queer friendly:")}</strong>{" "}{t("not specifically an LGBTQ+ place, but a good one to go as you are. It's no guarantee of how any one visit will go.")}</li>
        </ul>
        <p>{t("This isn't every queer place in Madison. If one is missing, or you'd like yours taken off,")}{" "}<Link href="/suggest">{t("send a note")}</Link>.</p>
        <h2>{t("Gone, but not forgotten")}</h2>
        <p>{t("Other guides may still list these.")}</p>
        <ul className="plain">
          {CLOSED.map((c) => <li key={c.name}><a href={c.url}>{c.name}</a> <span>{t(c.when)}</span></li>)}
        </ul>
        <h2>{t("Your privacy")}</h2>
        <ul>
          <li>{t("Searches run on your device and are never sent or saved.")}</li>
          <li>{t("There are no accounts and no ads.")}</li>
          <li>{t("Saved places and your location stay on your device.")}</li>
          <li>{t("We count page visits with Vercel Web Analytics, which doesn't use cookies.")}</li>
          <li>{t("The map loads its pictures from OpenStreetMap, so its servers see that someone opened a map.")}</li>
          <li>{t("Suggestions and feedback go to a private spreadsheet. We don't ask for your name.")}</li>
        </ul>
        <h2>{t("Use it offline")}</h2>
        <Offline />
      </div>
    </Layout>
  );
}

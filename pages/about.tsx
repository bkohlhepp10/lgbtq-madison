import { useT } from "../lib/i18n";
import Link from "next/link";
import Layout from "../components/Layout";
import Offline from "../components/Offline";
import { CLOSED, PLACES } from "../data/places";

const n = (k: string) => PLACES.filter((p) => p.proof === k).length;

export default function About() {
  const t = useT();
  return (
    <Layout title={t("How places are checked | Out in Madison")} description={t("How places get on Out in Madison, and what happens to your information.")}>
      <div className="band n-people"><div className="page"><h1>{t("How this guide works")}</h1></div></div>
      <div className="page prose">
        <p className="lead">{t("Every listing says why it's here and when it was last checked.")}</p>
        <h2>{t("Who makes it")}</h2>
        <p>{t("I'm Bennett Kohlhepp, a senior at UW–Madison. For two summers at camp I was the counselor for the gender-expansive cabin, for kids who didn't feel comfortable in a boys' or girls' cabin. It felt like giving them a space I didn't have. In 2026 I volunteered at Santiago Pride in Chile and was part of one of the floats.")}</p>
        <p>{t("There are other LGBTQ+ guides out there, but I wanted one that felt more personal to Madison and had everything in one spot. It's small and local, so when something changes I can update it quickly. It also has things I haven't seen anywhere else, like how long the bus takes from your neighborhood to free or low-cost HIV testing.")}</p>
        <figure className="photo">
          <img src="/photos/santiago-pride-kiss.jpg" width={1500} height={1006} alt={t("Two young men in rainbow headbands beside a Pride flag. One kisses the other on the cheek, and he laughs.")} />
          <figcaption>{t("Santiago Pride, 2026.")}{" "}{t("Photo")}: Luis Lobos Robles{t(", used with permission.")}</figcaption>
        </figure>
        <h2>{t("Where listings come from")}</h2>
        <p>{n("confirmed")}{" "}{t("are confirmed.")}{" "}{t("That means a current website, calendar or news story shows the place is open.")}</p>
        <p>{n("listed")}{" "}{t("come from another guide.")}{" "}{t("A local magazine, newspaper or tourism site lists them. Nobody has double-checked the details yet.")}</p>
        <p>{n("pick")}{" "}{t("are my picks.")}{" "}{t("They aren't LGBTQ+ places, but they're queer friendly.")}</p>
        <h2>{t("What the labels mean")}</h2>
        <ul>
          <li><strong>{t("By and for LGBTQ+ people:")}</strong>{" "}{t("a space, group or event made for the community.")}</li>
          <li><strong>{t("LGBTQ+ owned:")}</strong>{" "}{t("a source names it as LGBTQ+ owned.")}</li>
          <li><strong>{t("Queer friendly:")}</strong>{" "}{t("not an LGBTQ+ place, but a comfortable one to be out in. I can't promise every visit will go well.")}</li>
        </ul>
        <p>{t("Some places are probably missing. If you know one, or want yours taken off,")}{" "}<Link href="/suggest">{t("send a note")}</Link>.</p>
        <h2>{t("Closed")}</h2>
        <p>{t("You might still see these in other guides.")}</p>
        <ul className="plain">
          {CLOSED.map((c) => <li key={c.name}><a href={c.url}>{c.name}</a> <span>{t(c.when)}</span></li>)}
        </ul>
        <h2>{t("Your privacy")}</h2>
        <ul>
          <li>{t("Searches run on your device and are never sent or saved.")}</li>
          <li>{t("There are no accounts and no ads.")}</li>
          <li>{t("Saved places and your location stay on your device.")}</li>
          <li>{t("Page visits are counted with Vercel Web Analytics, which doesn't use cookies.")}</li>
          <li>{t("The map loads its pictures from OpenStreetMap, so its servers see that someone opened a map.")}</li>
          <li>{t("Suggestions and feedback go to a private spreadsheet. The form doesn't ask for your name.")}</li>
        </ul>
        <h2>{t("Use it offline")}</h2>
        <Offline />
        <p>{t("The code is")}{" "}<a href="https://github.com/bkohlhepp10/lgbtq-madison">{t("open on GitHub")}</a>.</p>
      </div>
    </Layout>
  );
}

import Link from "next/link";
import Layout from "../components/Layout";
import Offline from "../components/Offline";
import { CLOSED, PLACES } from "../data/places";

const n = (k: string) => PLACES.filter((p) => p.proof === k).length;

export default function About() {
  return (
    <Layout title="How places are checked | The Pride Guide" description="How The Pride Guide decides what to list, and what it does with your information.">
      <div className="band n-people"><div className="page"><h1>How this guide works</h1></div></div>
      <div className="page prose">
        <p className="lead">A guide like this only helps if you can trust it, so every listing says why it's here and when someone last checked.</p>
        <h2>Where listings come from</h2>
        <ul>
          <li><strong>{n("confirmed")} have recent evidence.</strong> We found a current website, calendar or news story showing the place is open or active.</li>
          <li><strong>{n("listed")} come from another guide.</strong> A local magazine, news outlet or tourism office lists them, but we haven't confirmed the details ourselves.</li>
          <li><strong>{n("pick")} are personal picks.</strong> Bennett, who makes this guide, vouches for them as queer friendly.</li>
        </ul>
        <h2>What the labels mean</h2>
        <ul>
          <li><strong>By and for LGBTQ+ people:</strong> a space, group or event made for the community.</li>
          <li><strong>LGBTQ+ owned:</strong> a source names it as LGBTQ+ owned.</li>
          <li><strong>Queer friendly:</strong> not specifically an LGBTQ+ place, but a good one to go as you are. It's no guarantee of how any one visit will go.</li>
        </ul>
        <p>This isn't every queer place in Madison. If one is missing, or you'd like yours taken off, <Link href="/suggest">send a note</Link>.</p>
        <h2>Gone, but not forgotten</h2>
        <p>Other guides may still list these.</p>
        <ul className="plain">
          {CLOSED.map((c) => <li key={c.name}><a href={c.url}>{c.name}</a> <span>{c.when}</span></li>)}
        </ul>
        <h2>Your privacy</h2>
        <ul>
          <li>Searches run on your device and are never sent or saved.</li>
          <li>There are no accounts and no ads.</li>
          <li>Saved places and your location stay on your device.</li>
          <li>We count page visits with Vercel Web Analytics, which doesn't use cookies.</li>
          <li>The map loads its pictures from OpenStreetMap, so its servers see that someone opened a map.</li>
          <li>Suggestions and feedback go to a private spreadsheet. We don't ask for your name.</li>
        </ul>
        <h2>Use it offline</h2>
        <Offline />
        <h2>Who makes it</h2>
        <p>Bennett Kohlhepp, a student at UW–Madison. The code is <a href="https://github.com/bkohlhepp10/lgbtq-madison">open on GitHub</a>.</p>
      </div>
    </Layout>
  );
}

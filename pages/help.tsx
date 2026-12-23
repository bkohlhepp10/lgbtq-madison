import Link from "next/link";
import Layout from "../components/Layout";

const LINES = [
  { name: "UW–Madison students", who: "Mental health crisis line, day or night", call: "608-265-5600", extra: "Choose option 9" },
  { name: "The Trevor Project", who: "For LGBTQ+ young people up to age 24", call: "866-488-7386", text: { to: "678678", body: "START" } },
  { name: "Trans Lifeline", who: "Peer support by and for trans people", call: "877-565-8860" },
  { name: "LGBT National Hotline", who: "For adults who want to talk", call: "888-843-4564" },
  { name: "LGBT National Youth Talkline", who: "For young people who want to talk", call: "800-246-7743" },
];

export default function Help() {
  return (
    <Layout title="Get help now | The Pride Guide" description="Crisis lines and support for LGBTQ+ people in Madison." feedback={false}>
      <div className="band n-ink"><div className="page"><h1>Talk to someone now</h1></div></div>
      <div className="page">
        <div className="urgent">
          <a href="tel:988"><strong>Call 988</strong><span>Suicide and crisis line, free, any time</span></a>
          <a href="sms:988"><strong>Text 988</strong><span>If talking out loud isn't safe</span></a>
          <a href="tel:911"><strong>Call 911</strong><span>If someone is in immediate danger</span></a>
        </div>
        <ul className="lines">
          {LINES.map((l) => (
            <li key={l.name}>
              <h2>{l.name}</h2>
              <p>{l.who}</p>
              <div className="acts wide">
                <a className="solid" href={`tel:${l.call.replace(/\D/g, "")}`}>Call {l.call}</a>
                {l.text && <a href={`sms:${l.text.to}`}>Text {l.text.body} to {l.text.to}</a>}
                {l.extra && <span className="where">{l.extra}</span>}
              </div>
            </li>
          ))}
        </ul>
        <h2>Good to know</h2>
        <p>988 used to have a "press 3" option for LGBTQ+ youth. It was shut off, so Trevor and Trans Lifeline are the direct lines to LGBTQ+ support.</p>
        <p>The Quick exit button swaps this page for a weather site. It doesn't erase your browser history, so clear that too if someone checks your phone.</p>
        <p className="proof">Numbers checked against <a href="https://www.uhs.wisc.edu/medical/trans-health/">University Health Services</a> on December 22, 2026.</p>
        <p>Not an emergency? See <Link href="/?need=health">clinics</Link> or <Link href="/?need=people">groups</Link>.</p>
      </div>
    </Layout>
  );
}

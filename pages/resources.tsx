import { useT } from "../lib/i18n";
import Link from "next/link";
import Layout from "../components/Layout";

type R = { name: string; about: string; url: string; inside?: boolean };
const GROUPS: { title: string; items: R[] }[] = [
  {
    title: "On campus",
    items: [
      { name: "Gender and Sexuality Campus Center", about: "Events, discussion groups and staff who can point you the right way.", url: "/place/gscc", inside: true },
      { name: "UHS trans and gender diverse health", about: "Hormone therapy, letters and counseling for UW–Madison students.", url: "/place/uhs", inside: true },
      { name: "Sex Out Loud", about: "Free safer sex supplies and peer counseling.", url: "/place/sex-out-loud", inside: true },
    ],
  },
  {
    title: "In Madison",
    items: [
      { name: "OutReach LGBTQ+ Community Center", about: "Housing help, trans services, elder services and support groups.", url: "/place/outreach", inside: true },
      { name: "Vivent Health", about: "Free HIV and STI testing, PrEP and HIV care.", url: "/place/vivent-health", inside: true },
      { name: "Trans Law Help Wisconsin", about: "Volunteer help changing your legal name and gender marker.", url: "/place/trans-law-help", inside: true },
      { name: "Teens Like Us", about: "Group for LGBTQ+ and questioning teens ages 13–18.", url: "/place/teens-like-us", inside: true },
      { name: "GSAFE", about: "Support for LGBTQ+ students and school clubs.", url: "/place/gsafe", inside: true },
    ],
  },
  {
    title: "Across the country",
    items: [
      { name: "Advocates for Trans Equality", about: "Know your rights and update your ID. Formerly the National Center for Transgender Equality.", url: "https://transequality.org/" },
      { name: "GLMA", about: "Health professionals working for LGBTQ+ equality.", url: "https://glma.org/" },
      { name: "PFLAG", about: "Support for LGBTQ+ people and the families who love them.", url: "https://pflag.org/" },
      { name: "The Trevor Project", about: "Crisis support and information for LGBTQ+ young people.", url: "https://www.thetrevorproject.org/" },
      { name: "Trans Lifeline", about: "Peer support by and for trans people.", url: "https://translifeline.org/" },
    ],
  },
];

export default function Resources() {
  const t = useT();
  return (
    <Layout title={t("LGBTQ+ resources in Madison | The Pride Guide")} description={t("Campus, Madison and national resources for LGBTQ+ people.")}>
      <div className="band n-health"><div className="page"><h1>{t("Resources")}</h1></div></div>
      <div className="page">
        <p className="lead">{t("Need to talk to someone right now?")}{" "}<Link href="/help">{t("Go to crisis lines")}</Link>{t(". Thinking about coming out?")}{" "}<Link href="/coming-out">{t("Start here")}</Link>. <Link href="/care">{t("Find a clinic you can afford")}</Link>.</p>
        {GROUPS.map((g) => (
          <section key={g.title}>
            <h2>{t(g.title)}</h2>
            <ul className="plain">
              {g.items.map((r) => (
                <li key={r.name}>
                  {r.inside ? <Link href={r.url}>{t(r.name)}</Link> : <a href={r.url} target="_blank" rel="noopener noreferrer">{t(r.name)}</a>}{" "}
                  <span>{t(r.about)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Layout>
  );
}

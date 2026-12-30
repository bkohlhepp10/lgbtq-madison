import { useT } from "../lib/i18n";
import Link from "next/link";
import Layout from "../components/Layout";

export default function ComingOut() {
  const t = useT();
  return (
    <Layout title={t("Coming out | Out in Madison")} description={t("Help with coming out, and people in Madison you can talk to.")}>
      <div className="band n-faith"><div className="page"><h1>{t("Coming out")}</h1></div></div>
      <div className="page prose">
        <p className="lead">{t("You don't have to tell anyone until you want to. Telling one person is enough to start.")}</p>
        <h2>{t("Before you tell someone")}</h2>
        <ul>
          <li>{t("If you depend on someone for housing or money and don't know how they'll react, it's okay to wait until you have a backup plan.")}</li>
          <li>{t("Start with the person you trust most. It doesn't have to be family.")}</li>
          <li>{t("Tell them who else knows and whether it's private, so they don't tell people for you.")}</li>
          <li>{t("You can do it over text or in a letter if that's easier.")}</li>
        </ul>
        <h2>{t("If someone comes out to you")}</h2>
        <ul>
          <li>{t("Thank them for trusting you.")}</li>
          <li>{t("Ask what name and pronouns to use, and with whom.")}</li>
          <li>{t("Don't tell anyone else unless they say you can.")}</li>
        </ul>
        <h2>{t("People to talk to")}</h2>
        <ul className="plain">
          <li><Link href="/place/gscc">{t("Gender and Sexuality Campus Center")}</Link> <span>{t("For UW–Madison students.")}</span></li>
          <li><a href="https://www.uhs.wisc.edu/mental-health/">{t("UHS mental health")}</a> <span>{t("Counseling for UW–Madison students.")}</span></li>
          <li><Link href="/place/teens-like-us">{t("Teens Like Us")}</Link> <span>{t("For ages 13–18.")}</span></li>
          <li><Link href="/place/outreach">{t("OutReach")}</Link> <span>{t("For everyone in Madison.")}</span></li>
          <li><a href="https://pflag.org/">{t("PFLAG")}</a> <span>{t("For parents, family and friends.")}</span></li>
          <li><Link href="/help">{t("Crisis lines")}</Link> <span>{t("If it went badly, or you need someone tonight.")}</span></li>
        </ul>
      </div>
    </Layout>
  );
}

import { BandArt } from "../components/Isthmus";
import { useT } from "../lib/i18n";
import Link from "next/link";
import Layout from "../components/Layout";

export default function ComingOut() {
  const t = useT();
  return (
    <Layout title={t("Coming out | The Pride Guide")} description={t("Gentle, practical help with coming out, and people in Madison to talk to.")}>
      <div className="band n-faith"><BandArt /><div className="page"><h1>{t("Coming out, at your own pace")}</h1></div></div>
      <div className="page prose">
        <p className="lead">{t("There's no deadline and no right way to do this. You can tell one person, everyone or nobody yet.")}</p>
        <h2>{t("Before you tell someone")}</h2>
        <ul>
          <li><strong>{t("Think about safety first.")}</strong>{" "}{t("If you rely on someone for housing or money and you're not sure how they'll react, it's okay to wait until you have a backup plan.")}</li>
          <li><strong>{t("Start with your safest person.")}</strong>{" "}{t("That could be a friend, a cousin or a counselor.")}</li>
          <li><strong>{t("Say who else knows.")}</strong>{" "}{t("Tell them whether it's private, so they don't share it for you.")}</li>
          <li><strong>{t("Pick the way that suits you.")}</strong>{" "}{t("A text or a letter counts just as much as a conversation.")}</li>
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

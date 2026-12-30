import { useT } from "../lib/i18n";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Feedback from "./Feedback";

const NAV = [
  { href: "/", label: "Places" },
  { href: "/plan", label: "Plan a night" },
  { href: "/history", label: "History" },
  { href: "/events", label: "Events" },
  { href: "/care", label: "Get care" },
  { href: "/resources", label: "Resources" },
  { href: "/santiago", label: "Santiago" },
];

// Swaps this page for a neutral one, so the Back button doesn't return here.
const leave = () => window.location.replace("https://www.weather.gov/mkx/");

export default function Layout({
  title,
  description,
  children,
  feedback = true,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  feedback?: boolean;
}) {
  const t = useT();
  const { pathname, asPath, locale } = useRouter();
  const other = locale === "es" ? "en" : "es";
  const url = (l: string) => `https://lgbtq-madison.vercel.app${l === "es" ? "/es" : ""}${asPath.split(/[?#]/)[0].replace(/^\/$/, "") || (l === "es" ? "" : "/")}`;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [asPath]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <link rel="canonical" href={url(locale ?? "en")} />
        <link rel="alternate" hrefLang="en" href={url("en")} />
        <link rel="alternate" hrefLang="es" href={url("es")} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://lgbtq-madison.vercel.app/photos/state-street-crosswalk-2022-preview.jpg" />
        <meta property="og:image:alt" content={t("A crosswalk painted as the Progress Pride flag on State Street.")} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <a className="skip" href="#main">{t("Skip to content")}</a>
      <header className="top">
        <div className="top-in">
          <Link href="/" className="brand">
            <img src="/icon.svg" alt="" width={26} height={26} />{t("Out in Madison")}</Link>
          <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? t("Close") : t("Menu")}
          </button>
          <nav id="nav" className={open ? "nav open" : "nav"} aria-label={t("Main")}>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
                {t(n.label)}
              </Link>
            ))}
            <Link href={asPath} locale={other} lang={other} hrefLang={other} className="lang" scroll={false}>{other === "es" ? "Español" : "English"}</Link>
          </nav>
          <Link href="/help" className="help-btn">{t("Get help")}<span className="wide-only">{" "}{t("now")}</span></Link>
        </div>
      </header>
      <main id="main">{children}</main>
      {feedback && <Feedback />}
      <footer className="foot">
        <div className="foot-in">
          <p>{t("Made in Madison by Bennett Kohlhepp.")}</p>
          <p>
            <Link href="/suggest">{t("Suggest a place")}</Link>
            <Link href="/people">{t("People")}</Link>
            <Link href="/coming-out">{t("Coming out")}</Link>
            <Link href="/about">{t("About")}</Link>
            <a href="https://github.com/bkohlhepp10/lgbtq-madison">{t("Code on GitHub")}</a>
          </p>
        </div>
      </footer>
      <button className="exit" onClick={leave} title={t("Leaves this site right away and opens a weather page")}>{t("Quick exit")}</button>
    </>
  );
}

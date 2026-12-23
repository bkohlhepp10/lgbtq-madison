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
  const { pathname, asPath } = useRouter();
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
        <meta property="og:type" content="website" />
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="top-in">
          <Link href="/" className="brand">
            <img src="/icon.svg" alt="" width={26} height={26} />
            The Pride Guide
          </Link>
          <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
          <nav id="nav" className={open ? "nav open" : "nav"} aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/help" className="help-btn">Get help<span className="wide-only"> now</span></Link>
        </div>
      </header>
      <main id="main">{children}</main>
      {feedback && <Feedback />}
      <footer className="foot">
        <div className="foot-in">
          <p>Made in Madison by Bennett Kohlhepp.</p>
          <p>
            <Link href="/suggest">Suggest a place</Link>
            <Link href="/coming-out">Coming out</Link>
            <Link href="/about">About</Link>
            <a href="https://github.com/bkohlhepp10/lgbtq-madison">Code on GitHub</a>
          </p>
        </div>
      </footer>
      <button className="exit" onClick={leave} title="Leaves this site right away and opens a weather page">
        Quick exit
      </button>
    </>
  );
}

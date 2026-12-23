import type { AppProps } from "next/app";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/anybody/standard.css";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "leaflet/dist/leaflet.css";
import "../styles/globals.css";
import { SavedProvider } from "../components/saved";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SavedProvider>
      <Component {...pageProps} />
      <Analytics />
    </SavedProvider>
  );
}

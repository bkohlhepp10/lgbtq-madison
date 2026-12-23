import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { GROUPS, SANTIAGO } from "../data/santiago";

type Lang = "es" | "en";
const T = {
  es: { h: "Santiago de Chile", lead: "Lugares LGBTQ+ para salir, cuidarse y encontrar apoyo.", pilot: "Esta guía es un piloto. Los datos vienen de fuentes publicadas y todavía falta revisarlos en persona. Confirma antes de ir.", source: "Fuente", map: "Ver en Google Maps", site: "Sitio web", help: "¿Necesitas hablar con alguien ahora?", l1: "Prevención del suicidio, gratis, las 24 horas, desde un celular", l2: "Ambulancia (SAMU)", l3: "Carabineros", pride: "Marcha del Orgullo", prideText: "Suele ser a fines de junio, por la Alameda. Busca la fecha de cada año con Movilh o Fundación Iguales.", gone: "Ya cerró", goneText: "Bunker, en Bombero Núñez 159, todavía sale en muchas guías, pero aparece como cerrado de forma permanente.", checked: "Revisado en línea el 22 de diciembre de 2026.", call: "Llamar al" },
  en: { h: "Santiago, Chile", lead: "LGBTQ+ places to go out, look after yourself and find support.", pilot: "This guide is a pilot. Details come from published sources and still need checking in person. Confirm before you go.", source: "Source", map: "Look up on Google Maps", site: "Website", help: "Need to talk to someone now?", l1: "Suicide prevention, free, 24 hours, from a cell phone", l2: "Ambulance (SAMU)", l3: "Police (Carabineros)", pride: "Pride march", prideText: "Usually in late June, along the Alameda. Check each year's date with Movilh or Fundación Iguales.", gone: "Now closed", goneText: "Bunker, at Bombero Núñez 159, still shows up in many guides but is listed as permanently closed.", checked: "Checked online on December 22, 2026.", call: "Call" },
};

export default function Santiago() {
  const [lang, setLang] = useState<Lang>("es");
  useEffect(() => { if (!navigator.language.toLowerCase().startsWith("es") && new URLSearchParams(location.search).get("lang") !== "es") setLang("en"); }, []);
  const t = T[lang];
  return (
    <Layout title="Santiago LGBTQ+ | The Pride Guide" description="Guía piloto LGBTQ+ de Santiago de Chile, en español e inglés.">
      <div lang={lang}>
        <div className="band n-health"><div className="page">
          <h1>{t.h}</h1>
          <p className="lead">{t.lead}</p>
          <div className="langs" role="group" aria-label="Idioma / Language">
            <button lang="es" aria-pressed={lang === "es"} onClick={() => setLang("es")}>Español</button>
            <button lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
          </div>
        </div></div>
        <div className="page">
          <p className="notice">{t.pilot}</p>
          <h2>{t.help}</h2>
          <ul className="plain">
            <li><a href="tel:*4141">{t.call} *4141</a> <span>{t.l1}</span></li>
            <li><a href="tel:131">{t.call} 131</a> <span>{t.l2}</span></li>
            <li><a href="tel:133">{t.call} 133</a> <span>{t.l3}</span></li>
          </ul>
          {GROUPS.map((g) => (
            <section key={g.id}>
              <h2>{g.title[lang]}</h2>
              <ul>
                {SANTIAGO.filter((p) => p.group === g.id).map((p) => (
                  <li key={p.id} className={`row n-${g.color}`}>
                    <h3 lang="es">{p.name}</h3>
                    <p>{p.about[lang]}</p>
                    <p className="proof">{t.source}: <a href={p.source.url} target="_blank" rel="noopener noreferrer">{p.source.label}</a></p>
                    <div className="acts">
                      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name}, ${p.address ?? ""}, Santiago, Chile`)}`} target="_blank" rel="noopener noreferrer">{t.map}</a>
                      {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer">{t.site}</a>}
                      {p.address && <span className="where" lang="es">{p.address}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <h2>{t.pride}</h2><p>{t.prideText}</p>
          <h2>{t.gone}</h2><p>{t.goneText} <a href="https://www.gayout.com/south-america/chile/santiago">{t.source}</a></p>
          <p className="proof">{t.checked}</p>
        </div>
      </div>
    </Layout>
  );
}

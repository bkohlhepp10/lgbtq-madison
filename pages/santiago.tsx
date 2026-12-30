import { useRouter } from "next/router";
import Layout from "../components/Layout";
import { GROUPS, SANTIAGO } from "../data/santiago";

type Lang = "es" | "en";
const T = {
  es: { h: "Santiago de Chile", lead: "Bares, clínicas y grupos LGBTQ+ en Santiago.", pilot: "Esta página todavía es una prueba. Los datos vienen de fuentes publicadas y nadie los ha revisado en persona, así que confirma antes de ir.", source: "Fuente", map: "Ver en Google Maps", site: "Sitio web", help: "¿Necesitas hablar con alguien ahora?", l1: "Prevención del suicidio, gratis, las 24 horas, desde un celular", l2: "Ambulancia (SAMU)", l3: "Carabineros", pride: "Marcha del Orgullo", prideText: "Suele ser a fines de junio, por la Alameda. Busca la fecha de cada año con Movilh o Fundación Iguales.", gone: "Ya cerró", goneText: "Bunker, en Bombero Núñez 159, todavía sale en muchas guías, pero aparece como cerrado de forma permanente.", checked: "Revisado en línea el 22 de diciembre de 2026.", call: "Llamar al" },
  en: { h: "Santiago, Chile", lead: "LGBTQ+ bars, clinics and groups in Santiago.", pilot: "This page is still a test. The details come from published sources and nobody has checked them in person, so confirm before you go.", source: "Source", map: "Look up on Google Maps", site: "Website", help: "Need to talk to someone now?", l1: "Suicide prevention, free, 24 hours, from a cell phone", l2: "Ambulance (SAMU)", l3: "Police (Carabineros)", pride: "Pride march", prideText: "Usually in late June, along the Alameda. Check each year's date with Movilh or Fundación Iguales.", gone: "Now closed", goneText: "Bunker, at Bombero Núñez 159, still shows up in many guides but is listed as permanently closed.", checked: "Checked online on December 22, 2026.", call: "Call" },
};

export default function Santiago() {
  const lang: Lang = useRouter().locale === "es" ? "es" : "en";
  const t = T[lang];
  return (
    <Layout title="Santiago LGBTQ+ | Out in Madison" description={T[lang].lead}>
      <div lang={lang}>
        <div className="band n-health"><div className="page">
          <h1>{t.h}</h1>
          <p className="lead">{t.lead}</p>
        </div></div>
        <div className="page">
          <figure className="photo">
            <div className="pair">
              <img src="/photos/santiago-pride-float.jpg" width={837} height={1046} alt={lang === "es" ? "Tres personas sonríen en un carro de la marcha mientras una agita una bandera del orgullo." : "Three people smile on a float at the march while one waves a Pride flag."} />
              <img src="/photos/santiago-pride-friends.jpg" width={1000} height={1251} alt={lang === "es" ? "Cuatro amigos abrazados, de espaldas, con banderas del orgullo." : "Four friends seen from behind, arms around each other, holding Pride flags."} />
            </div>
            <figcaption>{lang === "es" ? "Con mis amigos en la Marcha del Orgullo de Santiago." : "With my friends at Santiago Pride."}</figcaption>
          </figure>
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

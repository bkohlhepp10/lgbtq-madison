import { BandArt } from "../../components/Isthmus";
import { useT } from "../../lib/i18n";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import Layout from "../../components/Layout";
import { Proof, SaveButton } from "../../components/PlaceRow";
import { NEEDS, PLACES, Place, TIES, directions, placeById } from "../../data/places";

export const getStaticPaths: GetStaticPaths = ({ locales }) => ({
  paths: PLACES.flatMap((p) => locales!.map((locale) => ({ params: { id: p.id }, locale }))),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ place: Place }> = ({ params }) => ({
  props: { place: placeById(params!.id as string)! },
});

export default function PlacePage({ place }: { place: Place }) {
  const t = useT();
  const need = NEEDS.find((n) => n.id === place.need)!;
  const others = PLACES.filter((p) => p.need === place.need && p.id !== place.id && p.proof !== "pick").slice(0, 4);
  return (
    <Layout title={`${place.name} | ${t("The Pride Guide")}`} description={t(place.about)}>
      <div className={`band n-${place.need}`}><BandArt place={place} />
        <div className="page">
          <Link href={`/?need=${place.need}`}>{t(need.short)}</Link>
          <h1>{place.name}</h1>
        </div>
      </div>
      <article className="page">
        <p className="kind big">
          {t(place.kind)}
          <span className={`tie t-${place.tie}`}>{t(TIES[place.tie])}</span>
        </p>
        {place.notice && <p className="notice">{t(place.notice)}</p>}
        <p className="lead">{t(place.about)}</p>
        <dl className="facts">
          {place.address && (<><dt>{t("Address")}</dt><dd>{place.address}{t(", Madison")}</dd></>)}
          {place.phone && (<><dt>{t("Phone")}</dt><dd><a href={`tel:${place.phone.replace(/\D/g, "")}`}>{place.phone}</a></dd></>)}
          <dt>{t("Why it's here")}</dt><dd><Proof place={place} /></dd>
        </dl>
        <div className="acts wide">
          <a className="solid" href={directions(place)} target="_blank" rel="noopener noreferrer">
            {place.address ? t("Get directions") : t("Look up on Google Maps")}
          </a>
          {place.url && <a href={place.url} target="_blank" rel="noopener noreferrer">{t("Visit website")}</a>}
          <SaveButton place={place} />
          <Link href={`/suggest?fix=${place.id}`}>{t("Report a problem")}</Link>
        </div>
        {others.length > 0 && (
          <>
            <h2>{t("More places like this")}</h2>
            <ul className="plain">
              {others.map((p) => (
                <li key={p.id}><Link href={`/place/${p.id}`}>{p.name}</Link> <span>{t(p.kind)}</span></li>
              ))}
            </ul>
          </>
        )}
      </article>
    </Layout>
  );
}

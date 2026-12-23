import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import Layout from "../../components/Layout";
import { Proof, SaveButton } from "../../components/PlaceRow";
import { NEEDS, PLACES, Place, TIES, directions, placeById } from "../../data/places";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: PLACES.map((p) => ({ params: { id: p.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ place: Place }> = ({ params }) => ({
  props: { place: placeById(params!.id as string)! },
});

export default function PlacePage({ place }: { place: Place }) {
  const need = NEEDS.find((n) => n.id === place.need)!;
  const others = PLACES.filter((p) => p.need === place.need && p.id !== place.id && p.proof !== "pick").slice(0, 4);
  return (
    <Layout title={`${place.name} | The Pride Guide`} description={place.about}>
      <div className={`band n-${place.need}`}>
        <div className="page">
          <Link href={`/?need=${place.need}`}>{need.short}</Link>
          <h1>{place.name}</h1>
        </div>
      </div>
      <article className="page">
        <p className="kind big">
          {place.kind}
          <span className={`tie t-${place.tie}`}>{TIES[place.tie]}</span>
        </p>
        {place.notice && <p className="notice">{place.notice}</p>}
        <p className="lead">{place.about}</p>
        <dl className="facts">
          {place.address && (<><dt>Address</dt><dd>{place.address}, Madison</dd></>)}
          {place.phone && (<><dt>Phone</dt><dd><a href={`tel:${place.phone.replace(/\D/g, "")}`}>{place.phone}</a></dd></>)}
          <dt>Why it's here</dt><dd><Proof place={place} /></dd>
        </dl>
        <div className="acts wide">
          <a className="solid" href={directions(place)} target="_blank" rel="noopener noreferrer">
            {place.address ? "Get directions" : "Look up on Google Maps"}
          </a>
          {place.url && <a href={place.url} target="_blank" rel="noopener noreferrer">Visit website</a>}
          <SaveButton place={place} />
          <Link href={`/suggest?fix=${place.id}`}>Report a problem</Link>
        </div>
        {others.length > 0 && (
          <>
            <h2>More in {need.short.toLowerCase()}</h2>
            <ul className="plain">
              {others.map((p) => (
                <li key={p.id}><Link href={`/place/${p.id}`}>{p.name}</Link> <span>{p.kind}</span></li>
              ))}
            </ul>
          </>
        )}
      </article>
    </Layout>
  );
}

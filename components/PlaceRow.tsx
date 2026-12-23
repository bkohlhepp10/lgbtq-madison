import { useT } from "../lib/i18n";
import Link from "next/link";
import { Place, TIES, directions, prettyDate } from "../data/places";
import { useSaved } from "./saved";

export function SaveButton({ place }: { place: Place }) {
  const t = useT();
  const { saved, toggle, ready } = useSaved();
  const on = saved.includes(place.id);
  return (
    <button className="save" aria-pressed={on} disabled={!ready} onClick={() => toggle(place.id)}>
      {on ? t("Saved") : t("Save")}
      <span className="sr"> {place.name}</span>
    </button>
  );
}

export function Proof({ place }: { place: Place }) {
  const t = useT();
  const src = place.source && (
    <a href={place.source.url} target="_blank" rel="noopener noreferrer">{place.source.label}</a>
  );
  return (
    <p className="proof">
      {t(place.why)} {src && <>{t("Source:")}{" "}{src}. </>}
      {place.proof === "listed" && t("We haven't confirmed the details ourselves. ")}{t("Checked")}{" "}{prettyDate(place.checked, t.es)}.
    </p>
  );
}

export default function PlaceRow({
  place,
  selected,
  onMap,
  miles,
}: {
  place: Place;
  selected: boolean;
  onMap: (id: string) => void;
  miles?: number;
}) {
  const t = useT();
  return (
    <li id={`p-${place.id}`} className={`row n-${place.need}${selected ? " on" : ""}`}>
      <h3><Link href={`/place/${place.id}`}>{place.name}</Link></h3>
      <p className="kind">
        {t(place.kind)}
        <span className={`tie t-${place.tie}`}>{t(TIES[place.tie])}</span>
      </p>
      <p>{t(place.about)}</p>
      {place.notice && <p className="notice">{t(place.notice)}</p>}
      <Proof place={place} />
      <div className="acts">
        <a href={directions(place)} target="_blank" rel="noopener noreferrer">
          {place.address ? t("Directions") : t("Look up on Google Maps")}
          <span className="sr">{" "}{t("for")}{" "}{place.name}</span>
        </a>
        {place.url && (
          <a href={place.url} target="_blank" rel="noopener noreferrer">{t("Website")}<span className="sr">{" "}{t("for")}{" "}{place.name}</span></a>
        )}
        {place.lat != null && (
          <button onClick={() => onMap(place.id)}>{t("Show on map")}<span className="sr">: {place.name}</span></button>
        )}
        <SaveButton place={place} />
        {place.address && (
          <span className="where">
            {place.address}
            {miles != null && `, ${miles < 0.1 ? t("less than 0.1 miles away") : t("{n} miles away", { n: miles.toFixed(1) })}`}
          </span>
        )}
      </div>
    </li>
  );
}

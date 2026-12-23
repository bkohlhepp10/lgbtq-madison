import Link from "next/link";
import { Place, TIES, directions, prettyDate } from "../data/places";
import { useSaved } from "./saved";

export function SaveButton({ place }: { place: Place }) {
  const { saved, toggle, ready } = useSaved();
  const on = saved.includes(place.id);
  return (
    <button className="save" aria-pressed={on} disabled={!ready} onClick={() => toggle(place.id)}>
      {on ? "Saved" : "Save"}
      <span className="sr"> {place.name}</span>
    </button>
  );
}

export function Proof({ place }: { place: Place }) {
  const src = place.source && (
    <a href={place.source.url} target="_blank" rel="noopener noreferrer">{place.source.label}</a>
  );
  return (
    <p className="proof">
      {place.why} {src && <>Source: {src}. </>}
      {place.proof === "listed" && "We haven't confirmed the details ourselves. "}
      Checked {prettyDate(place.checked)}.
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
  return (
    <li id={`p-${place.id}`} className={`row n-${place.need}${selected ? " on" : ""}`}>
      <h3><Link href={`/place/${place.id}`}>{place.name}</Link></h3>
      <p className="kind">
        {place.kind}
        <span className={`tie t-${place.tie}`}>{TIES[place.tie]}</span>
      </p>
      <p>{place.about}</p>
      {place.notice && <p className="notice">{place.notice}</p>}
      <Proof place={place} />
      <div className="acts">
        <a href={directions(place)} target="_blank" rel="noopener noreferrer">
          {place.address ? "Directions" : "Look up on Google Maps"}
          <span className="sr"> for {place.name}</span>
        </a>
        {place.url && (
          <a href={place.url} target="_blank" rel="noopener noreferrer">Website<span className="sr"> for {place.name}</span></a>
        )}
        {place.lat != null && (
          <button onClick={() => onMap(place.id)}>Show on map<span className="sr">: {place.name}</span></button>
        )}
        <SaveButton place={place} />
        {place.address && (
          <span className="where">
            {place.address}
            {miles != null && `, ${miles < 0.1 ? "less than 0.1" : miles.toFixed(1)} miles away`}
          </span>
        )}
      </div>
    </li>
  );
}

import { LAKES, spot } from "../lib/lakes";
import type { Place } from "../data/places";

// Madison's lakes as artwork. On the homepage every dot is a real listing.
export default function Isthmus({ pins }: { pins: Place[] }) {
  return (
    <svg className="isthmus" viewBox="150 200 1430 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={LAKES} />
      {pins.map((p) => {
        const { x, y } = spot(p.lat!, p.lng!);
        return <circle key={p.id} className={`n-${p.need}${x < 1030 && y < 445 ? " under" : ""}`} cx={x} cy={y} r={9} />;
      })}
    </svg>
  );
}

// The same lakes behind a page heading, with a pin when the page is about one place.
export function BandArt({ place }: { place?: Place }) {
  const at = place?.lat != null ? spot(place.lat, place.lng!) : null;
  const c = at ?? { x: 860, y: 700 };
  return (
    <svg className="band-art" viewBox={`${c.x - 760} ${c.y - 260} 1040 460`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={LAKES} />
      {at && <><circle className="halo" cx={at.x} cy={at.y} r={44} /><circle className="dot" cx={at.x} cy={at.y} r={17} /></>}
    </svg>
  );
}

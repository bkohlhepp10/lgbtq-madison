# Out in Madison

Formerly The Pride Guide. A guide to LGBTQ+ places, groups and services in Madison, Wisconsin. Every listing says why it's here and when it was last checked.

Live site: https://lgbtq-madison.vercel.app

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. You need Node 20.9 or newer.

## Add or fix a place

All listings are in `data/places.ts`, with notes at the top of the file. Update `checked` whenever you look at a listing again. When a place closes, delete its entry and add it to `CLOSED` at the bottom.

Leave out `address`, `lat` and `lng` if you aren't sure of them. The place still shows in the list, just not on the map. To find coordinates, use the free [US Census geocoder](https://geocoding.geo.census.gov/geocoder/).

## Weekly check

Every Monday, GitHub visits every link in the guide and opens an issue called "Listings to check" if any are broken, or if a listing hasn't been checked in 120 days. Run it yourself with `node scripts/check-listings.mjs`. You need Node 22.18 or newer for this one.

## Other data

- `data/history.ts`: the timeline. This file is shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), because its dates and addresses come from the [Wisconsin LGBTQ History Project](https://www.wislgbthistory.com/).
- `data/tour.ts`: the walking tour stops, in order. Same license as the timeline.
- `data/santiago.ts`: the Santiago pilot, in Spanish and English.
- `lib/night.ts`: moods and stops for the night planner.
- `lib/search.ts`: the everyday words that search understands.

## Suggestions and feedback

The suggestion form and the "Did this page help you?" buttons send rows to a Google Sheet through SheetDB. The sheet needs these column headers: `Name`, `Category`, `Description`, `Link`, `Reason`.

Set `SHEETDB_URL` in Vercel under Settings > Environment Variables to use your own SheetDB address.

## Credits

- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Coordinates from the US Census Bureau
- Typefaces: Anybody and Atkinson Hyperlegible
- Each listing links to its source
- Santiago Pride kiss photo, 2026, by Luis Lobos Robles, used with permission. Not free to reuse
- GALVAnize march, 1989, by [James Steakley](https://commons.wikimedia.org/wiki/File:GALVAnize,_Madison,_Wisconsin_-_(01).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped
- Pride crosswalk, 2022, by [Warren LeMay](https://commons.wikimedia.org/wiki/File:Rainbow_Pride_Flag_Crosswalk,_State_Street,_Madison,_WI_(52734135924).jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), cropped. Also the link preview image

## People and Spanish

- `data/people.ts` holds the people page. Only include an identity someone has shared publicly, and always add a source.
- The whole site is in English and Spanish (`/es/...`). Spanish text lives in `data/es.ts`, matched to the English. After changing any English text, run `npm run check:es` to see what needs translating. Anything missing shows in English.

## Get care

`data/care.ts` holds the clinics. Each answer is yes, no or ask, and "ask" means the clinic's sources don't say. After calling a clinic, update its answers and set `called` to the date, plus `days` (until a first appointment) and `bus` if you know them. The "Near a bus stop" and "Walk in" filters appear once a clinic matches.

## Testing by bus

`/gaps` shows how long the bus takes from each neighborhood to free or low-cost HIV testing. The times are worked out by `node scripts/bus-times.mjs --show`, from Metro's weekday timetables and the city's open data. When Metro changes its schedule (the current one ends March 6, 2027), update the trips in that script and run it again.

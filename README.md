# The Pride Guide

A guide to LGBTQ+ places, groups and services in Madison, Wisconsin. Every listing says why it's here and when it was last checked.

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

## Suggestions and feedback

The suggestion form and the "Did this page help you?" buttons send rows to a Google Sheet through SheetDB. The sheet needs these column headers: `Name`, `Category`, `Description`, `Link`, `Reason`.

Set `SHEETDB_URL` in Vercel under Settings > Environment Variables to use your own SheetDB address.

## Credits

- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Coordinates from the US Census Bureau
- Typefaces: Anybody and Atkinson Hyperlegible
- Each listing links to its source

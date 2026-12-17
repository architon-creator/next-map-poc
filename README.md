# Next map POC

Simple Next.js app with an airline-style route map from Tokyo Narita, at `/map`.

- Add a city: add one line to `lib/routes.ts`.
- Map component: `components/RouteMap.tsx` (d3-geo, topojson-client, world-atlas).
- Sample data only. Not an official flight schedule.

```
npm install
npm run dev
```

Open http://localhost:3000/map

## MapLibre option

A second version is at http://localhost:3000/map-maplibre, using MapLibre GL JS with free OpenFreeMap tiles (no API key).
`npm run dev` and `npm run build` copy the MapLibre worker into `public/maplibre` first.

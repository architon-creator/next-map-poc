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

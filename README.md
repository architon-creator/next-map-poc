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

## Boarding pass (Google Wallet)

Page: `/boarding-pass`. Sample data is in `lib/boarding-pass.ts`.

Set these environment variables (Vercel project settings, or `.env.local`). Never commit the key.

| Name | Value |
|---|---|
| `GOOGLE_WALLET_ISSUER_ID` | Issuer ID from the Google Pay & Wallet Console |
| `GOOGLE_WALLET_SERVICE_ACCOUNT_EMAIL` | `client_email` from the service account key file |
| `GOOGLE_WALLET_PRIVATE_KEY` | `private_key` from the same file |

Also enable the Google Wallet API in the Google Cloud project, and add the service account email as a user in the Wallet Console.

Before a public launch: request publishing access, use Google's official button artwork, and require sign-in on `/api/wallet-pass`.

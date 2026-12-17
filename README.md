# Next map POC

A Next.js app holding these proofs of concept. All data is sample data, not a real flight schedule or booking.

## POCs in this repo

| POC | Page | Live link | Main files | Needs |
|---|---|---|---|---|
| Route map with D3 | `/map` | https://next-map-poc.vercel.app/map | `components/RouteMap.tsx`, `lib/routes.ts` | Nothing extra |
| Route map with MapLibre | `/map-maplibre` | https://next-map-poc.vercel.app/map-maplibre | `components/MapLibreRouteMap.tsx`, `lib/routes.ts` | WebGL2 browser, OpenFreeMap tiles (no API key) |
| Boarding pass with Google Wallet | `/boarding-pass` | https://next-map-poc.vercel.app/boarding-pass | `lib/boarding-pass.ts`, `lib/google-wallet.ts`, `app/api/wallet-pass/route.ts` | Google Wallet setup (below) |

The Google Wallet issuer account is in demo mode, so only its admins, developers and test users can save the pass.

## Update terminal and gate

Page: `/update-gate`. It changes the flight class in Google Wallet, so saved passes update. Set `GATE_UPDATE_SECRET` (12 characters or more) next to the Google Wallet values. The `/boarding-pass` web page still shows the sample values in `lib/boarding-pass.ts`.

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:3000 followed by a page from the table.

## Route maps

- Add a city: add one line to `lib/routes.ts`.
- The D3 map uses d3-geo, topojson-client and world-atlas.
- `npm run dev` and `npm run build` first copy the MapLibre worker into `public/maplibre`.

## Boarding pass (Google Wallet)

Page: `/boarding-pass`. Sample data is in `lib/boarding-pass.ts`.

Set these environment variables (Vercel project settings, or `.env.local`). Never commit the key. Redeploy after changing a value. The Issuer ID is digits only; it is not the Merchant ID (`BCR2...`).

| Name | Value |
|---|---|
| `GOOGLE_WALLET_ISSUER_ID` | Issuer ID from the Google Pay & Wallet Console |
| `GOOGLE_WALLET_SERVICE_ACCOUNT_EMAIL` | `client_email` from the service account key file |
| `GOOGLE_WALLET_PRIVATE_KEY` | `private_key` from the same file |

Also enable the Google Wallet API in the Google Cloud project, and add the service account email as a user in the Wallet Console.

Before a public launch: request publishing access, use Google's official button artwork, and require sign-in on `/api/wallet-pass`.

## Apple Wallet semantic pass (code only)

`lib/apple-pass.ts` builds the `pass.json` content for an iOS 26 semantic boarding pass from the sample data.
It is not signed or packaged, so it cannot be added to an iPhone. That needs an Apple Developer Program membership and a Pass Type ID certificate.

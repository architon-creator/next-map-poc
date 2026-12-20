# Next map POC

A Next.js app holding these proofs of concept. All data is sample data, not a real flight schedule or booking.

## POCs in this repo

| POC | Page | Live link | Main files | Needs |
|---|---|---|---|---|
| Route map with D3 | `/map` | https://next-map-poc.vercel.app/map | `components/RouteMap.tsx`, `lib/routes.ts` | Nothing extra |
| Route map with MapLibre | `/map-maplibre` | https://next-map-poc.vercel.app/map-maplibre | `components/MapLibreRouteMap.tsx`, `lib/routes.ts` | WebGL2 browser, OpenFreeMap tiles (no API key) |
| Boarding pass with Google Wallet | `/boarding-pass` | https://next-map-poc.vercel.app/boarding-pass | `lib/boarding-pass.ts`, `lib/google-wallet.ts`, `app/api/wallet-pass/route.ts` | Google Wallet setup (below) |
| Checkout with payment redirect and Back-button guard | `/checkout/confirmation` | https://next-map-poc.vercel.app/checkout/confirmation | `app/checkout/*`, `app/mock-gateway/page.tsx`, `lib/checkout.ts`, `lib/use-back-lock.ts` | Nothing extra (set `NEXT_PUBLIC_PAYMENT_GATEWAY_URL` for a real payment site) |

The Google Wallet issuer account is in demo mode, so only its admins, developers and test users can save the pass.

## Update terminal and gate

Page: `/update-gate`. It changes the flight class in Google Wallet, so saved passes update. Set `GATE_UPDATE_SECRET` (12 characters or more) next to the Google Wallet values. The `/boarding-pass` web page still shows the sample values in `lib/boarding-pass.ts`.

## Repository layout

This is a pnpm and Turborepo monorepo. The Next.js web app stays at the repo root (so the Vercel deployment is unchanged). The mobile app lives in `apps/mobile`. Shared code can go in `packages/`.

```
app/, components/, lib/   Next.js web app (root)
apps/mobile               Expo app "flight-search"
packages/                 shared packages (none yet)
```

## Run locally

Use pnpm (Node 22 or newer). Run `corepack enable` once if `pnpm` is not found.

```
pnpm install
pnpm dev          # web app
pnpm mobile       # mobile app (Expo)
pnpm check        # type check web and mobile through Turborepo
```

Then open http://localhost:3000 followed by a page from the table.

## Route maps

- Add a city: add one line to `lib/routes.ts`.
- The D3 map uses d3-geo, topojson-client and world-atlas.
- `pnpm dev` and `pnpm build` first copy the MapLibre worker into `public/maplibre`.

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

## Apple Wallet semantic pass

`/api/apple-pass` signs and returns a `.pkpass` for the sample flight ("Add to Apple Wallet" on `/boarding-pass`).
Not yet tested with a real Apple certificate or iPhone. Until these variables are set it replies "not set up":

| Variable | Value |
|---|---|
| `APPLE_PASS_TYPE_ID` | Pass Type ID, e.g. `pass.com.yourname.boarding` |
| `APPLE_TEAM_ID` | Apple Developer Team ID |
| `APPLE_PASS_CERT` | Pass Type ID certificate (PEM) |
| `APPLE_PASS_KEY` | Its private key (PEM, secret) |
| `APPLE_PASS_KEY_PASSPHRASE` | Only if the key is encrypted |
| `APPLE_WWDR_CERT` | Apple WWDR intermediate certificate (PEM) |

A certificate needs Apple Developer Program membership. Never commit the key.

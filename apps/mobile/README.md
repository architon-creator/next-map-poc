# Flight Search (mobile POC)

Expo app: search screen, then the web flight selection page (`/flights` in this repo) in a web view.

    pnpm install                                      # run once, from the repo root
    pnpm mobile                                       # from the repo root: open with Expo Go
    pnpm dlx eas-cli@latest build -p android --profile preview   # from apps/mobile: Android APK, needs a free Expo account

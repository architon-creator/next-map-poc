# Feature: Flight selection

> Dry-run example. Made-up stories used to test the AI workflow. Not a real requirement.

## Goal and scope

Help travellers choose a flight on the sample flight list page (`app/flights/page.tsx`), which is shown inside the mobile app's web view. In scope: sorting and showing flight duration. Out of scope: real flight data, filters by airline, booking.

## Stories

| Order | Story                                         | Depends on | Status      |
| ----- | --------------------------------------------- | ---------- | ----------- |
| 1     | [FLT-001](stories/FLT-001-sort-flights.md)    | none       | done        |
| 2     | [FLT-002](stories/FLT-002-show-duration.md)   | FLT-001    | not started |

Status values: not started, in progress, done.

## Shared decisions

- **Data shapes:** `Flight` (`id`, `depart`, `arrive`, `price`) and the sample data live in `lib/flights.ts`. Duration is added in FLT-002, which first needs a decision on time zones.
- **Sorting:** `sortFlights` and `parseSort` in `lib/flights.ts`. A new sort option must be added to `sortOptions` and the page labels.
- **Sort state:** kept in the `sort` query param and passed on in every flight link.
- **Shared components:** none yet.
- **Prismic content models and labels:** none in this repo (no `en.json`). Labels stay in code until the page moves to the real project.
- **Routing and navigation:** the page is `/flights`, with query params `from`, `to`, `date`, `adults`, `selected`. New params must keep these working.
- **Error handling and accessibility rules:** the page must work inside the mobile web view and be usable by keyboard and screen reader.

## Owners

- Business analyst: example
- Tech lead: example
- Prismic model owner for this feature: not applicable

## Release

- Feature branch: `feat/flight-selection`
- Partial stories must not be visible to users before the feature is complete.

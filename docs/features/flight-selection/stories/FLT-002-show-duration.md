---
id: FLT-002
title: Show flight duration
feature: flight-selection
depends-on: [FLT-001]
status: ready
figma: none
---

# FLT-002 Show flight duration

## Summary

As a traveller, I want to see how long each flight takes, so that I can compare flights.

## Requirements

- R1. Each flight card shows the total flight duration.
- R2. The user can also sort by duration.

## Acceptance criteria

- AC-1. Given the flight list is shown, then each flight shows its duration, for example "6h 30m".
- AC-2. Given the user chooses "Duration" in the sort control, then flights are listed from shortest to longest.

## Out of scope

- Layover details.

## Labels (en.json)

| Page key | Label key    | English text | New / changed / removed |
| -------- | ------------ | ------------ | ----------------------- |
| Flights  | sortDuration | Duration     | new                     |

## Prismic

- New or changed custom types or slices: none
- Breaking change for editors: no

## Open questions

- None.

---
id: FLT-001
title: Sort flights
feature: flight-selection
depends-on: []
status: done
figma: none
---

# FLT-001 Sort flights

## Summary

As a traveller, I want to sort the flight list, so that I can find the cheapest or earliest flight quickly.

## Requirements

- R1. The user can sort the flight list by price or by departure time.
- R2. The sort choice stays when the user selects a flight.
- R3. The page works inside the mobile web view.

## Acceptance criteria

- AC-1. Given the flight list is shown, when the user chooses "Price", then flights are listed from lowest to highest price.
- AC-2. Given the flight list is shown, when the user chooses "Departure", then flights are listed from earliest to latest departure.
- AC-3. Given the user has chosen a sort order, when the user selects a flight, then the same sort order is still applied.
- AC-4. The sort control can be used with a keyboard and is announced correctly by a screen reader.

## Out of scope

- Filtering by airline or stops.

## Labels (en.json)

| Page key | Label key | English text | New / changed / removed |
| -------- | --------- | ------------ | ----------------------- |
| Flights  | sortBy    | Sort by      | new                     |
| Flights  | sortPrice | Price        | new                     |
| Flights  | sortDeparture | Departure | new                    |

## Prismic

- New or changed custom types or slices: none
- Breaking change for editors: no

## Open questions

- Answered during the dry run (assumptions by the developer, to confirm with the BA team):
  - Default order: the data order, no sort applied.
  - The sort is kept in the URL as `?sort=price` or `?sort=departure`. Unknown values mean no sort.
  - Control: two links in a `nav` labelled "Sort by". The active one has `aria-current="true"`.
  - Ties keep the data order.
  - Labels are plain strings in the page (this repo has no `en.json`).

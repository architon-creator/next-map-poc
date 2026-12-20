# Feature: <name>

## Goal and scope

<Two to five lines. What the feature is for, and what is in and out of scope.>

## Stories

| Order | Story                                  | Depends on | Status      |
| ----- | -------------------------------------- | ---------- | ----------- |
| 1     | [CHK-001](stories/CHK-001-cart.md)     | none       | not started |
| 2     | [CHK-002](stories/CHK-002-payment.md)  | CHK-001    | not started |

Status values: not started, in progress, done.

## Shared decisions

Everything that more than one story must follow. Add to this list when a story makes a new decision.

- **Data shapes:** <types, API contracts, where they live. If a later story needs a change to a data shape, write the change here before that story starts.>
- **Shared components:** <name and path>
- **Prismic content models and labels:** <page keys, who owns the models>
- **Routing and navigation:** <paths>
- **Error handling and accessibility rules:** <rules>

## Owners

- Business analyst: <name>
- Tech lead: <name>
- Prismic model owner for this feature: <name> (one owner, so two stories do not change the same model in different ways)

## Release

- Feature branch or feature flag: <name>
- Partial stories must not be visible to users before the feature is complete.

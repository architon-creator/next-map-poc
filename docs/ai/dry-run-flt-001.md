# Dry run: FLT-001 through the planner

This is what the `planner` agent and the `story-to-plan` skill should produce for the made-up story `docs/features/flight-selection/stories/FLT-001-sort-flights.md`. It was written by following the skill by hand against the real code in `app/flights/page.tsx`. Nothing was implemented.

## Understanding

Add a sort control to the flight list so the traveller can order flights by price or departure time. The chosen order must survive selecting a flight. The page runs inside the mobile web view.

## Unclear points (the developer must answer these before work starts)

1. **Default order.** The story does not say what order applies before the user chooses. Today the list is in data order (XX001, XX003, XX005). Keep that, or default to price?
2. **How the choice is remembered (R2, AC-3).** The page is a server component and every flight is a plain link that rebuilds the query string from `from`, `to`, `date` and `adults` only. A `sort` value would be dropped on selection. The story does not say whether the sort should live in the URL (`?sort=price`). The feature README says new query params must keep the existing ones working, so a `sort` param looks right, but the BA team should confirm.
3. **Sort control type.** There is no Figma link. Buttons, tabs, a dropdown or links? Because the page has no client JavaScript today, a dropdown would need a form or client code. Which is wanted?
4. **Ties.** Two flights with the same price or departure time: which comes first?
5. **Departure time across midnight.** Departure is a time of day on the chosen date, so sorting by the `HH:MM` text works. Confirm there are no flights that depart on the next day.
6. **Labels.** The story lists keys for `en.json`, but this repo has no `en.json`. Where should the three labels live? In the real project they go through the Prismic flow; here they would be plain strings.
7. **Accessibility (AC-4).** "Announced correctly" needs a rule. Suggested: the control has a visible label ("Sort by"), uses real buttons or links, and marks the active choice with `aria-current` or `aria-pressed`. Confirm.

## Reuse

Nothing to reuse from earlier stories (this is the first). The `base` query string logic in `app/flights/page.tsx` should be extended, not duplicated.

## Changes

1. `app/flights/page.tsx`: read `q.sort`, validate it (`price` or `departure`, anything else falls back to the default), sort a copy of the flights, add `sort` to the links.
2. A small sort control (in the same file or `components/FlightSortControl.tsx`), depending on the answer to point 3.
3. Labels as plain strings (point 6).

## Test plan

| AC   | Test                                                              | Type       | Axe check |
| ---- | ----------------------------------------------------------------- | ---------- | --------- |
| AC-1 | Sorting function returns flights in ascending price order         | Vitest     | no        |
| AC-2 | Sorting function returns flights in ascending departure order     | Vitest     | no        |
| AC-3 | Selecting a flight keeps `sort` in the URL and the list order     | Playwright | no        |
| AC-4 | Sort control reachable by keyboard, active option exposed to AT   | Playwright | yes       |

**Problem:** this repo has no Vitest or Playwright. Only `pnpm check` and `pnpm build` exist. The test table cannot be carried out here. In the real project both exist.

## Risks and out of scope

- Risk: an invalid `sort` value in the URL must not crash the page.
- Risk: the three flights are made-up data, so sorting is easy to get "right" by accident. Tests should use data where the price order and the departure order differ.
- Out of scope: filtering (per the story), duration (FLT-002).

## Findings about the workflow itself

These are the things the dry run showed that need fixing in the skills or the story template.

1. **The story template assumes `en.json` and Prismic.** The `prismic-labels` skill would send the developer looking for files that do not exist in this repo. Skills should say what to do when the repo has no label file.
2. **The story template has no field for "how state is kept"** (URL, session, server). This was the biggest gap in the story (point 2). A short "behaviour details" checklist would catch it: default state, ordering ties, empty and error states, persistence, accessibility rule.
3. **The planner found seven questions in a story that looked complete.** This is the value of the planner step. A story with "Open questions: none" is not the same as a story with no open questions.
4. **A dependency problem shows up in FLT-002.** Duration cannot be computed from `depart` and `arrive` text, because flights cross time zones and the data has no zone or airport. The data shape must change first. The feature README should record this decision before FLT-002 starts.
5. **The test plan depends on tools the repo may not have.** The planner should check which test tools exist and say so, as done above.

## Fixes made after the dry run

- `docs/templates/story.template.md`: new "Behaviour details" section (default state, where state is kept, empty and error states, ordering and ties, accessibility rule, environment, data dependencies).
- `.github/skills/story-to-plan/SKILL.md`: the planner now checks the Behaviour details section, checks which test tools exist, and handles repos without `en.json`.
- `.github/skills/prismic-labels/SKILL.md`: stops early when the repo has no `en.json` or `cms` package.
- `docs/templates/feature-README.template.md`: data shape changes needed by a later story must be recorded before that story starts.

The sample stories in this folder were left as they were, without the new section, so the planner output above still shows what the old template missed.

## Phase A and B result (FLT-001 implemented)

- **Phase A (no tests):** `lib/flights.ts` and `app/flights/page.tsx`. Type check and build passed. The running page was checked with `curl`: price order XX005, XX001, XX003; departure order XX003, XX001, XX005; an unknown `sort` keeps the data order; `sort` stays in the flight links.
- **Phase B (tests):** `lib/flights.test.ts`, 8 Vitest tests, all passing. Reversing the price comparator made 2 tests fail, so the tests do catch a wrong sort.
- **Added dependency:** `vitest` (dev dependency, workspace root) and a `test` script. Needed because the repo had no test runner.

AC coverage:

| AC   | Covered by                                                          | Result  |
| ---- | ------------------------------------------------------------------- | ------- |
| AC-1 | Vitest `AC-1` test                                                  | passed  |
| AC-2 | Vitest `AC-2` test                                                  | passed  |
| AC-3 | Checked by hand with `curl`. Needs a Playwright test.               | not automated |
| AC-4 | Markup uses a labelled `nav` and `aria-current`. Needs Playwright with axe. | not automated |

More findings:

1. **`implement-from-story` says to run `pnpm biome check .`.** This repo has no Biome, so the step fails here. The skill should say "if the repo has Biome".
2. **Two of four ACs cannot be covered by Vitest.** Behaviour in the browser (AC-3) and accessibility (AC-4) need Playwright. The skill correctly says to mark them, but the real project must have a place where those tests go.
3. **The developer had to decide seven things the story left open.** They are recorded in the story under "Open questions". In a real sprint the BA team should answer them first.

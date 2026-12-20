---
name: implement-from-story
description: Implement an approved plan for a user story, staying inside the acceptance criteria and reusing earlier stories' work. Use after story-to-plan, or when asked to "implement story" or "build this story".
---

# Implement from story

Use this skill after the plan is approved.

## Steps

1. Re-read the feature README and the story. Check that the plan still matches them.
2. Work in small steps. For each acceptance criterion (AC):
   1. write or update the test first (Vitest for logic and components, Playwright for user flows),
   2. write the smallest change that makes it pass,
   3. run the related test.
3. Reuse existing code. Search the repo and earlier stories before creating a component, hook, type or API helper. Do not redefine shared models.
4. Stay inside the story. If you find a useful extra change, do not make it. Write it down as a suggestion for the pull request.
5. If the story conflicts with a shared decision in the feature README, stop and ask. When it is resolved, update the README.
6. For any change to labels or Prismic models, follow the `prismic-labels` skill.
7. When all ACs are covered, run the `definition-of-done` skill.
8. Update the feature README: story status, and any new shared decision (data shape, shared component, API contract, Prismic model).

## Rules

- Do not change CI, hooks, lint or release config unless the story asks for it.
- Do not edit generated files (`customtypes/*`, `prismicio-types.d.ts`). Change the source and regenerate.
- Do not add dependencies without saying so clearly. Snyk will scan them.
- Never use `--no-verify`, `eslint-disable`, `biome-ignore`, skipped tests or similar to get past a check.
- Keep each commit focused. Mention the story id in the commit message.

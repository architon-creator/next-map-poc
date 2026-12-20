---
name: story-to-plan
description: Turn a user story Markdown file into an implementation plan and test plan before any code is written. Use when a developer starts a story, asks for a plan, or says "plan this story". Reads the feature README and earlier stories first.
---

# Story to plan

Use this skill at the start of a story, before writing code.

## Steps

1. Find the story file in `docs/features/<feature>/stories/`. If the user did not name one, ask which story.
2. Read, in this order:
   - `docs/features/<feature>/README.md` (goal, shared decisions, story list and status),
   - every story listed in `depends-on` and any earlier story of the same feature,
   - the story itself.
3. Write a short plan with these parts:
   - **Understanding:** the story in two or three sentences.
   - **Unclear points:** every requirement or acceptance criterion that is vague, missing or conflicts with a shared decision. Number them. Ask the user to answer them. Stop here if any point blocks the work.
   - **Reuse:** components, types, API calls and Prismic models from earlier stories that this story must reuse.
   - **Changes:** the files and packages you expect to change, in order.
   - **Test plan:** a table with one row per acceptance criterion (AC-1, AC-2, ...): which test covers it, Vitest or Playwright, and whether it needs an axe accessibility check.
   - **Labels and Prismic:** new or changed keys in `en.json`, and whether custom types need to be regenerated (see the `prismic-labels` skill).
   - **Risks and out of scope:** what you will not do.
4. Do not write code. Do not change files. Wait for the developer to approve the plan.

## Rules

- Never invent requirements. If the story says nothing about it, it is an unclear point, not a decision.
- Keep the plan to one screen where possible.
- Plain, complete sentences. No filler.

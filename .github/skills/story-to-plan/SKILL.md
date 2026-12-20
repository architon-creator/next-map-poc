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
3. Check the story's "Behaviour details" section. Any line that is empty, missing or "not applicable" without a reason is an unclear point. Also check that every state the story mentions (for example a sort choice) has a stated place where it is kept.
4. Write a short plan with these parts:
   - **Understanding:** the story in two or three sentences.
   - **Unclear points:** every requirement or acceptance criterion that is vague, missing or conflicts with a shared decision. Number them. Ask the user to answer them. Stop here if any point blocks the work.
   - **Reuse:** components, types, API calls and Prismic models from earlier stories that this story must reuse.
   - **Changes:** the files and packages you expect to change, in order.
   - **Test plan:** a table with one row per acceptance criterion (AC-1, AC-2, ...): which test covers it, Vitest or Playwright, and whether it needs an axe accessibility check. First check which test tools the repo really has (`package.json` scripts and dependencies). If one is missing, say so under the table. Do not invent tests that cannot run.
   - **Labels and Prismic:** new or changed keys in `en.json`, and whether custom types need to be regenerated (see the `prismic-labels` skill). If the repo has no `en.json`, say where the labels will live instead and ask the developer to confirm.
   - **Risks and out of scope:** what you will not do.
5. Do not write code. Do not change files. Wait for the developer to approve the plan.

## Rules

- Never invent requirements. If the story says nothing about it, it is an unclear point, not a decision.
- Keep the plan to one screen where possible.
- Plain, complete sentences. No filler.

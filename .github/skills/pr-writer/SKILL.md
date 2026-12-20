---
name: pr-writer
description: Write a pull request description that links the user story and shows which acceptance criteria are covered by which tests. Use when opening or updating a pull request, or when asked to "write the PR".
---

# PR writer

## Steps

1. Collect: the story file path and id, the feature name, the list of changed packages (`git diff --stat`), and the result of the `definition-of-done` skill.
2. Fill in `.github/PULL_REQUEST_TEMPLATE.md`. Keep every heading.
3. Title: `<type>(<scope>): <summary> [<story id>]`, for example `feat(booking): add seat selection [CHK-002]`. Follow the repository's PR title lint rule if one exists.
4. Make the acceptance criteria table complete: each AC, the test that covers it, and the result.
5. Under "Prismic and labels", list every `en.json` key that was added, renamed or removed, whether custom types were regenerated, and whether a push or migration is still waiting for a human.
6. Under "Reviewer notes", list suggestions you did **not** implement because they were out of scope, and any decision that should be added to the feature README.

## Rules

- Write clear, complete sentences. No filler and no marketing words.
- Do not claim a check passed unless it ran.
- Do not include secrets, tokens or internal URLs that should not be public.

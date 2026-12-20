---
name: write-tests-from-story
description: Phase B of a story. After the feature is implemented, write the Vitest tests from the story's acceptance criteria, then report which criteria are covered. Use when a developer says the implementation is finished, or asks to "write the tests" or "add Vitest tests".
---

# Write tests from story

The team implements a story first and writes Vitest tests at the end. Use this skill once the implementation is finished.

## Steps

1. Read the story file and the feature README. List every acceptance criterion (AC).
2. Read the implementation (`git diff` against the base branch) and the handover list of edge cases from the implementer.
3. Write a test plan before any code: one row per AC with the test file, the test names, and what each test proves. Add rows for important edge cases and error paths you found in the code.
4. Write the Vitest tests:
   - The **AC is the source of truth**, not the code. A test must check what the story says should happen, not just what the code currently does.
   - Test behavior through the public interface (a component's rendered output and user events, a function's inputs and outputs). Do not test private details.
   - Use the repo's existing test setup, helpers and naming. Put test files next to the code or where the repo already puts them.
   - Mock only outside systems (network, Prismic client, time). Never mock the unit under test.
   - No snapshot-only tests. No tests that always pass.
   - Name each test so it names the AC, for example `AC-2: shows an error when payment fails`.
5. Run the tests: `pnpm vitest run`. Fix test mistakes.
6. **If a test fails because the code is wrong, do not change the code to hide it and do not weaken the test.** Report it to the developer as a suspected bug: which AC, what was expected, what happened. Fix the code only after the developer agrees.
7. If an AC cannot be checked with Vitest (for example a full user flow or accessibility), say so and mark it for Playwright or Deque axe.
8. Finish with the AC coverage table (AC, test file and name, result) and hand over to the `definition-of-done` skill.

## Rules

- Do not change production code in this phase, except to fix a bug the developer approved.
- Never delete, skip or loosen a test to get a green result.
- Do not invent requirements. If the story is unclear about expected behavior, ask.
- Keep the report short and plain.

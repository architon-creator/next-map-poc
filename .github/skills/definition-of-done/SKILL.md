---
name: definition-of-done
description: Run the project's own quality gates (Lefthook, Biome, TypeScript, Vitest, Playwright, Deque axe, Sonar MCP) and report which acceptance criteria are covered. Use before saying a task is done, before opening a pull request, or when asked to "check" or "verify" the work.
---

# Definition of done

Run the repo's existing tools. Do not add new linters, formatters or test runners. Run this skill after Phase B (the Vitest tests exist), not before.

## Steps

1. Run these, in this order. Use the scripts in `package.json`; the commands below are the usual ones.

   ```bash
   pnpm biome check .
   pnpm typecheck
   pnpm vitest run
   pnpm playwright test
   pnpm lefthook run pre-commit
   ```

2. **Accessibility (Deque axe).** For every page or component the change touches, there must be an axe check inside a Playwright test (for example with `@axe-core/playwright`). If one is missing, add it. Pages built from Prismic slices must be checked with realistic slice combinations, because editors can reorder slices.
3. **Sonar.** Use the Sonar MCP server to check the changed files. Fix the findings. Never suppress them.
4. **Coverage of acceptance criteria.** Build a table: one row per AC from the story, the test file and test name that covers it, and pass or fail. An AC with no test is a failure.
5. If a check fails, fix the cause and run it again. If you cannot fix it, say exactly which check fails, the error, and what you tried.

## Report format

```
Story: <feature>/<story id>
Checks: biome ✔ | typecheck ✔ | vitest ✔ | playwright ✔ | axe ✔ | lefthook ✔ | sonar ✔
AC coverage:
  AC-1  <test file> › <test name>  ✔
  AC-2  ...
Not done / open: <list, or "none">
```

## Rules

- Never skip, delete or loosen a test or rule to get a green result.
- Never use `--no-verify`.
- Snyk and the full SonarQube gate run in CI. Do not claim they passed unless you actually ran them.

# Copilot instructions

These rules apply to every Copilot chat, agent session and code review in this repository. They are written for the Next.js monorepo team (18 developers, one-month sprints). Script names in the "Definition of done" table must match the real `package.json` of the repo this file lives in. Update that table first when you copy this file to a new repo. In `next-map-poc` only `pnpm check` (type check, through Turborepo), `pnpm test` (Vitest) and `pnpm build` exist today. There is no Biome, Playwright or Lefthook here.

## 1. How we work

- Work is planned in one-month sprints. The BA team grooms requirements and hands over **user stories as Markdown files** with requirements and acceptance criteria (AC).
- Stories live in `docs/features/<feature>/stories/`. One feature can have several stories. The feature overview is `docs/features/<feature>/README.md`.
- **Always start from the story.** Before writing code, read:
  1. the feature `README.md`,
  2. every earlier story of the same feature (see `depends-on` in the story front matter),
  3. the story you are asked to build.
- If there is no story file for the task, ask for one. For a very small fix (typo, dependency bump) you may continue without it.
- **Two phases per story.** Phase A: implement the story **without writing Vitest tests**. Phase B: when the implementation is finished, write the Vitest tests with the `test-writer` agent (skill `write-tests-from-story`). The pull request is opened only after Phase B.
- Build only what the acceptance criteria ask for. Do not add extra features. List anything extra as a suggestion in the pull request.
- If the story is unclear or conflicts with a shared decision in the feature README, **stop and ask**. Do not guess. After it is resolved, update the README.
- Reuse what earlier stories already built. Do not redefine shared models, components, types or Prismic content models.

Skills that implement this flow: `story-to-plan`, `implement-from-story`, `write-tests-from-story`, `definition-of-done`, `pr-writer`, `prismic-labels`. Agents: `planner`, `implementer`, `test-writer`, `reviewer` (see `.github/agents/`).

## 2. Definition of done

A task is **not done** until every check below passes locally, or you have clearly reported which one fails and why. Run the repo's own scripts. Do not add another linter, formatter or test runner.

| Check                       | Tool                  | Command (confirm against package.json)                                 |
| --------------------------- | --------------------- | ---------------------------------------------------------------------- |
| Git hooks                   | Lefthook              | `pnpm lefthook run pre-commit`                                         |
| Lint and format             | Biome                 | `pnpm biome check .`                                                   |
| Type check                  | TypeScript            | `pnpm typecheck`                                                       |
| Unit and component tests    | Vitest                | `pnpm vitest run`                                                      |
| End-to-end tests            | Playwright            | `pnpm playwright test`                                                 |
| Accessibility               | Deque axe             | axe checks inside the Playwright tests (see `definition-of-done`)      |
| Security and code quality   | Snyk, SonarQube       | mostly in CI. Use the Sonar MCP server for a pre-PR check              |

Rules for checks:

- Never bypass hooks (`--no-verify`) and never disable a rule, test or check to make it pass. Fix the cause.
- Vitest tests are written **after** the implementation (Phase B), not during it. Every acceptance criterion still needs at least one test (Vitest or Playwright) before the pull request is opened. A story without tests is not done.
- Tests must be written from the **acceptance criteria**, not only from reading the code. See `write-tests-from-story`.
- Every UI change needs an axe accessibility check on the affected page or component.
- Do not add or change dependencies without saying so in the pull request. Snyk will scan them.

## 3. Hard rules

- Never commit secrets, tokens or `.env` files. Never print secrets in output.
- Do not force-push, rewrite shared history, or merge your own pull request.
- Do not change CI workflows, hooks, lint config or release config unless the story asks for it.
- Do not edit generated files by hand (see Prismic section). Change the source and regenerate.
- Keep changes small and focused. Touch only the packages the story needs. In a monorepo, state which packages you changed.

## 4. Prismic and labels

Our flow is different from a normal Prismic setup. **Labels are written in `en.json`. Custom types are generated from it and pushed to Prismic.** Do not design custom types by hand.

How it works (same flow as the `next-cms` repo):

1. Page labels live in `apps/<app>/messages/en.json`. Each top-level key is a page (namespace), for example `HomePage`. It becomes one Prismic custom type (`HomePage` -> `home_page`). Values must be plain strings. Keep placeholders such as `{year}` exactly as they are.
2. Generate the custom types from `en.json`:
   `pnpm --filter cms run prismic-model-generate` (add `--source=<app>` when the repo has more than one app).
   This writes `packages/cms/customtypes/<model_id>/index.json`. **Never hand-edit these files.** To change a custom type, change `en.json` and run the generator again.
3. The shared parent type (for example `ibe`) is rebuilt from all apps at once. Always regenerate it with the script. Never edit it by hand, or links from other apps are lost.
4. Push the generated custom types to Prismic with the team's agreed push command (the root `pnpm prismic` script wraps the Prismic CLI). Copilot must **ask a human before pushing**, because it changes a shared Prismic repository.
5. Seed the English documents: `pnpm --filter cms run prismic-seed-content`. A human publishes them in Prismic.
6. Translations (ja, th, ko, zh-tw, zh-cn) are added with `migrate-locale-labels.ts`. Always run it as a dry run first. Use `--write` only after a human approves. A human publishes the Migration Release in Prismic.
7. Regenerate TypeScript types with `pnpm types`. Never hand-edit `prismicio-types.d.ts`.
8. Moving content between environments (dev, sit, uat, prod) is done only with the `packages/prismic-migration` toolkit, one adjacent hop at a time, with `--dry-run` first. Do not run it unless the task asks for it.

Prismic MCP server:

- Reading is fine: list types, get types, search documents.
- `create_document`, `update_document`, `replace_document`, `create_release` and `publish_release` change the **live** Prismic repository. Ask a human first. Prefer `update_document` over `replace_document`, because replace overwrites everything.
- A change to a content model or slice is a breaking change for editors. Say so in the pull request, and name what editors must update.

When a story needs new or changed labels, the story file has a "Labels" section. List the keys you add to `en.json` there and in the pull request.

## 5. Other tools

- **Figma MCP:** use it to read the design for a story. Reuse existing components and design tokens. Do not invent new colors, spacing or fonts.
- **Sonar MCP:** before opening a pull request, check the changed files for issues and fix them. Do not suppress findings.
- **GitHub CLI (`gh`):** fine for branches, pull requests and reading CI status. Never merge, never force-push, never delete branches you did not create.
- **AWS CLI:** read-only only (describe, list, get, logs). Never run create, update, delete or deploy commands. Deployments go through CI/CD. Never print credentials.
- **Graphify:** use its code graph (`graphify-out/GRAPH_REPORT.md` or `graphify query`) to see what calls what before changing shared code. The graph is built locally by each developer and is git-ignored. Setup: `docs/ai/optional-tools.md`.
- **Caveman:** it is opt-in only (`.caveman.json` sets the default mode to manual). Do not use it for specs, plans, reviews or pull request text. Those must be written in clear full sentences. Setup: `docs/ai/optional-tools.md`.

## 6. Communication

- Write plans, review comments and pull request descriptions in clear, complete sentences. Another developer or a BA must be able to read them without context.
- When you are not sure, say what you do not know and ask one specific question.
- When you finish, report: what changed, which acceptance criteria are covered and by which tests, which checks you ran and their result, and anything left open.

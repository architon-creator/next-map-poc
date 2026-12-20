# Brief for the platform team: custom Copilot agent and skills

## Purpose

Give the 18-person Next.js monorepo team one shared, reviewable AI workflow in VS Code Copilot agent mode. The workflow starts from BA user stories (Markdown) and ends with a pull request that proves each acceptance criterion with a test.

This repo (`next-map-poc`) holds a **working draft** of everything below. Use it as the starting point. Do not start from zero.

## Who owns what

| Owner                        | Owns                                                                                                                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Platform team                | The shared agents and skills, how they are distributed, versioned and tested. The generic process (plan, build, verify, review).   |
| Project team (tech leads)    | `.github/copilot-instructions.md` for the repo: tools, script names, Prismic flow, repo rules. Feature READMEs and story status.   |
| BA team                      | User stories and feature READMEs, using the templates in `docs/templates/`.                                                         |

## What to build or adopt

Prefer to **adopt an existing open skill pack for the generic process** (for example Addy Osmani's `agent-skills`) and build only the project-specific layer. Do not run two full-process packs at once (for example Superpowers and Osmani's pack). They give conflicting process rules.

### Skills (draft in `.github/skills/`)

| Skill                  | Job                                                                                                  | Done when                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `story-to-plan`        | Read feature README, earlier stories and the story. List unclear points. Produce plan and test table. | Always asks before guessing. One test row per AC. No code written.                         |
| `implement-from-story` | Build inside the AC, reusing earlier work, without Vitest tests (Phase A). Update the feature README. | No out-of-scope code. No redefined shared models. README updated. Hands over to tests.     |
| `write-tests-from-story` | Phase B: write Vitest tests from the acceptance criteria after the feature is implemented.          | One or more tests per AC. No tests that only repeat the code. Bugs reported, not hidden.   |
| `prismic-labels`       | Team Prismic flow: edit `en.json`, generate custom types, regenerate types, human-gated push/migrate. | Never hand-edits generated files. Never writes to Prismic without human approval.          |
| `definition-of-done`   | Run Biome, typecheck, Vitest, Playwright, axe, Lefthook, Sonar MCP. Report AC coverage.               | Honest report. Never skips or loosens a check.                                             |
| `pr-writer`            | Fill the PR template with the story link, AC table, checks and Prismic notes.                         | Table is complete. No claim of a check that did not run.                                   |

### Custom agents (draft in `.github/agents/`)

- `planner`: plan only, no edits.
- `implementer`: builds after an approved plan, without Vitest tests (Phase A).
- `test-writer`: writes the Vitest tests at the end of the feature (Phase B).
- `reviewer`: read-only review against the story and the quality gates. **Please restrict its tools** in the `tools` frontmatter so it cannot edit files.

## Requirements

1. **Distribution.** Developers must get the agents and skills from the repo (or one shared package), never by copying files by hand. Pin a version. Updates must not change behavior in the middle of a sprint.
2. **Ownership and review.** Every change to shared agents, skills and instructions goes through a pull request with a named owner (see `.github/CODEOWNERS`).
3. **Tests for the skills.** Keep a small set of golden stories (a story, its feature README, and the expected plan and test table). Run them whenever a skill changes. Record the result.
4. **No duplicate tooling.** Skills call the repo's existing tools: Lefthook, Biome, Vitest, Playwright, Deque axe, Snyk, SonarQube, plus the Prismic, Sonar and Figma MCP servers. They must not add linters, formatters or test runners.
5. **Safety.**
   - No secrets in the repo. MCP credentials come from VS Code input prompts or environment variables.
   - AWS CLI is read-only for agents. Deployments only through CI/CD.
   - GitHub CLI: no merge, no force-push.
   - Prismic MCP and CLI writes (`create_document`, `update_document`, `replace_document`, `publish_release`, custom type push, locale migration with `--write`) need a human approval every time.
6. **Skill loading.** Skill descriptions decide when Copilot loads a skill. Test with real tickets that the right skill is chosen, and tune the descriptions.
7. **Telemetry (optional).** If possible, record which skills are used and how often checks fail, so the process can be improved.

## Prismic flow the skills must respect

This team does **not** design Prismic custom types by hand. Labels are written in `apps/<app>/messages/en.json`. Custom types are generated from it (`prismic-model-generate`), types are regenerated (`pnpm types`), custom types are pushed to Prismic, English documents are seeded, and translations are migrated with a dry run first. The `next-cms` repository (`packages/cms` and `packages/prismic-migration`) is the reference implementation. See `.github/skills/prismic-labels/SKILL.md`.

## Open decisions for the platform team

1. Exact command and approval step for pushing generated custom types to Prismic.
2. How shared skills are distributed (repo folder, shared package, or a plugin) and how versions are pinned.
3. Whether the Sonar MCP server runs locally in Docker (as in `.vscode/mcp.json`) or is hosted.
4. Which VS Code Copilot versions the team must use, so that skills and custom agents load the same way for everyone.
5. Which tools the read-only `reviewer` agent is allowed to use.

## Pilot and rollout

1. Pilot with 3 or 4 developers for two weeks on real stories.
2. Collect what the agent got wrong. Fix the instructions and skills.
3. Pin the version, then roll out to all 18 developers.
4. Review the instructions and skills at the start of every sprint.

# AI-assisted development setup (GitHub Copilot in VS Code)

This folder and the files below describe how the team uses Copilot agent mode.

| File or folder                                | Purpose                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------ |
| `.github/copilot-instructions.md`             | Repo-wide rules: workflow, definition of done, hard rules, Prismic flow, tools.       |
| `.github/skills/`                             | Skills: `story-to-plan`, `implement-from-story`, `write-tests-from-story`, `prismic-labels`, `definition-of-done`, `pr-writer`. |
| `.github/agents/`                             | Custom agents: `planner`, `implementer`, `test-writer`, `reviewer`.                   |
| `.github/PULL_REQUEST_TEMPLATE.md`            | Pull request template with the acceptance criteria table.                             |
| `.github/CODEOWNERS`                          | Review owners for the AI files.                                                       |
| `.vscode/mcp.json`                            | Shared MCP servers: Prismic, Figma, SonarQube. No secrets.                            |
| `docs/templates/`                             | Story template and feature README template for the BA team.                           |
| `docs/features/`                              | One folder per feature, with its README and stories.                                  |
| `docs/ai/optional-tools.md`                   | Setup for Graphify (code graph) and Caveman (short replies). Per developer.           |
| `.caveman.json`                               | Keeps Caveman off until a developer types `/caveman`.                                  |
| `docs/ai/platform-team-brief.md`              | What the platform team should build or adopt, and the open decisions.                 |

## Daily flow for a developer

1. Open the story in `docs/features/<feature>/stories/`.
2. In Copilot chat, choose the `planner` agent and ask it to plan the story. Answer its questions. Approve the plan.
3. Phase A: switch to the `implementer` agent and ask it to build the plan. No Vitest tests yet.
4. Phase B: when the feature is implemented, switch to the `test-writer` agent and ask it to write the Vitest tests from the story's acceptance criteria.
5. Check the `definition-of-done` report. Fix anything it lists.
6. Ask the `reviewer` agent for a review, then open the pull request (the `pr-writer` skill fills the template).

## First-time setup

1. Install and sign in to GitHub Copilot in VS Code. Use a version that supports Agent Skills and custom agents.
2. Open the repo. Open Chat, then run `/skills` to check that the six skills are listed.
3. Start the MCP servers from `.vscode/mcp.json` (VS Code asks for the SonarQube URL and token; they are not stored in the repo).
4. Install Docker if you want the SonarQube MCP server.

## Things to confirm after copying this to the real monorepo

- Script names in the "Definition of done" table of `copilot-instructions.md`.
- The Prismic push command in the `prismic-labels` skill.
- The `apps/<app>/messages/en.json` paths and the `--source` values.
- CODEOWNERS handles.
- That Graphify's generated output is git-ignored and in the Biome, Sonar and Lefthook ignore lists.

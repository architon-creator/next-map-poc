# Optional tools: Graphify and Caveman

Both tools work with GitHub Copilot in VS Code. Each developer installs them on their own machine. Nothing from them is committed to this repo, except the settings files listed below. This keeps behavior the same for everyone and avoids third-party files changing under the team during a sprint.

| File in this repo | What it does                                                                      |
| ----------------- | --------------------------------------------------------------------------------- |
| `.gitignore`      | Ignores `graphify-out/` and `.graphify_python` (the graph is built locally).      |
| `.caveman.json`   | Sets Caveman's default mode to `manual`, so it stays off until you type `/caveman`. |

## Graphify (code knowledge graph)

Graphify turns the repo into a graph, so Copilot can look up what calls what instead of searching files one by one. It helps most before changing shared code in a monorepo.

Needs Python 3.11 or newer (3.14 is the newest it supports) and `uv` or `pipx`.

1. Install the tool:

   ```bash
   uv tool install graphifyy
   ```

   The PyPI package name has two y's (`graphifyy`). The command is `graphify`. With pipx: `pipx install graphifyy`.

2. Register the skill with VS Code Copilot Chat:

   ```bash
   graphify vscode install
   ```

3. Build the graph from the repo root. In Copilot chat, type:

   ```
   /graphify .
   ```

   This writes `graphify-out/` with `GRAPH_REPORT.md` (summary), `graph.json` and `graph.html`.

4. After `git pull` or a branch switch, refresh it: `graphify update .`

Team rules:

- Do not commit `graphify-out/`. It is already git-ignored.
- Add `graphify-out/` to the ignore lists of Biome, SonarQube and Lefthook in the real monorepo, so the generated files are never linted or scanned.
- Do **not** run `graphify hook install` on a repo that uses Lefthook until the platform team has checked how the two hooks work together. Use `graphify update .` by hand instead.
- Graphify reads your code to build the graph. Check with your security contact before using it on repos with restricted code.

## Caveman (short replies)

Caveman makes Copilot answer in very short sentences. Treat it as a personal choice, not a team rule. It saves little in total, because it only shortens the text of replies, not code or tool output.

Install **skills only** from VS Code (opt-in):

1. Turn on the `chat.plugins.enabled` setting.
2. Open the Command Palette and run **Chat: Install Plugin From Source**.
3. Paste `https://github.com/JuliusBrussee/caveman`.
4. In Copilot chat, pick `caveman` from the `/` menu, or say "caveman mode", when you want it.

Rules:

- **Do not run the repo-wide installer** (`npx -y github:JuliusBrussee/caveman -- --only copilot --with-init`) in this repo. It writes `.github/copilot-instructions.md`, `AGENTS.md` and rule files for other editors, and would overwrite the team's instructions.
- Keep it off for specs, plans, reviews, pull request text and anything another person must read. These need clear full sentences.
- `.caveman.json` keeps the default mode at `manual`. Do not change it to an always-on mode in the shared repo.
- To remove it: `npx -y github:JuliusBrussee/caveman -- --uninstall`

## Check after installing

1. In Copilot chat, type `/skills`. Graphify (and Caveman, if you installed it) should be listed next to the team's skills.
2. Ask the `planner` agent a question about shared code. If Graphify is working, it should use the graph.

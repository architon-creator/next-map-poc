---
name: prismic-labels
description: Add or change page labels and Prismic custom types using the team flow, where custom types are generated from en.json and pushed to Prismic. Use whenever a story adds, renames or removes labels, pages or Prismic fields, or when someone asks about custom types, slices, seeding or locale migration.
---

# Prismic labels flow

First check that the repo has `apps/<app>/messages/en.json` and the `cms` package. If it does not (for example a proof-of-concept repo), do not create them. Keep labels as plain strings next to the code, tell the developer, and note in the pull request that the labels must go through this flow when the page moves to the real project. Then stop using this skill.

Labels are the source of truth in `apps/<app>/messages/en.json`. Prismic custom types are **generated** from that file. Do not write custom type JSON by hand.

## Add or change labels

1. Edit `apps/<app>/messages/en.json`.
   - Top-level key = page (namespace), for example `HomePage`. It maps to the custom type `home_page`.
   - Values must be strings. Nested objects or numbers are not allowed.
   - Keep placeholders like `{year}` exactly as they are, in every language.
2. List the keys you added, renamed or removed in the story's "Labels" section and in the pull request.
3. Generate custom types:

   ```bash
   pnpm --filter cms run prismic-model-generate
   ```

   Add `--source=<app>` when more than one app has labels. This rewrites `packages/cms/customtypes/<model_id>/index.json` and the shared parent type (for example `ibe`).

4. Check the diff of the generated files. It must only contain changes that follow from your `en.json` edit. If other apps' fields disappeared from the parent type, stop: something went wrong.
5. Regenerate TypeScript types:

   ```bash
   pnpm types
   ```

6. **Ask a human** before pushing the custom types to Prismic. Pushing changes a shared repository. Use the team's push command (the root `pnpm prismic` script wraps the Prismic CLI).
7. English documents are seeded with `pnpm --filter cms run prismic-seed-content`. A human publishes them in Prismic.

## Translations

Translations (ja, th, ko, zh-tw, zh-cn) use `migrate-locale-labels.ts` in `packages/cms`.

- Always dry-run first: `npx tsx scripts/migrate-locale-labels.ts --locale ja --file <path-to-ja.json>`
- Read the dry-run output. Look at `missing in file`, `not in Prismic model` and `skipped` lines.
- Use `--write` only after a human approves. Use `--strict` when the file must be complete.
- A human publishes the Migration Release in Prismic before the script is run again for the same language.

## Safety

- Prismic MCP writes (`create_document`, `update_document`, `replace_document`, `create_release`, `publish_release`) change the live repository. Ask first. Prefer `update_document` over `replace_document`.
- Moving content between environments (dev, sit, uat, prod) uses `packages/prismic-migration` only, one hop at a time, with `--dry-run` first. Never run it unless the task asks.
- Never print or store Prismic tokens (`PRISMIC_ACCESS_TOKEN`, `PRISMIC_WRITE_TOKEN`, migration tokens).
- A change to a content model or slice is breaking for editors. Say so in the pull request and name what editors must update.

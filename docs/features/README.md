# Features and user stories

The BA team grooms requirements and hands over user stories as Markdown files. One feature can have several stories.

```
docs/features/<feature>/
  README.md             feature overview (goal, shared decisions, story list and status)
  stories/
    CHK-001-cart.md
    CHK-002-payment.md
```

- Start from `docs/templates/feature-README.template.md` and `docs/templates/story.template.md`.
- Every story has front matter with `feature`, `depends-on` and `status`.
- Developers and Copilot read the feature README and earlier stories before building a story.
- When a story is finished, update its status and add any new shared decision to the feature README.

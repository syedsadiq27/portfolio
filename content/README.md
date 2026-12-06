# Content Knowledge Base

All site content lives as Markdown under `content/` — adding or editing content never requires changing application code.

## Directory Structure

```
content/
├── blogs/<topic>/<slug>.md          → /blogs & /blogs/<slug>
├── projects/<slug>.md               → /projects
├── experiments/<slug>.md            → /experiments & /experiments/<slug>
├── books/<slug>.md                  → /books & /books/<slug>
├── idea-graveyard/<slug>.md         → /idea-graveyard & /idea-graveyard/<slug>
├── beyond-tech/
│   ├── photography/<slug>.md        → /beyond-tech/photography
│   ├── travel/<slug>.md             → /beyond-tech/travel
│   └── poetry/<slug>.md             → /beyond-tech/poetry
└── bucket-list.md                   → /bucket-list (- [x] / - [ ] checklist)
```

## Create New Content (CLI)

```bash
npm run new blog "Post Title" -- --topic ai
npm run new experiment "Experiment Title"
npm run new project "Project Title"
npm run new book "Book Title"
npm run new idea "Idea Title"
npm run new travel "Trip Title"
npm run new photography "Photo Essay"
npm run new poetry "Poem Title"
```

You can also omit the title to answer interactively (`npm run new experiment`).

## Common Frontmatter Schema

```yaml
---
title: "Reflex-Based Intelligence"
summary: "Can AI reuse previous reasoning?"
created: "2026-12-03"
updated: "2026-12-06"
published: null
status: "Proposed"
draft: true
tags:
  - AI
  - Agents
related:
  projects:
    - reflexcore
  blogs:
    - when-should-an-ai-agent-not-use-an-llm
---
```

- Publication visibility (`draft: true | false`) is independent of lifecycle `status`.
- `related` slugs are resolved automatically across `blogs`, `projects`, `experiments`, `books`, and `ideas`.

## Lifecycle Statuses

| Collection | Statuses |
|---|---|
| Projects | `Concept`, `Development`, `Live`, `Archived` |
| Experiments | `Proposed`, `Running`, `Concluded` |
| Books | `Wishlist`, `Reading`, `Completed` |
| Idea Graveyard | `Explored`, `Paused`, `Abandoned`, `Revived` |
| Blogs | `Draft`, `Published` |
| Bucket List | `Pending` (`[ ]`), `Completed` (`[x]`) |

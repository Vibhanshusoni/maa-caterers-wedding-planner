---
name: Google Business Profile snapshots
description: How this project handles authorized Google listing photos, ratings, and review excerpts.
---

Use an authorized Google Business Profile or Maps URL as the source of truth for public ratings, review excerpts, and listing photos. Shared links may redirect to a Google search or Maps page; the public listing data can still expose the current rating, review count, photo URLs, and review excerpts.

**Why:** Public web image search is not a reliable or permission-safe source for business assets, and review text must not be invented or presented as customer feedback without a source.

**How to apply:** Store imported media locally with visible source attribution and link back to the official listing. Treat the import as a snapshot and plan an admin-reviewed refresh flow if the business wants current content.
---
name: Restart after pnpm layout changes
description: Recovery note for stale managed Vite workflows after workspace dependency installation.
---

When a pnpm install changes peer-dependency suffixes, an already-running Vite workflow can keep importing from the old `.pnpm` directory even though the new dependency tree is valid. A fresh dev server process resolves the new path.

**Why:** In this workspace, the Vite install suffix changed when the resolved `yaml` dependency changed, leaving the prior workflow process referencing a package directory removed during installation.

**How to apply:** If a Vite error reports a missing file under an old `.pnpm/<package>@...` path after an install, verify the package's current symlink and target, then restart the managed artifact workflow before editing application code.

---
name: Transitive security overrides
description: How to select workspace-wide overrides for vulnerable transitive packages.
---

Choose override versions from the current advisory's patched range, not by assuming any version newer than the originally reported one is safe. Prefer a patched release within the dependency's existing major version when one is available, to reduce compatibility risk.

**Why:** A prior `fast-uri` override at 3.1.6 was above the originally reported 3.1.2 but still fell within newer vulnerable ranges; registry audit showed 3.1.9 was the newest safe 3.x release.

**How to apply:** Check the live advisory and available package versions, update both the workspace override and lockfile, synchronize with a frozen install, then verify the resolved tree and audit output for the affected package.

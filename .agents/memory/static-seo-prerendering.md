---
name: Static SEO prerendering
description: SEO constraints and build approach for the Maa Caterers static Vite artifact.
---

The site is deployed as a static Vite artifact, so SEO pages need build-time prerendered HTML rather than relying only on client-side metadata updates. Canonical, sitemap and Open Graph URLs must use the verified published URL; never substitute a development domain or guessed deployment hostname.

**Why:** Static hosting does not provide server-side rendering, and crawlers that do not execute JavaScript otherwise receive an empty root shell. The published URL is the only stable origin for canonical and sitemap links.

**How to apply:** Keep public route data centralized, generate the sitemap during the build, and prerender each public route after the production bundle is built. Recheck route HTML, canonical tags, JSON-LD, and the published URL whenever routes or deployment settings change.
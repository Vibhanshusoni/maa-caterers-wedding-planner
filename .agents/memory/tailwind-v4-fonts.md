---
name: Tailwind v4 Google Fonts CSS import
description: Tailwind v4's PostCSS pipeline throws an error when @import url() appears inside a CSS file processed by the tailwindcss plugin.
---

## Rule
Do NOT use `@import url('https://fonts.googleapis.com/...')` inside CSS files when using Tailwind v4 with the `@tailwindcss/vite` plugin. Move the font import to the HTML file instead.

**Why:** PostCSS processes `@import "tailwindcss"` first, inlining ~4000+ lines of generated CSS. Any `@import url(...)` that follows (even if placed first in the source file) ends up at line 4777+ of the compiled output, causing a PostCSS error: "@import must precede all other statements".

**How to apply:** In `index.html`, use:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=..." rel="stylesheet">
```

Remove any `@import url(...)` from `index.css` entirely.

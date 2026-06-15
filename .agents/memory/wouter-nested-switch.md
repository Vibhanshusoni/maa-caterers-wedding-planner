---
name: Wouter nested Switch blank page
description: Wouter v3 nested Switch inside a catch-all Route causes a silent blank-page render failure with no console errors.
---

## Rule
Never nest a `<Switch>` inside a `<Route path="/:rest*">` catch-all in Wouter v3. Use a flat list of explicit routes in the top-level Switch instead.

**Why:** When Wouter v3 matches `/:rest*` and then tries to match inner routes against the remaining (empty) path, the inner Switch finds no match and renders nothing — no error thrown, just a blank page.

**How to apply:** Every time you write routing for a Wouter app, put ALL routes (public and admin) as siblings in a single flat Switch. Wrap individual routes with layout components inline:

```tsx
// GOOD — flat routes
<Switch>
  <Route path="/admin" component={AdminLogin} />
  <Route path="/">
    <Layout><Home /></Layout>
  </Route>
</Switch>

// BAD — nested Switch inside catch-all
<Switch>
  <Route path="/:rest*">
    <Layout>
      <Switch>
        <Route path="/" component={Home} />  {/* silently never renders */}
      </Switch>
    </Layout>
  </Route>
</Switch>
```

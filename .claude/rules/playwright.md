---
paths:
  - 'tests/**/*.spec.ts'
---

# Playwright conventions

Use the following locator order, selecting the first suitable locator:

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()`
5. `getByTestId()`
6. `locator()` only when the UI has no reliable semantic locator

- Scope and chain locators when a page contains repeated names. Use exact matching when a short name is also part of a longer accessible name.
- Prefer user journeys and accessible, user-facing assertions over implementation details.
- Use Playwright's auto-waiting and web-first assertions. Never add arbitrary `waitForTimeout()` calls.
- Keep tests isolated and avoid depending on execution order or shared mutable browser state.
- Inspect the failing trace and page snapshot before changing a locator or assertion. Fix the cause; do not add retries to mask flaky behavior.
- Keep failure traces and screenshots enabled through the Playwright configuration.

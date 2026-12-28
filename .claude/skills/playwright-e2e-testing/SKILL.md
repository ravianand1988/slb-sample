---
name: playwright-e2e-testing
description: Use when adding browser-level user journeys, changing Playwright tests, or diagnosing flaky or failing E2E behavior.
---

# Playwright E2E testing

## Purpose

Verify important user journeys against the running Angular application with Playwright.

## When to activate

- A user-facing flow crosses multiple components or routes.
- An existing Playwright test fails, flakes, or needs a locator update.

## Required context

- Inspect `playwright.config.ts`, the target spec, and the relevant UI/template.
- Read `AGENTS.md` and `.claude/rules/playwright.md`.
- Check the browser project, base URL, web-server startup, retries, and artifact paths before changing test setup.

## Execution workflow

1. Pick a representative user journey with an observable outcome; avoid duplicating unit-test detail.
2. Use accessible locators in this order: role, label, placeholder, text, test id, then a necessary CSS locator. Scope repeated names to a region or dialog.
3. Use actions and web-first assertions; rely on Playwright auto-waiting and never add arbitrary sleeps.
4. Keep each test isolated and use the configured local server. Avoid dependence on test order.
5. Run the target file with `npm run test:e2e -- tests/file.spec.ts`.
6. If it fails, inspect the error context and trace with `npx playwright show-trace test-results/<test>/trace.zip`. Compare the locator to the accessible tree and fix the root cause.
7. Run the full suite with `npm run test:e2e` when the flow is stable. Use `npm run test:e2e:watch` for interactive iteration and `npm run test:e2e:html` for a standalone HTML report.

## Relevant commands

```bash
npm run test:e2e -- tests/dashboard.spec.ts
npm run test:e2e
npm run test:e2e:watch
npm run test:e2e:html
npx playwright show-trace test-results/<test>/trace.zip
```

## Expected output

An isolated, user-facing journey with resilient accessible locators and a report of the executed test command.

## Completion criteria

- The expected UI outcome is asserted, not merely that an action was attempted.
- The targeted test passes and the relevant suite passes, or known failures are named.
- No arbitrary waits or retries have been added to mask timing defects.

## Common mistakes to avoid

- Using ambiguous substring text locators without scoping or exact matching.
- Reaching for CSS selectors when a role or label is available.
- Asserting implementation-only class names when accessible UI state can be checked.
- Updating a locator based only on guesswork instead of the error context or trace.
- Treating a test retry as a fix for nondeterministic behavior.

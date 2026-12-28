---
paths:
  - 'src/**/*.spec.ts'
  - 'tests/**/*.spec.ts'
---

# Testing conventions

- Test observable behavior and user outcomes rather than private implementation details.
- Cover meaningful success, rejection/error, and boundary cases without duplicating equivalent assertions.
- Prefer clear arrange/act/assert sections and assertions that prove the intended result.
- Preserve existing tests and their intent. Never delete or weaken an assertion to make a run green.
- For Angular unit tests, use the existing Angular TestBed and Vitest setup. For browser journeys, use Playwright's web-first assertions.
- Run the targeted test first, then the broader relevant test command. Investigate failures at their source instead of adding arbitrary waits or retries.
- Report only commands that were actually run and their real outcomes.

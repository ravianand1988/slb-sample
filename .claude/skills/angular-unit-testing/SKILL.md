---
name: angular-unit-testing
description: Use when adding or changing Angular unit tests in this repository, or when investigating a Vitest failure.
---

# Angular unit testing

## Purpose

Create behavior-focused unit tests for this Angular 22 application using Vitest through Angular's unit-test builder.

## When to activate

- An Angular component, service, pipe, directive, or model behavior changes.
- A Vitest unit test fails or needs additional edge-case coverage.

## Required context

- Read the production file, its template, relevant model types, and neighboring specs.
- Read `AGENTS.md` and `.claude/rules/testing.md` plus `.claude/rules/angular.md` for Angular code.
- Confirm whether the target is standalone and which providers, child components, or Material modules its template needs.

## Execution workflow

1. List observable behaviors and identify success, rejection, boundary, and error cases relevant to the change.
2. Reuse the local TestBed/Vitest setup and fixture data. Keep the fixture representative and typed.
3. Assert rendered output, input effects, emitted outputs, service state, or documented return values. Avoid asserting private members or framework internals.
4. Mock only external boundaries that cannot reasonably be exercised; keep Angular services real when their behavior is the subject of the test.
5. Run the target spec, then `npm run test:unit`. If coverage is part of the task, run `npm run test:coverage` and inspect the report.
6. On failure, read the first meaningful stack trace and inspect the setup, provider graph, and actual rendered state before changing assertions.

## Relevant commands

```bash
npm run test:unit -- --include='src/app/path/to/target.spec.ts'
npm run test:unit
npm run test:coverage
```

## Expected output

Focused specs with behavior-named cases and meaningful assertions, followed by a concise report of the commands actually run and their outcomes.

## Completion criteria

- New behavior and meaningful negative/boundary paths have coverage.
- Existing assertions remain intact and strong.
- Targeted and relevant broader tests pass, or remaining failures are reported accurately.
- No validation result is claimed without command output.

## Common mistakes to avoid

- Testing private implementation details instead of the component/service contract.
- Over-mocking the code under test.
- Adding duplicate tests that prove the same behavior.
- Weakening an assertion or adding a timeout to conceal a real failure.
- Saying coverage is complete without examining uncovered branches and files.

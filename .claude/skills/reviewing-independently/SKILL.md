---
name: reviewing-independently
description: Use when reviewing a proposed or completed code change independently of its implementation author.
---

# Independent code review

## Purpose

Find actionable defects and risks in a change using the requirements and repository evidence, without assuming the implementation is correct.

## When to activate

- A change needs an independent review before merge or release.
- A user asks for a review, audit, or second opinion on implementation quality.

## Required context

- Read the task requirements, relevant source and tests, project rules, and the full diff.
- Identify validation commands and whether they were actually run.
- Review surrounding call sites and data contracts where the changed code is used.

## Execution workflow

1. Establish the intended behavior from the task and existing contracts before evaluating the diff.
2. Review correctness and edge cases, then security, accessibility, performance, resource lifecycle, and maintainability.
3. Check whether tests cover the changed behavior and whether assertions can detect realistic regressions.
4. Trace each suspected issue to a concrete execution path. Ignore style preferences that do not create a meaningful defect.
5. Report findings first, ordered by severity. Include severity, file and line, impact, and a concise fix direction.
6. If no findings are supported by evidence, say no actionable findings were found and note validation gaps separately.

## Relevant commands

Use the checks relevant to the change, such as `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run test:coverage`, `npm run build`, and `npm run test:e2e`.

## Expected output

Findings in a compact list, each with severity and a clickable file/line reference. Separate verified issues from questions or unrun checks.

## Completion criteria

- Findings are reproducible or tied directly to a clear code path.
- The review covers the requirements and meaningful failure cases.
- The review does not give automatic approval because the author says the work is done.
- Missing verification is stated without claiming failure or success.

## Common mistakes to avoid

- Rewriting the implementation instead of reviewing it.
- Reporting speculative concerns as confirmed defects.
- Burying a high-severity issue under style comments.
- Trusting a passing test count without checking what the tests assert.
- Saying “approved” without independently evaluating the diff.

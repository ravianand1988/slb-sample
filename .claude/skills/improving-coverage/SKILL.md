---
name: improving-coverage
description: Use when assessing project-wide Vitest coverage, adding tests to close real gaps, or working toward the configured coverage thresholds.
---

# Project-wide coverage improvement

## Purpose

Improve meaningful coverage across production TypeScript without hiding files, branches, or test failures.

## When to activate

- Coverage thresholds are introduced or changed.
- A coverage report shows missed files, statements, branches, functions, or lines.
- The project-wide coverage target is below its configured thresholds.

## Required context

- Inspect the Angular unit-test builder settings and coverage provider/version.
- Read `AGENTS.md`, `.claude/rules/testing.md`, all relevant source files, and their specs.
- Confirm exactly which production files are included. Specs and generated artifacts are not production source.

## Execution workflow

1. Run `npm run test:coverage` before editing tests and save the complete summary.
2. Inspect the HTML report and JSON summary. Identify uncovered production files and missed statement, branch, function, and line locations.
3. Prioritize untested behavior and meaningful branch outcomes. Read each implementation branch to understand its public contract before writing tests.
4. Add focused tests beside the production file. Preserve existing tests and use real behavior wherever practical.
5. Run the affected spec, then the coverage command again. Compare every metric and inspect remaining gaps rather than relying only on the aggregate percentage.
6. Repeat until each configured project threshold passes. If a target is impractical, report the exact remaining gaps and why; do not lower thresholds or conceal files.

## Relevant commands

```bash
npm run test:coverage
npm run test:unit -- --include='src/app/path/to/target.spec.ts'
```

Open `coverage/index.html` for the source-level report and inspect `coverage/coverage-final.json` when the summary does not identify a gap clearly.

## Expected output

A before/after coverage summary, the meaningful tests added, remaining uncovered behaviors, and commands actually run.

## Completion criteria

- All intended production TypeScript is included; no legitimate file is excluded to improve a percentage.
- Statements, branches, functions, and lines meet configured thresholds, or remaining misses are explicitly documented.
- Tests assert real behavior and preserve existing intent.

## Common mistakes to avoid

- Treating a high aggregate number as proof that every intended file was measured.
- Excluding source files, reducing thresholds, or manipulating coverage reports.
- Adding meaningless tests that execute code without asserting behavior.
- Ignoring branch coverage because statement coverage looks good.
- Reporting 100% without a successful threshold-enforcing command.

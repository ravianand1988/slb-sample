# SLB OneSubsea production-tree dashboard sample

This Angular 22 sample demonstrates a simulated production-tree dashboard and a practical AI-assisted engineering workflow. It is not an official SLB product, has no live field data, and cannot operate equipment.

## Project overview

The app uses standalone Angular components, signals, Angular Material, and typed diagram models. The dashboard composes an SVG schematic and an equipment details panel. `ProductionTreeService` owns selection, viewport, and local demo command state. The equipment and readings in `src/app/features/dashboard/production-tree/data/production-tree.mock.ts` are illustrative only.

Important directories:

```text
src/app/                         Angular app shell, routes, and feature code
src/**/*.spec.ts                Vitest unit specs beside production files
tests/                           Playwright user journeys
.claude/rules/                   Focused persistent conventions
.claude/skills/                  Task-specific engineering workflows
.claude/hooks/                   Fast project hook examples
scripts/                         Bounded developer automation examples
.github/workflows/               Independent validation and Pages release
```

## Install and run

Use Node.js 24 and npm 11, then install dependencies and start the app:

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. The `prepare` script registers Lefthook after installation.

## Context engineering

`AGENTS.md` contains repository-wide architecture, commands, and engineering expectations. `CLAUDE.md` points Claude Code to those instructions. Focused rules live in `.claude/rules/`, and reusable workflows live in `.claude/skills/`.

The files have separate jobs:

- **Rules** apply persistent conventions to matching code, such as Angular and Playwright locator guidance.
- **Skills** activate for a task, such as writing Angular unit tests, improving coverage, or independently reviewing a diff.
- **Hooks** run at a tool lifecycle boundary to check or block an operation.
- **Permissions** tell Claude Code which tool operations are denied for selected paths.
- **Operating-system sandboxing** is enforced by the host environment and limits actual filesystem or process access. Claude Code permission rules are an additional tool-level control, not a substitute for OS isolation.

## Claude Code permissions and hooks

`.claude/settings.json` demonstrates scoped deny rules for environment files, private local directories, generated output, and selected protected configuration. The `PreToolUse` hook reads the requested path and exits with status 2 plus an actionable message for protected project paths. The `PostToolUse` hook runs Prettier's in-process API against only the changed supported file types; it never runs the full test suite after an edit.

The hook configuration follows Claude Code's [hooks reference](https://code.claude.com/docs/en/hooks), and the deny patterns follow [permission rule syntax](https://code.claude.com/docs/en/permissions). These examples are project settings and run as commands under the current user, so review them before enabling hooks in another environment.

Check the installed Claude Code version and configuration with:

```bash
claude --version
claude doctor
```

## Checks

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run test:coverage
npm run build
npm run test:e2e
```

`npm test` remains available as the Angular CLI unit-test alias. Unit tests use Vitest through Angular's unit-test builder; Playwright runs browser journeys against the real Angular dev server.

## Vitest coverage

The coverage command uses the matching `@vitest/coverage-v8` provider. Angular's builder includes all `src/**/*.ts`, excludes unit spec files, and enforces 100% project-wide statements, branches, functions, and lines. The report is written under `coverage/slb-sample/`.

The model declarations and the production-tree barrel are still part of the coverage include. They contain only erased types or re-exports, so they have no executable statements for V8 to count. The app bootstrap is included and tested. Thresholds are enforced by the test command and fail CI when missed.

Useful commands:

```bash
npm run test:unit -- --include=src/app/path/to/target.spec.ts
npm run test:coverage
```

Open `coverage/slb-sample/index.html` for source-level detail. Use the JSON report and source map when the summary does not identify a missed branch clearly. Do not exclude runtime source, lower thresholds, or add tests that execute code without checking behavior just to improve a percentage.

## Playwright E2E

`playwright.config.ts` uses Chromium, starts the Angular dev server if one is not already running, retains traces and screenshots on failure, and writes HTML, JSON, and console reports. The current journeys cover dashboard state, equipment selection, valve commands, zoom, and keyboard interaction.

```bash
npm run test:e2e
npm run test:e2e -- tests/dashboard.spec.ts
npm run test:e2e:watch
npm run test:e2e:html
```

Watch mode opens Playwright UI. The HTML command opens its report after the run. When a test fails, inspect the trace with `npx playwright show-trace <trace.zip>` before changing a locator or assertion. Use accessible roles and labels first, scoped to a region when names repeat. Avoid fixed sleeps and retries that hide nondeterministic behavior.

## Lefthook and Gitleaks

One `lefthook.yml` defines the Git checks. Pre-commit runs ESLint and Prettier only for relevant staged files, plus a staged Gitleaks scan. Pre-push runs unit tests, TypeScript checks, and the production build in parallel. A failed hook stops the corresponding Git operation.

Install Gitleaks separately using the [official installation instructions](https://github.com/gitleaks/gitleaks#installing). The local pre-commit command uses the current `gitleaks git --staged` command. The GitHub workflow also scans with the [Gitleaks Action](https://github.com/gitleaks/gitleaks-action).

Hooks are useful local feedback, but Git hooks can be bypassed. GitHub Actions independently repeats the important checks and must remain the trusted validation layer.

You can exercise configured Lefthook jobs directly:

```bash
npx lefthook run pre-commit --all-files
npx lefthook run pre-push
```

The pre-commit Gitleaks job still scans the Git index, so stage a representative change before verifying that scanner's staged-file behavior.

## Bounded Ralph loop

`scripts/ralph-loop.sh` is a separate demonstration. It reads a persistent task file, starts a fresh `claude -p` process per iteration, independently runs lint, typecheck, coverage, and build, and feeds captured failures into the next iteration. It exits successfully only when those checks pass and exits unsuccessfully at the iteration limit. It does not run during ordinary development.

```bash
bash scripts/ralph-loop.sh path/to/task.md 5
```

This external Bash loop starts a new Claude Code process for each attempt and uses shell-run validation. The official Claude Code Ralph Loop plugin instead uses a Stop hook to continue within a Claude Code session. Both need a bounded iteration count and an independently verifiable completion condition.

## GitHub Actions

`.github/workflows/ci.yml` runs dependency installation, lint, type checking, coverage-enforced unit tests, a production build, Gitleaks, and Playwright with Chromium on pushes, pull requests, and manual dispatch. Playwright reports are uploaded even when E2E tests fail. The existing release workflow remains responsible for GitHub Pages deployment.

## How the feedback loops reinforce one another

| Mechanism  | Responsibility           | Example                                           |
| ---------- | ------------------------ | ------------------------------------------------- |
| Rules      | Persistent conventions   | Angular coding and accessible Playwright locators |
| Skills     | Task-specific workflows  | Angular testing skill                             |
| Hooks      | Lifecycle enforcement    | Protected-path checks and post-edit formatting    |
| Vitest     | Unit validation          | 100% coverage thresholds                          |
| Playwright | Browser validation       | Valve selection and zoom journeys                 |
| Lefthook   | Git lifecycle checks     | Pre-commit and pre-push gates                     |
| CI         | Independent verification | GitHub Actions validation workflow                |

Rules help an agent choose a consistent approach. Skills make repeated work systematic. Hooks give fast local feedback at the point of change. Unit and browser tests verify behavior. Lefthook catches issues before Git operations, while CI independently checks the pushed repository state.

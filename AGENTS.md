# Engineering guidance

## Project shape

- This is an Angular 22 standalone application built with TypeScript 6 and npm.
- `src/app/app.ts` and `app.html` define the workspace shell. `app.routes.ts` lazy-loads the dashboard.
- `src/app/features/dashboard/` composes the dashboard and the production-tree feature.
- Production-tree models and illustrative data live in `production-tree/models/` and `production-tree/data/`.
- `ProductionTreeService` owns selection, viewport, and local demo command state. The diagram and symbol components render state and emit user interactions.
- Unit specs sit beside their production files. Playwright journeys live in `tests/`.

## Commands

- `npm start` starts the Angular development server.
- `npm run build` makes the production build.
- `npm run lint` checks TypeScript and Angular templates.
- `npm run typecheck` checks the application and test TypeScript projects.
- `npm run test:unit` runs Vitest through Angular's unit-test builder.
- `npm run test:coverage` runs unit tests and enforces the configured project coverage thresholds.
- `npm run test:e2e` runs Playwright; `npm run test:e2e:watch` opens Playwright UI mode.
- `npm run test:e2e:html` runs Playwright and opens its HTML report.

## Engineering expectations

- Keep standalone components and the existing feature boundaries. Avoid introducing state-management or architecture layers without a concrete need.
- Use strict TypeScript and Angular signals for synchronous local UI state. Use RxJS for streams and asynchronous composition where it fits.
- Inject dependencies with Angular's `inject()` or constructor injection, and keep component responsibilities focused.
- Prefer semantic HTML, accessible names, keyboard support, and responsive layouts.
- Test user-visible behavior and meaningful edge cases. Keep existing assertions strong; never weaken a test to hide a defect.
- Run the narrowest relevant check while iterating, then run the checks required by the change before reporting completion.
- Do not claim a check passed unless it was executed and passed.
- Treat the production-tree fixture as simulated demonstration data, never as operational equipment data.

For focused conventions, see `.claude/rules/`. For repeatable workflows, see `.claude/skills/`.

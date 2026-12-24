# SLB OneSubsea production-tree dashboard sample

An Angular project for an interactive production-tree monitoring dashboard. It demonstrates a responsive workspace shell, an SVG process schematic, equipment details, and local valve controls. This is a portfolio/demo project, not an official SLB product and not connected to field equipment or telemetry.

## Dashboard features

- Production, annulus, chemical-injection, and flowline branches rendered from typed diagram data.
- Equipment selection with a details panel for valve states and instrument readings.
- Zoom controls, wheel zoom, and pointer-based panning for the schematic.
- A Material slide toggle for controllable demo valves. Commands update local in-memory state, and the valve symbol changes with its state.
- Responsive navigation and dashboard layout.
- Visible labeling for simulated data.

## Data and limitations

`src/app/features/dashboard/production-tree/data/production-tree.mock.ts` is an illustrative fixture. Equipment, topology, thresholds, states, and readings are simulated examples. Instrument readings are marked uncertain. The project has no approved well schematic, validated production readings, or connection to an operational system. Do not use the fixture to assess or operate a real well.

Valve commands only update the local Angular service state. They are not sent to equipment or an API.

## Structure

```text
src/app/
  app.html / app.scss                         # Workspace shell and navigation
  features/dashboard/dashboard/               # Dashboard composition and state wiring
  features/dashboard/production-tree/
    data/                                     # Illustrative schematic fixture
    models/                                   # Equipment, measurements, geometry, connections
    state/                                    # Selection, viewport, and local command state
    diagram/                                  # SVG rendering, junctions, zoom, and pan
    equipment-symbols/                        # Process, valve, and instrument symbols
    equipment-details/                        # Selected equipment and valve control
```

The diagram model is renderer-independent. Equipment endpoints resolve from symbol ports; connections can also use named shared junctions and free points. The SVG component owns rendering and viewport interactions, while `ProductionTreeService` owns selection, viewport, and local demo command state.

See the [production-tree feature README](src/app/features/dashboard/production-tree/README.md) for the model and interaction details, and the [production-tree TODO](src/app/features/dashboard/production-tree/TODO.md) for planned test and performance work.

## Run locally

Requires a Node.js version supported by the installed Angular CLI and npm.

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. The Angular development server reloads when source files change.

## Build

```bash
npm run build
```

The default build uses Angular's production configuration. The HTML currently links to Google Fonts, so production builds need network access to inline those fonts. For a development-config build, run:

```bash
npx ng build --configuration development
```

## Tests and performance

Run the configured Angular unit-test target with:

```bash
npm test
```

The current specs are starter-level coverage; service, diagram, and valve-toggle behavior still need focused unit tests. Playwright end-to-end configuration and browser setup have not been added yet. The [TODO](src/app/features/dashboard/production-tree/TODO.md) tracks the intended unit and E2E scenarios, along with performance baselines, profiling, budgets, and optimization validation.

## Tech stack

- Angular 22 standalone components and signals
- Angular Material
- TypeScript and SVG
- Vitest through Angular's unit-test builder
- Playwright E2E tests planned

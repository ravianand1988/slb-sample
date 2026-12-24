# Production Tree TODO

## Dashboard view

- [x] Create a production-tree SVG diagram component that accepts `ProductionTreeDiagram` data.
- [x] Draw pipeline connections from equipment ports and optional bend points, rendering lines behind symbols.
- [x] Add a process-equipment symbol for the production tree.
- [x] Render valve and instrument symbols from the typed equipment collection.
- [x] Wire symbol selection to `ProductionTreeService` and show the selected item in `EquipmentDetails`.
- [x] Wire the details panel's valve commands to `ProductionTreeService.executeCommand` and reflect updated states in the diagram.
- [x] Add responsive sizing, then add zoom and pan using the diagram viewport model.

## Follow-up

- [x] Add shared diagram junctions and free pipe endpoints so connections can branch without attaching directly to equipment.
- [x] Expand the demo into a clearly labeled illustrative production-tree layout with simulated readings.
- [x] Use the expanded illustrative dataset as the dashboard fixture because no authoritative layout or validated production readings are available.

## Unit tests

- [ ] Test `ProductionTreeService` selection, viewport bounds, valve commands, and reset behavior.
- [ ] Test diagram endpoint resolution for equipment ports, shared junctions, free points, and missing references.
- [ ] Test valve toggle behavior and verify that the SVG state and selected-equipment details update after a command.

## End-to-end tests with Playwright

- [ ] Add Playwright configuration and browser setup for the Angular app.
- [ ] Verify the dashboard loads, equipment can be selected, and the details panel matches the selected symbol.
- [ ] Toggle a controllable valve and verify its details and SVG appearance update together.
- [ ] Verify zoom controls, reset, keyboard selection, and the responsive dashboard layout.

## Performance validation and optimization

- [ ] Establish load, render, and interaction baselines for representative diagram sizes.
- [ ] Profile SVG rendering, diagram updates, and viewport interactions at the target equipment and connection counts.
- [ ] Set performance budgets for initial load and key interactions, then validate them on desktop and mobile viewports.
- [ ] Optimize measured bottlenecks and re-run the same measurements to confirm the improvement.

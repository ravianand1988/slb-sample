# Production Tree TODO

## Dashboard view

- [x] Create a production-tree SVG diagram component that accepts `ProductionTreeDiagram` data.
- [x] Draw pipeline connections from equipment ports and optional bend points, rendering lines behind symbols.
- [x] Add a process-equipment symbol for the production tree.
- [x] Render valve and instrument symbols from the typed equipment collection.
- [ ] Wire symbol selection to `ProductionTreeService` and show the selected item in `EquipmentDetails`.
- [ ] Wire the details panel's valve commands to `ProductionTreeService.executeCommand` and reflect updated states in the diagram.
- [ ] Add responsive sizing, then add zoom and pan using the diagram viewport model.

## Follow-up

- [ ] Add diagram junctions or free pipe endpoints so connections can branch without attaching directly to equipment.
- [ ] Replace the illustrative mock data with the full production-tree layout and validated readings.

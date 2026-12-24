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

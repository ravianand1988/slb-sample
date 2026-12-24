# Production tree feature

This feature owns the production-tree schematic and its equipment interactions. Its domain models are renderer-independent so the diagram can be shown with SVG and the same data can later come from an API or a simulator.

## Planned structure

```text
features/dashboard/
  dashboard/                 # Page composition and selected-equipment state
  production-tree/
    models/                  # Equipment, measurement, connection, diagram, commands
    data/                    # Static demo diagram or API mapping fixtures
    state/                   # Diagram/selection signals and command boundary
    diagram/                 # SVG canvas, zoom/pan, equipment selection events
    equipment-details/       # Selected item details and controls
    equipment-symbols/       # Reusable valve and instrument SVG components
```

## Responsibilities

- `models/` defines domain contracts only. It must not depend on Angular or a drawing library.
- `data/` supplies an initial static diagram and later maps backend data into the domain contracts.
- `state/` owns selected equipment, viewport state, and the boundary for commands such as opening or closing a valve.
- `diagram/` renders connections and equipment from diagram data and emits selection/viewport events. SVG is the initial renderer.
- `equipment-symbols/` renders reusable equipment glyphs and receives typed equipment data.
- `equipment-details/` shows readings and exposes controls only when the selected equipment is controllable.
- `dashboard/` composes the diagram and details panel; it should not contain SVG geometry or backend protocol logic.

## Diagram geometry contract

- `EquipmentBase.position` is the **center** of the symbol in `coordinateSpace` units.
- `EquipmentBase.size` is the symbol's rendered width and height in those same units. The renderer uses these bounds to calculate ports.
- A connection endpoint can name an equipment ID and port (`north`, `east`, `south`, `west`, or `center`), reference a shared diagram junction, or provide a free coordinate.
- `PipelineConnection.points` are optional intermediate bend points, ordered from `from` to `to`.
- Multiple connections can reference one junction ID to form a branch. Junctions are listed in `ProductionTreeDiagram.junctions`.

This keeps layout decisions in diagram data and makes line attachment predictable when symbols move or change size.

## Reusable UI components

- `equipment-symbols/valve-symbol/` renders an accessible, selectable valve glyph.
- `equipment-symbols/instrument-symbol/` renders a selectable instrument bubble and reading.
- `equipment-symbols/process-equipment-symbol/` renders the production tree as an accessible, selectable process symbol.
- `equipment-details/` renders details for any equipment model and emits valve command requests. It uses Angular Material cards and buttons for the panel UI.
- `diagram/production-tree-diagram/` provides the SVG canvas, takes a `ProductionTreeDiagram` input, resolves equipment ports, draws routed connections, and renders each equipment kind with its symbol component.

These components live inside the production-tree feature because their visuals and behavior depend on this domain. If a component later becomes useful across unrelated features, move it to a shared UI library at that point.

## Interaction flow

The diagram emits an equipment ID when a user selects a symbol. Dashboard state resolves that ID to the typed equipment model and passes it to the details panel. A user command flows back through the state/service boundary, where a simulator or backend can later handle it. Diagram selection and viewport changes remain separate from equipment readings and command results.

The dashboard currently uses `ProductionTreeService` for diagram, selection, and viewport state. Equipment symbol selection opens its details panel, mock valve open/close commands update the service signal and rerender the symbol, and the diagram supports responsive sizing, zoom controls, wheel zoom, and background drag panning.

## Current mock implementation

`data/production-tree.mock.ts` is the dashboard's illustrative fixture, with simulated production, annulus, chemical injection, and flowline branches. Its equipment arrangement, setpoints, and readings are examples for UI development only. Readings are marked uncertain, and the dashboard title identifies the data as simulated. No authoritative layout or validated production reading source is available for this sample, so the fixture remains in use until one is provided.

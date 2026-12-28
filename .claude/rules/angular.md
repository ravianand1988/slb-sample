---
paths:
  - 'src/**/*.ts'
  - 'src/**/*.html'
---

# Angular development conventions

- Use the repository's Angular 22 standalone components and functional route configuration. Do not introduce NgModules or a new state-management framework for this app.
- Keep component inputs, outputs, templates, and responsibilities explicit. Use signal inputs/outputs and computed signals when they make component state clearer.
- Keep shared diagram state in `ProductionTreeService`; keep diagram rendering in the diagram view and equipment-specific rendering in symbol components.
- Use strict types and model types from the production-tree `models` directory. Avoid `any` and unchecked casts unless a platform boundary requires one and is documented.
- Use Angular dependency injection rather than constructing service dependencies inside components. Unsubscribe from manually managed subscriptions; prefer signals, `AsyncPipe`, or lifecycle-aware RxJS operators where appropriate.
- Avoid expensive template work and repeated derivation. Use `computed` for reactive derived data and stable tracking keys in repeated views.
- Preserve semantic HTML and accessible names. Interactive SVG symbols must remain keyboard-operable and expose appropriate roles, labels, and focus states.
- Keep styles scoped to the component where possible and follow the existing SCSS layout conventions.

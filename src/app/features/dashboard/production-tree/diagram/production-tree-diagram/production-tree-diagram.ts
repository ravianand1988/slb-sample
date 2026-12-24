import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { ProductionTreeDiagram as ProductionTreeDiagramModel } from '../../models';

@Component({
  selector: 'app-production-tree-diagram',
  templateUrl: './production-tree-diagram.html',
  styleUrl: './production-tree-diagram.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductionTreeDiagramView {
  readonly diagram = input.required<ProductionTreeDiagramModel>();

  readonly viewBox = computed(() => {
    const { width, height } = this.diagram().coordinateSpace;
    return `0 0 ${width} ${height}`;
  });
}

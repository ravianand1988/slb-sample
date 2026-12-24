import type { PipelineConnection } from './connection.model';
import type { ProductionTreeEquipment } from './equipment.model';
import type { DiagramSize } from './geometry.model';

/** Complete, renderer-independent description of a production-tree schematic. */
export interface ProductionTreeDiagram {
  id: string;
  title: string;
  coordinateSpace: DiagramSize;
  equipment: ProductionTreeEquipment[];
  connections: PipelineConnection[];
}

export interface DiagramViewport {
  zoom: number;
  panX: number;
  panY: number;
}

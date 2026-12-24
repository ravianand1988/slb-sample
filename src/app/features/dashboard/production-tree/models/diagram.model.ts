import type { PipelineConnection } from './connection.model';
import type { ProductionTreeEquipment } from './equipment.model';
import type { DiagramPoint, DiagramSize } from './geometry.model';

export interface DiagramJunction {
  id: string;
  position: DiagramPoint;
  label?: string;
}

/** Complete, renderer-independent description of a production-tree schematic. */
export interface ProductionTreeDiagram {
  id: string;
  title: string;
  coordinateSpace: DiagramSize;
  equipment: ProductionTreeEquipment[];
  /** Named shared points used to branch multiple connections. */
  junctions?: DiagramJunction[];
  connections: PipelineConnection[];
}

export interface DiagramViewport {
  zoom: number;
  panX: number;
  panY: number;
}

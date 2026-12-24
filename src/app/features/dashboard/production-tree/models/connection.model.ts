import type { EquipmentId } from './equipment.model';
import type { DiagramPoint, EquipmentPort } from './geometry.model';

export type ConnectionId = string;

export interface ConnectionEndpoint {
  equipmentId: EquipmentId;
  port: EquipmentPort;
}

export interface PipelineConnection {
  id: ConnectionId;
  /** Required symbol port where this line begins. */
  from: ConnectionEndpoint;
  /** Required symbol port where this line ends. */
  to: ConnectionEndpoint;
  /** Optional bend points between the computed endpoint port positions. */
  points?: DiagramPoint[];
  medium?: 'production' | 'injection' | 'hydraulic' | 'chemical' | 'electrical' | 'unknown';
  color?: string;
  label?: string;
}

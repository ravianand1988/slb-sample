import type { EquipmentId } from './equipment.model';
import type { DiagramPoint, EquipmentPort } from './geometry.model';

export type ConnectionId = string;

export interface ConnectionEndpoint {
  equipmentId: EquipmentId;
  port: EquipmentPort;
}

/** A named point lets multiple connections share a branch junction. */
export interface JunctionEndpoint {
  junctionId: string;
}

/** An unconnected pipe end or an inline coordinate. */
export interface FreePointEndpoint {
  point: DiagramPoint;
}

export type PipelineEndpoint = ConnectionEndpoint | JunctionEndpoint | FreePointEndpoint;

export interface PipelineConnection {
  id: ConnectionId;
  /** Equipment port, named junction, or free coordinate. */
  from: PipelineEndpoint;
  /** Equipment port, named junction, or free coordinate. */
  to: PipelineEndpoint;
  /** Optional bend points between the computed endpoint port positions. */
  points?: DiagramPoint[];
  medium?: 'production' | 'injection' | 'hydraulic' | 'chemical' | 'electrical' | 'unknown';
  color?: string;
  label?: string;
}

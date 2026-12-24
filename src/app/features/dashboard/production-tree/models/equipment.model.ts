import type { InstrumentReading, Measurement } from './measurement.model';
import type { DiagramPoint, DiagramSize } from './geometry.model';

export type EquipmentId = string;

/** Shared metadata for anything placed on the production-tree schematic. */
export interface EquipmentBase {
  id: EquipmentId;
  tag: string;
  name: string;
  /** Center of the equipment symbol in diagram coordinates. */
  position: DiagramPoint;
  /** Rendered symbol bounds used to locate connection ports. */
  size: DiagramSize;
  rotation?: number;
  description?: string;
}

export type ValveKind =
  | 'manual'
  | 'motor-operated'
  | 'control'
  | 'check'
  | 'safety';

export type ValveState = 'open' | 'closed' | 'in-transition' | 'fault' | 'unknown';

export interface ValveEquipment extends EquipmentBase {
  kind: 'valve';
  valveKind: ValveKind;
  state: ValveState;
  isControllable: boolean;
  openThreshold?: Measurement;
  closeThreshold?: Measurement;
  currentPressure?: InstrumentReading;
}

export type InstrumentKind =
  | 'pressure-transmitter'
  | 'temperature-transmitter'
  | 'flow-meter'
  | 'level-transmitter';

export interface InstrumentEquipment extends EquipmentBase {
  kind: 'instrument';
  instrumentKind: InstrumentKind;
  reading?: InstrumentReading;
  range?: { min: Measurement; max: Measurement };
}

export interface ProcessEquipment extends EquipmentBase {
  kind: 'process-equipment';
  equipmentKind: 'tree' | 'manifold' | 'pump' | 'choke' | 'other';
  status?: 'active' | 'inactive' | 'warning' | 'fault' | 'unknown';
}

export type ProductionTreeEquipment =
  | ValveEquipment
  | InstrumentEquipment
  | ProcessEquipment;

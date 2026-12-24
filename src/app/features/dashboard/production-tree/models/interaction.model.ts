import type { EquipmentId } from './equipment.model';

export type EquipmentCommand = 'open' | 'close' | 'reset';

export interface EquipmentSelection {
  equipmentId: EquipmentId | null;
}

export interface EquipmentCommandRequest {
  equipmentId: EquipmentId;
  command: EquipmentCommand;
}

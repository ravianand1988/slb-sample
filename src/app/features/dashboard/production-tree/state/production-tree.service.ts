import { computed, Injectable, signal } from '@angular/core';
import type {
  EquipmentCommandRequest,
  EquipmentId,
  DiagramViewport,
  ProductionTreeDiagram,
  ProductionTreeEquipment,
  ValveEquipment,
} from '../models';
import { PRODUCTION_TREE_MOCK } from '../data/production-tree.mock';

@Injectable({ providedIn: 'root' })
export class ProductionTreeService {
  private readonly diagramState = signal<ProductionTreeDiagram>(PRODUCTION_TREE_MOCK);
  private readonly selectedEquipmentIdState = signal<EquipmentId | null>(null);
  private readonly viewportState = signal<DiagramViewport>({ zoom: 1, panX: 0, panY: 0 });

  readonly diagram = this.diagramState.asReadonly();
  readonly selectedEquipmentId = this.selectedEquipmentIdState.asReadonly();
  readonly viewport = this.viewportState.asReadonly();

  readonly selectedEquipment = computed(() => {
    const selectedId = this.selectedEquipmentIdState();
    return this.diagramState().equipment.find(({ id }) => id === selectedId) ?? null;
  });

  selectEquipment(equipmentId: EquipmentId | null): void {
    if (equipmentId === null || this.findEquipment(equipmentId)) {
      this.selectedEquipmentIdState.set(equipmentId);
    }
  }

  setViewport(viewport: DiagramViewport): void {
    this.viewportState.set({
      zoom: Math.min(4, Math.max(0.4, viewport.zoom)),
      panX: viewport.panX,
      panY: viewport.panY,
    });
  }

  getEquipment(equipmentId: EquipmentId): ProductionTreeEquipment | undefined {
    return this.findEquipment(equipmentId);
  }

  /** Applies a local mock command. A real API can replace this boundary later. */
  executeCommand(request: EquipmentCommandRequest): boolean {
    const equipment = this.findEquipment(request.equipmentId);
    if (!equipment || equipment.kind !== 'valve' || !equipment.isControllable) {
      return false;
    }

    const nextState = this.getNextValveState(equipment, request.command);
    if (!nextState) {
      return false;
    }

    this.diagramState.update((diagram) => ({
      ...diagram,
      equipment: diagram.equipment.map((item) =>
        item.id === equipment.id && item.kind === 'valve'
          ? { ...item, state: nextState }
          : item,
      ),
    }));

    return true;
  }

  /** Restores the initial mock diagram and clears the current selection. */
  resetMockData(): void {
    this.diagramState.set(PRODUCTION_TREE_MOCK);
    this.selectedEquipmentIdState.set(null);
    this.viewportState.set({ zoom: 1, panX: 0, panY: 0 });
  }

  private findEquipment(equipmentId: EquipmentId): ProductionTreeEquipment | undefined {
    return this.diagramState().equipment.find(({ id }) => id === equipmentId);
  }

  private getNextValveState(
    valve: ValveEquipment,
    command: EquipmentCommandRequest['command'],
  ): ValveEquipment['state'] | null {
    switch (command) {
      case 'open':
        return 'open';
      case 'close':
        return 'closed';
      case 'reset':
        return valve.state === 'fault' ? 'unknown' : null;
    }
  }
}

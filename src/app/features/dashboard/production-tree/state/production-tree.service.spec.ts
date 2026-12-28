import type { WritableSignal } from '@angular/core';
import { PRODUCTION_TREE_MOCK } from '../data/production-tree.mock';
import type { ProductionTreeDiagram, ValveEquipment } from '../models';
import { ProductionTreeService } from './production-tree.service';

describe('ProductionTreeService', () => {
  let service: ProductionTreeService;

  beforeEach(() => {
    service = new ProductionTreeService();
  });

  it('starts with the mock diagram, no selection, and the default viewport', () => {
    expect(service.diagram()).toBe(PRODUCTION_TREE_MOCK);
    expect(service.selectedEquipmentId()).toBeNull();
    expect(service.selectedEquipment()).toBeNull();
    expect(service.viewport()).toEqual({ zoom: 1, panX: 0, panY: 0 });
  });

  it('selects equipment and returns the selected equipment', () => {
    service.selectEquipment('pmv-1');

    expect(service.selectedEquipmentId()).toBe('pmv-1');
    expect(service.selectedEquipment()).toEqual(service.getEquipment('pmv-1'));
  });

  it('clears selection when passed null', () => {
    service.selectEquipment('pmv-1');
    service.selectEquipment(null);

    expect(service.selectedEquipmentId()).toBeNull();
    expect(service.selectedEquipment()).toBeNull();
  });

  it('ignores a selection for an unknown equipment id', () => {
    service.selectEquipment('pmv-1');
    service.selectEquipment('missing-equipment');

    expect(service.selectedEquipmentId()).toBe('pmv-1');
  });

  it('sets the viewport and clamps zoom to its supported range', () => {
    service.setViewport({ zoom: 2, panX: 24, panY: -18 });
    expect(service.viewport()).toEqual({ zoom: 2, panX: 24, panY: -18 });

    service.setViewport({ zoom: 10, panX: 0, panY: 0 });
    expect(service.viewport().zoom).toBe(4);

    service.setViewport({ zoom: 0.1, panX: 0, panY: 0 });
    expect(service.viewport().zoom).toBe(0.4);
  });

  it('returns equipment by id and undefined for an unknown id', () => {
    expect(service.getEquipment('pmv-1')?.tag).toBe('PMV');
    expect(service.getEquipment('missing-equipment')).toBeUndefined();
  });

  it('executes open and close commands on controllable valves', () => {
    expect(
      service.executeCommand({ equipmentId: 'pmv-1', command: 'close' }),
    ).toBe(true);
    expect(service.getEquipment('pmv-1')).toMatchObject({
      kind: 'valve',
      state: 'closed',
    });

    expect(
      service.executeCommand({ equipmentId: 'pmv-1', command: 'open' }),
    ).toBe(true);
    expect(service.getEquipment('pmv-1')).toMatchObject({
      kind: 'valve',
      state: 'open',
    });
  });

  it('rejects commands for unknown, non-valve, and uncontrollable equipment', () => {
    expect(
      service.executeCommand({
        equipmentId: 'missing-equipment',
        command: 'open',
      }),
    ).toBe(false);
    expect(
      service.executeCommand({ equipmentId: 'tree-main', command: 'open' }),
    ).toBe(false);
    expect(
      service.executeCommand({ equipmentId: 'swab-1', command: 'open' }),
    ).toBe(false);
    expect(service.getEquipment('swab-1')).toMatchObject({
      kind: 'valve',
      state: 'closed',
    });
  });

  it('rejects reset when the controllable valve is not faulted', () => {
    expect(
      service.executeCommand({ equipmentId: 'pmv-1', command: 'reset' }),
    ).toBe(false);
    expect(service.getEquipment('pmv-1')).toMatchObject({
      kind: 'valve',
      state: 'open',
    });
  });

  it('resets a faulted controllable valve to unknown', () => {
    const internalState = service as unknown as {
      diagramState: WritableSignal<ProductionTreeDiagram>;
    };
    internalState.diagramState.update((diagram) => ({
      ...diagram,
      equipment: diagram.equipment.map((item) =>
        item.id === 'pmv-1' && item.kind === 'valve'
          ? ({ ...item, state: 'fault' } satisfies ValveEquipment)
          : item,
      ),
    }));

    expect(
      service.executeCommand({ equipmentId: 'pmv-1', command: 'reset' }),
    ).toBe(true);
    expect(service.getEquipment('pmv-1')).toMatchObject({
      kind: 'valve',
      state: 'unknown',
    });
  });

  it('restores mock data, clears selection, and resets the viewport', () => {
    service.executeCommand({ equipmentId: 'pmv-1', command: 'close' });
    service.selectEquipment('pmv-1');
    service.setViewport({ zoom: 3, panX: 50, panY: 75 });

    service.resetMockData();

    expect(service.diagram()).toBe(PRODUCTION_TREE_MOCK);
    expect(service.getEquipment('pmv-1')).toMatchObject({
      kind: 'valve',
      state: 'open',
    });
    expect(service.selectedEquipmentId()).toBeNull();
    expect(service.selectedEquipment()).toBeNull();
    expect(service.viewport()).toEqual({ zoom: 1, panX: 0, panY: 0 });
  });
});

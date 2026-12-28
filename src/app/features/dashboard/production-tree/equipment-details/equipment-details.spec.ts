import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PRODUCTION_TREE_MOCK } from '../data/production-tree.mock';
import type { EquipmentCommandRequest, ValveEquipment } from '../models';
import { EquipmentDetails } from './equipment-details';

describe('EquipmentDetails', () => {
  let fixture: ComponentFixture<EquipmentDetails>;
  let component: EquipmentDetails;

  const valve = PRODUCTION_TREE_MOCK.equipment.find(({ id }) => id === 'pmv-1') as ValveEquipment;
  const manualValve = PRODUCTION_TREE_MOCK.equipment.find(({ id }) => id === 'swab-1') as ValveEquipment;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EquipmentDetails] }).compileComponents();
    fixture = TestBed.createComponent(EquipmentDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('shows the empty state when no equipment is selected', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.equipment-card__empty h2')?.textContent?.trim()).toBe('Select equipment');
    expect(element.querySelector('.equipment-card__empty p')?.textContent).toContain('Choose a symbol');
  });

  it('renders valve details and an open toggle for a controllable valve', () => {
    fixture.componentRef.setInput('equipment', valve);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.equipment-card__tag')?.textContent?.trim()).toBe('PMV');
    expect(element.querySelector('.equipment-card__name')?.textContent).toContain('Production master valve');
    expect(element.querySelector('.equipment-card__state strong')?.textContent).toBe('open');
    expect(element.querySelector('.equipment-card__toggle')).toBeTruthy();
    expect(element.querySelector('.equipment-card__simulator-note')?.textContent).toContain('Activate to close');
  });

  it('emits commands only for controllable valves', () => {
    const commands: EquipmentCommandRequest[] = [];
    component.commandRequested.subscribe((command) => commands.push(command));
    fixture.componentRef.setInput('equipment', valve);

    component.requestCommand('close');

    expect(commands).toEqual([{ equipmentId: 'pmv-1', command: 'close' }]);
  });

  it('shows read-only information and emits no command for an uncontrollable valve', () => {
    const commands: EquipmentCommandRequest[] = [];
    component.commandRequested.subscribe((command) => commands.push(command));
    fixture.componentRef.setInput('equipment', manualValve);
    fixture.detectChanges();

    component.requestCommand('open');

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.equipment-card__note')?.textContent).toContain('read-only');
    expect(element.querySelector('.equipment-card__toggle')).toBeNull();
    expect(commands).toEqual([]);
  });

  it('renders instrument readings and process equipment status', () => {
    const instrument = PRODUCTION_TREE_MOCK.equipment.find(({ id }) => id === 'pt-tree')!;
    fixture.componentRef.setInput('equipment', instrument);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.equipment-card__reading strong')?.textContent).toContain('286');

    const processEquipment = PRODUCTION_TREE_MOCK.equipment.find(({ id }) => id === 'tree-main')!;
    fixture.componentRef.setInput('equipment', processEquipment);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('dd')?.textContent).toContain('tree');
  });
});

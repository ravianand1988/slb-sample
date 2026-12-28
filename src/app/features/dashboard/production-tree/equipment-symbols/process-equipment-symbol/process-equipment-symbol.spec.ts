import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PRODUCTION_TREE_MOCK } from '../../data/production-tree.mock';
import type { ProcessEquipment } from '../../models';
import { ProcessEquipmentSymbol } from './process-equipment-symbol';

describe('ProcessEquipmentSymbol', () => {
  let fixture: ComponentFixture<ProcessEquipmentSymbol>;
  let component: ProcessEquipmentSymbol;

  const equipment = PRODUCTION_TREE_MOCK.equipment.find(({ id }) => id === 'tree-main') as ProcessEquipment;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProcessEquipmentSymbol] }).compileComponents();
    fixture = TestBed.createComponent(ProcessEquipmentSymbol);
    fixture.componentRef.setInput('equipment', equipment);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  it('renders process equipment tag, name, and accessible label', () => {
    const element = fixture.nativeElement as SVGGElement;

    expect(element.getAttribute('aria-label')).toBe('TREE, Production tree');
    expect(element.querySelector('title')?.textContent).toBe('TREE — Production tree');
    expect(element.querySelector('.process-symbol__tag')?.textContent?.trim()).toBe('TREE');
  });

  it('applies selected, warning, and fault host classes', () => {
    fixture.componentRef.setInput('equipment', { ...equipment, status: 'warning' });
    fixture.componentRef.setInput('selected', true);
    fixture.detectChanges();

    let element = fixture.nativeElement as SVGGElement;
    expect(element.classList.contains('process-symbol--selected')).toBe(true);
    expect(element.classList.contains('process-symbol--warning')).toBe(true);

    fixture.componentRef.setInput('equipment', { ...equipment, status: 'fault' });
    fixture.detectChanges();
    element = fixture.nativeElement as SVGGElement;
    expect(element.classList.contains('process-symbol--fault')).toBe(true);
  });

  it('emits the equipment id on click and keyboard activation', () => {
    const selected: string[] = [];
    component.equipmentSelected.subscribe((id) => selected.push(id));
    const element = fixture.nativeElement as SVGGElement;

    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));

    expect(selected).toEqual(['tree-main', 'tree-main', 'tree-main']);
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PRODUCTION_TREE_MOCK } from '../../data/production-tree.mock';
import type { ValveEquipment } from '../../models';
import { ValveSymbol } from './valve-symbol';

describe('ValveSymbol', () => {
  let fixture: ComponentFixture<ValveSymbol>;
  let component: ValveSymbol;

  const valve = PRODUCTION_TREE_MOCK.equipment.find(({ id }) => id === 'pmv-1') as ValveEquipment;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ValveSymbol] }).compileComponents();
    fixture = TestBed.createComponent(ValveSymbol);
    fixture.componentRef.setInput('valve', valve);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  it('renders valve tag, state, accessible label, and open body shape', () => {
    const element = fixture.nativeElement as SVGGElement;

    expect(element.getAttribute('aria-label')).toBe('PMV, open valve');
    expect(element.querySelector('title')?.textContent).toBe('PMV — open');
    expect(element.querySelector('.valve-symbol__tag')?.textContent?.trim()).toBe('PMV');
    expect(element.querySelector('.valve-symbol__body')?.getAttribute('d')).toContain('51 35');
    expect(element.classList.contains('valve-symbol--open')).toBe(true);
  });

  it('updates state classes and body path for a closed valve', () => {
    fixture.componentRef.setInput('valve', { ...valve, state: 'closed' });
    fixture.detectChanges();
    const element = fixture.nativeElement as SVGGElement;

    expect(component.stateLabel()).toBe('closed');
    expect(element.getAttribute('aria-label')).toBe('PMV, closed valve');
    expect(element.classList.contains('valve-symbol--closed')).toBe(true);
    expect(element.querySelector('.valve-symbol__body')?.getAttribute('d')).toContain('55 35');
  });

  it('emits the valve id on click and keyboard activation', () => {
    const selected: string[] = [];
    component.equipmentSelected.subscribe((id) => selected.push(id));
    const element = fixture.nativeElement as SVGGElement;

    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));

    expect(selected).toEqual(['pmv-1', 'pmv-1', 'pmv-1']);
  });

  it('reflects selected and fault states in host classes', () => {
    fixture.componentRef.setInput('valve', { ...valve, state: 'fault' });
    fixture.componentRef.setInput('selected', true);
    fixture.detectChanges();
    const element = fixture.nativeElement as SVGGElement;

    expect(element.classList.contains('valve-symbol--selected')).toBe(true);
    expect(element.classList.contains('valve-symbol--fault')).toBe(true);
  });
});

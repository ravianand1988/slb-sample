import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PRODUCTION_TREE_MOCK } from '../../data/production-tree.mock';
import type { InstrumentEquipment } from '../../models';
import { InstrumentSymbol } from './instrument-symbol';

describe('InstrumentSymbol', () => {
  let fixture: ComponentFixture<InstrumentSymbol>;
  let component: InstrumentSymbol;

  const instrument = PRODUCTION_TREE_MOCK.equipment.find(({ id }) => id === 'pt-tree') as InstrumentEquipment;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [InstrumentSymbol] }).compileComponents();
    fixture = TestBed.createComponent(InstrumentSymbol);
    fixture.componentRef.setInput('instrument', instrument);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  it('renders the instrument tag, reading, and accessible label', () => {
    const element = fixture.nativeElement as SVGGElement;

    expect(component.readingText()).toBe('286 psig');
    expect(element.getAttribute('aria-label')).toBe('PT-TREE, 286 psig');
    expect(element.querySelector('title')?.textContent).toBe('PT-TREE — 286 psig');
    expect(element.querySelector('.instrument-symbol__reading')?.textContent?.trim()).toBe('286 psig');
    expect(element.querySelector('.instrument-symbol__kind')?.textContent?.trim()).toBe('P');
  });

  it('shows a no-reading label when the instrument has no reading', () => {
    fixture.componentRef.setInput('instrument', { ...instrument, reading: undefined });
    fixture.detectChanges();

    expect(component.readingText()).toBe('No reading');
    expect((fixture.nativeElement as SVGGElement).getAttribute('aria-label')).toBe('PT-TREE, No reading');
  });

  it('maps temperature, flow, and level instruments to their symbol letters', () => {
    const kinds = [
      ['temperature-transmitter', 'T'],
      ['flow-meter', 'F'],
      ['level-transmitter', 'L'],
    ] as const;

    for (const [instrumentKind, expectedLetter] of kinds) {
      fixture.componentRef.setInput('instrument', { ...instrument, instrumentKind });
      fixture.detectChanges();
      expect((fixture.nativeElement as SVGGElement).querySelector('.instrument-symbol__kind')?.textContent?.trim())
        .toBe(expectedLetter);
    }
  });

  it('emits the equipment id on click and keyboard activation', () => {
    const selected: string[] = [];
    component.equipmentSelected.subscribe((id) => selected.push(id));
    const element = fixture.nativeElement as SVGGElement;

    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));

    expect(selected).toEqual(['pt-tree', 'pt-tree', 'pt-tree']);
  });

  it('marks the symbol selected in its host class', () => {
    fixture.componentRef.setInput('selected', true);
    fixture.detectChanges();

    expect((fixture.nativeElement as SVGGElement).classList.contains('instrument-symbol--selected')).toBe(true);
  });
});

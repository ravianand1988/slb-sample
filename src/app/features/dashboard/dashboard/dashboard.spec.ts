import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductionTreeService } from '../production-tree';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let fixture: ComponentFixture<Dashboard>;
  let component: Dashboard;
  let productionTree: ProductionTreeService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    productionTree = TestBed.inject(ProductionTreeService);
    fixture.detectChanges();
  });

  it('creates and renders the dashboard heading and simulated data notice', () => {
    expect(component).toBeTruthy();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent?.trim()).toBe('Production tree');
    expect(element.querySelector('.dashboard__data-status')?.textContent).toContain('Simulated data');
    expect(element.querySelector('[role="note"]')?.textContent).toContain('Illustrative dataset.');
  });

  it('exposes the production tree state from the service', () => {
    expect(component.diagram()).toBe(productionTree.diagram());
    expect(component.viewport()).toEqual({ zoom: 1, panX: 0, panY: 0 });
    expect(component.selectedEquipmentId()).toBeNull();
    expect(component.selectedEquipment()).toBeNull();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-production-tree-diagram')).toBeTruthy();
    expect(element.querySelector('app-equipment-details')).toBeTruthy();
  });

  it('forwards equipment selection to the production tree service', () => {
    component.selectEquipment('pmv-1');

    expect(component.selectedEquipmentId()).toBe('pmv-1');
    expect(component.selectedEquipment()?.id).toBe('pmv-1');
  });

  it('forwards equipment commands to the production tree service', () => {
    component.executeCommand({ equipmentId: 'pmv-1', command: 'close' });

    expect(productionTree.getEquipment('pmv-1')).toMatchObject({ kind: 'valve', state: 'closed' });
  });

  it('forwards viewport changes to the production tree service', () => {
    component.setViewport({ zoom: 2.5, panX: 80, panY: -30 });

    expect(component.viewport()).toEqual({ zoom: 2.5, panX: 80, panY: -30 });
  });

  it('keeps the rendered equipment details in sync with selection', () => {
    component.selectEquipment('pmv-1');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-equipment-details')?.textContent).toContain('Production master valve');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PRODUCTION_TREE_MOCK } from '../../data/production-tree.mock';
import type { DiagramViewport } from '../../models';
import { ProductionTreeDiagramView } from './production-tree-diagram';

describe('ProductionTreeDiagramView', () => {
  let fixture: ComponentFixture<ProductionTreeDiagramView>;
  let component: ProductionTreeDiagramView;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductionTreeDiagramView],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductionTreeDiagramView);
    fixture.componentRef.setInput('diagram', PRODUCTION_TREE_MOCK);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  it('renders the diagram title, coordinate view box, and initial zoom', () => {
    const element = fixture.nativeElement as HTMLElement;
    const svg = element.querySelector('svg');

    expect(element.querySelector('h2')?.textContent?.trim()).toBe(
      PRODUCTION_TREE_MOCK.title,
    );
    expect(svg?.getAttribute('viewBox')).toBe('0 0 1600 980');
    expect(
      element.querySelector('.production-tree__zoom')?.textContent?.trim(),
    ).toBe('100%');
  });

  it('derives viewport transform and zoom label from its inputs', () => {
    fixture.componentRef.setInput('viewport', {
      zoom: 1.5,
      panX: 24,
      panY: -10,
    });
    fixture.detectChanges();

    expect(component.viewportTransform()).toBe('translate(24 -10) scale(1.5)');
    expect(component.zoomLabel()).toBe('150%');
    expect(
      (fixture.nativeElement as HTMLElement)
        .querySelector('svg g')
        ?.getAttribute('transform'),
    ).toBe('translate(24 -10) scale(1.5)');
  });

  it('renders valid connections and skips connections with missing endpoints', () => {
    expect(component.renderedConnections().length).toBe(
      PRODUCTION_TREE_MOCK.connections.length,
    );
    expect(component.renderedConnections()[0]).toMatchObject({
      id: 'tree-to-production',
      path: 'M 800 144 L 800 270',
      color: '#d97706',
      label: 'production',
    });

    const diagram = {
      ...PRODUCTION_TREE_MOCK,
      connections: [
        ...PRODUCTION_TREE_MOCK.connections,
        {
          id: 'missing-equipment-endpoint',
          from: { equipmentId: 'absent', port: 'center' as const },
          to: { point: { x: 10, y: 20 } },
          medium: 'production' as const,
        },
      ],
    };
    fixture.componentRef.setInput('diagram', diagram);

    expect(component.renderedConnections()).toHaveLength(
      PRODUCTION_TREE_MOCK.connections.length,
    );
  });

  it('uses fallback color and label when a connection has no medium', () => {
    fixture.componentRef.setInput('diagram', {
      ...PRODUCTION_TREE_MOCK,
      junctions: undefined,
      connections: [
        {
          id: 'plain-connection',
          from: { point: { x: 10, y: 20 } },
          to: { point: { x: 30, y: 40 } },
        },
        {
          id: 'missing-junction',
          from: { junctionId: 'not-present' },
          to: { point: { x: 30, y: 40 } },
        },
      ],
    });

    expect(component.renderedConnections()).toEqual([
      {
        id: 'plain-connection',
        path: 'M 10 20 L 30 40',
        color: '#475569',
        label: 'Pipeline connection',
      },
    ]);
  });

  it.each([
    ['injection', '#2563eb'],
    ['electrical', '#ca8a04'],
    ['unknown', '#475569'],
  ] as const)('uses the %s connection color', (medium, color) => {
    fixture.componentRef.setInput('diagram', {
      ...PRODUCTION_TREE_MOCK,
      connections: [
        {
          id: `medium-${medium}`,
          from: { point: { x: 0, y: 0 } },
          to: { point: { x: 5, y: 5 } },
          medium,
        },
      ],
    });

    expect(component.renderedConnections()[0].color).toBe(color);
  });

  it('emits selected equipment ids', () => {
    const selected: string[] = [];
    component.equipmentSelected.subscribe((equipmentId) =>
      selected.push(equipmentId),
    );

    component.selectEquipment('pmv-1');

    expect(selected).toEqual(['pmv-1']);
  });

  it('emits zoom in, zoom out, and reset viewport updates', () => {
    const updates: DiagramViewport[] = [];
    component.viewportChanged.subscribe((viewport) => updates.push(viewport));

    component.zoomIn();
    component.zoomOut();
    component.resetViewport();

    expect(updates[0]).toEqual({ zoom: 1.2, panX: -160, panY: -98 });
    expect(updates[1].zoom).toBeCloseTo(1 / 1.2);
    expect(updates[1].panX).toBeCloseTo((1600 * (1 - 1 / 1.2)) / 2);
    expect(updates[1].panY).toBeCloseTo((980 * (1 - 1 / 1.2)) / 2);
    expect(updates[2]).toEqual({ zoom: 1, panX: 0, panY: 0 });
  });

  it('clamps zoom updates to the supported minimum and maximum', () => {
    const updates: DiagramViewport[] = [];
    component.viewportChanged.subscribe((viewport) => updates.push(viewport));
    fixture.componentRef.setInput('viewport', { zoom: 4, panX: 0, panY: 0 });
    component.zoomIn();
    fixture.componentRef.setInput('viewport', { zoom: 0.4, panX: 0, panY: 0 });
    component.zoomOut();

    expect(updates.map(({ zoom }) => zoom)).toEqual([4, 0.4]);
  });

  it('zooms around the pointer location when the wheel is used', () => {
    const updates: DiagramViewport[] = [];
    component.viewportChanged.subscribe((viewport) => updates.push(viewport));
    const svg = (fixture.nativeElement as HTMLElement).querySelector('svg')!;
    vi.spyOn(svg, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 800,
      bottom: 490,
      width: 800,
      height: 490,
      toJSON: () => ({}),
    } as DOMRect);
    const preventDefault = vi.fn();

    component.onWheel({
      clientX: 400,
      clientY: 245,
      deltaY: -1,
      preventDefault,
    } as unknown as WheelEvent);

    expect(preventDefault).toHaveBeenCalledOnce();
    expect(updates[0].zoom).toBe(1.1);
    expect(updates[0].panX).toBeCloseTo(-80);
    expect(updates[0].panY).toBe(-49);

    component.onWheel({
      clientX: 400,
      clientY: 245,
      deltaY: 1,
      preventDefault,
    } as unknown as WheelEvent);
    expect(updates[1].zoom).toBeCloseTo(1 / 1.1);
    expect(preventDefault).toHaveBeenCalledTimes(2);
  });

  it('pans the diagram from pointer movement and ends the pan on pointer up', () => {
    const updates: DiagramViewport[] = [];
    component.viewportChanged.subscribe((viewport) => updates.push(viewport));
    const svg = (fixture.nativeElement as HTMLElement).querySelector('svg')!;
    vi.spyOn(svg, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 800,
      bottom: 490,
      width: 800,
      height: 490,
      toJSON: () => ({}),
    } as DOMRect);
    const viewport = (fixture.nativeElement as HTMLElement).querySelector(
      '.production-tree__viewport',
    ) as HTMLElement;
    const capture = vi.fn();
    const release = vi.fn();
    let hasCapture = true;
    Object.defineProperties(viewport, {
      setPointerCapture: { value: capture },
      releasePointerCapture: { value: release },
      hasPointerCapture: { value: () => hasCapture },
    });

    component.onPointerDown({
      button: 0,
      pointerId: 7,
      clientX: 100,
      clientY: 100,
      target: viewport,
      currentTarget: viewport,
    } as unknown as PointerEvent);
    component.onPointerMove({
      pointerId: 7,
      clientX: 140,
      clientY: 125,
    } as PointerEvent);

    expect(capture).toHaveBeenCalledWith(7);
    expect(updates[0]).toEqual({ zoom: 1, panX: 80, panY: 50 });
    expect(svg.classList.contains('is-panning')).toBe(true);

    component.onPointerUp({
      pointerId: 7,
      currentTarget: viewport,
    } as unknown as PointerEvent);

    expect(release).toHaveBeenCalledWith(7);
    expect(svg.classList.contains('is-panning')).toBe(false);

    hasCapture = false;
    component.onPointerDown({
      button: 0,
      pointerId: 8,
      clientX: 100,
      clientY: 100,
      target: viewport,
      currentTarget: viewport,
    } as unknown as PointerEvent);
    component.onPointerUp({
      pointerId: 8,
      currentTarget: viewport,
    } as unknown as PointerEvent);
    expect(release).toHaveBeenCalledTimes(1);
  });

  it('ignores non-primary pointer starts and pointer events without an active pan', () => {
    const updates: DiagramViewport[] = [];
    component.viewportChanged.subscribe((viewport) => updates.push(viewport));
    const viewport = (fixture.nativeElement as HTMLElement).querySelector(
      '.production-tree__viewport',
    ) as HTMLElement;

    component.onPointerDown({
      button: 2,
      pointerId: 9,
      clientX: 100,
      clientY: 100,
      target: viewport,
      currentTarget: viewport,
    } as unknown as PointerEvent);
    component.onPointerMove({
      pointerId: 9,
      clientX: 150,
      clientY: 150,
    } as PointerEvent);
    component.onPointerUp({
      pointerId: 9,
      currentTarget: viewport,
    } as unknown as PointerEvent);

    expect(updates).toEqual([]);
    expect(
      (fixture.nativeElement as HTMLElement)
        .querySelector('svg')
        ?.classList.contains('is-panning'),
    ).toBe(false);
  });
});

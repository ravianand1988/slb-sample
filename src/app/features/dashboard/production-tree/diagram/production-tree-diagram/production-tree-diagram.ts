import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  output,
  ViewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { InstrumentSymbol } from '../../equipment-symbols/instrument-symbol/instrument-symbol';
import { ProcessEquipmentSymbol } from '../../equipment-symbols/process-equipment-symbol/process-equipment-symbol';
import { ValveSymbol } from '../../equipment-symbols/valve-symbol/valve-symbol';
import type {
  DiagramPoint,
  DiagramViewport,
  EquipmentId,
  EquipmentPort,
  PipelineEndpoint,
  PipelineConnection,
  ProductionTreeDiagram as ProductionTreeDiagramModel,
  ProductionTreeEquipment,
} from '../../models';

interface PanStart {
  pointerId: number;
  clientX: number;
  clientY: number;
  panX: number;
  panY: number;
}

@Component({
  selector: 'app-production-tree-diagram',
  templateUrl: './production-tree-diagram.html',
  styleUrl: './production-tree-diagram.scss',
  imports: [
    InstrumentSymbol,
    MatButtonModule,
    ProcessEquipmentSymbol,
    ValveSymbol,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductionTreeDiagramView {
  readonly diagram = input.required<ProductionTreeDiagramModel>();
  readonly selectedEquipmentId = input<EquipmentId | null>(null);
  readonly viewport = input<DiagramViewport>({ zoom: 1, panX: 0, panY: 0 });
  readonly equipmentSelected = output<EquipmentId>();
  readonly viewportChanged = output<DiagramViewport>();
  @ViewChild('diagramSvg') private svgRef!: ElementRef<SVGSVGElement>;
  private panStart: PanStart | null = null;

  readonly viewBox = computed(() => {
    const { width, height } = this.diagram().coordinateSpace;
    return `0 0 ${width} ${height}`;
  });

  readonly viewportTransform = computed(() => {
    const { zoom, panX, panY } = this.viewport();
    return `translate(${panX} ${panY}) scale(${zoom})`;
  });

  readonly zoomLabel = computed(
    () => `${Math.round(this.viewport().zoom * 100)}%`,
  );

  readonly renderedConnections = computed(() => {
    const diagram = this.diagram();
    const equipmentById = new Map(
      diagram.equipment.map((item) => [item.id, item]),
    );
    const junctionsById = new Map(
      (diagram.junctions ?? []).map((item) => [item.id, item]),
    );

    return diagram.connections.flatMap((connection) => {
      const from = this.getEndpointPosition(
        connection.from,
        equipmentById,
        junctionsById,
      );
      const to = this.getEndpointPosition(
        connection.to,
        equipmentById,
        junctionsById,
      );
      if (!from || !to) {
        return [];
      }

      const points = [from, ...(connection.points ?? []), to];

      return [
        {
          id: connection.id,
          path: this.toPath(points),
          color: connection.color ?? this.getMediumColor(connection.medium),
          label: connection.label ?? connection.medium ?? 'Pipeline connection',
        },
      ];
    });
  });

  private getEndpointPosition(
    endpoint: PipelineEndpoint,
    equipmentById: Map<EquipmentId, ProductionTreeEquipment>,
    junctionsById: Map<string, { position: DiagramPoint }>,
  ): DiagramPoint | null {
    if ('point' in endpoint) {
      return endpoint.point;
    }
    if ('junctionId' in endpoint) {
      return junctionsById.get(endpoint.junctionId)?.position ?? null;
    }
    const equipment = equipmentById.get(endpoint.equipmentId);
    return equipment ? this.getPortPosition(equipment, endpoint.port) : null;
  }

  equipmentTransform(
    equipment: ProductionTreeEquipment,
    symbolWidth: number,
    symbolHeight: number,
  ): string {
    const scaleX = equipment.size.width / symbolWidth;
    const scaleY = equipment.size.height / symbolHeight;
    const { x, y } = equipment.position;
    return `translate(${x} ${y}) rotate(${equipment.rotation ?? 0}) scale(${scaleX} ${scaleY}) translate(${-symbolWidth / 2} ${-symbolHeight / 2})`;
  }

  selectEquipment(equipmentId: EquipmentId): void {
    this.equipmentSelected.emit(equipmentId);
  }

  zoomIn(): void {
    this.zoomAtCenter(1.2);
  }

  zoomOut(): void {
    this.zoomAtCenter(1 / 1.2);
  }

  resetViewport(): void {
    this.viewportChanged.emit({ zoom: 1, panX: 0, panY: 0 });
  }

  onWheel(event: WheelEvent): void {
    event.preventDefault();
    const svg = this.svgRef.nativeElement;
    const bounds = svg.getBoundingClientRect();
    const { width, height } = this.diagram().coordinateSpace;
    const anchor = {
      x: ((event.clientX - bounds.left) / bounds.width) * width,
      y: ((event.clientY - bounds.top) / bounds.height) * height,
    };
    this.zoomAt(event.deltaY < 0 ? 1.1 : 1 / 1.1, anchor);
  }

  onPointerDown(event: PointerEvent): void {
    if (event.button !== 0 || this.isEquipmentTarget(event.target)) {
      return;
    }

    const svg = this.svgRef.nativeElement;
    this.panStart = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
      panX: this.viewport().panX,
      panY: this.viewport().panY,
    };
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    svg.classList.add('is-panning');
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.panStart || this.panStart.pointerId !== event.pointerId) {
      return;
    }

    const svg = this.svgRef.nativeElement;
    const bounds = svg.getBoundingClientRect();
    const { width, height } = this.diagram().coordinateSpace;
    this.viewportChanged.emit({
      ...this.viewport(),
      panX:
        this.panStart.panX +
        ((event.clientX - this.panStart.clientX) / bounds.width) * width,
      panY:
        this.panStart.panY +
        ((event.clientY - this.panStart.clientY) / bounds.height) * height,
    });
  }

  onPointerUp(event: PointerEvent): void {
    if (!this.panStart || this.panStart.pointerId !== event.pointerId) {
      return;
    }
    const svg = this.svgRef.nativeElement;
    this.panStart = null;
    svg.classList.remove('is-panning');
    const target = event.currentTarget as HTMLElement;
    if (target.hasPointerCapture(event.pointerId)) {
      target.releasePointerCapture(event.pointerId);
    }
  }

  private zoomAtCenter(factor: number): void {
    const { width, height } = this.diagram().coordinateSpace;
    this.zoomAt(factor, { x: width / 2, y: height / 2 });
  }

  private zoomAt(factor: number, anchor: DiagramPoint): void {
    const current = this.viewport();
    const zoom = Math.min(4, Math.max(0.4, current.zoom * factor));
    const ratio = zoom / current.zoom;
    this.viewportChanged.emit({
      zoom,
      panX: anchor.x - (anchor.x - current.panX) * ratio,
      panY: anchor.y - (anchor.y - current.panY) * ratio,
    });
  }

  private isEquipmentTarget(target: EventTarget | null): boolean {
    return (
      target instanceof Element &&
      target.closest(
        '[app-process-equipment-symbol], [app-valve-symbol], [app-instrument-symbol]',
      ) !== null
    );
  }

  private getPortPosition(
    equipment: ProductionTreeEquipment,
    port: EquipmentPort,
  ): DiagramPoint {
    const halfWidth = equipment.size.width / 2;
    const halfHeight = equipment.size.height / 2;
    const localPoint: DiagramPoint = {
      north: { x: 0, y: -halfHeight },
      east: { x: halfWidth, y: 0 },
      south: { x: 0, y: halfHeight },
      west: { x: -halfWidth, y: 0 },
      center: { x: 0, y: 0 },
    }[port];

    const radians = ((equipment.rotation ?? 0) * Math.PI) / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);

    return {
      x: equipment.position.x + localPoint.x * cos - localPoint.y * sin,
      y: equipment.position.y + localPoint.x * sin + localPoint.y * cos,
    };
  }

  private toPath(points: DiagramPoint[]): string {
    return points
      .map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`)
      .join(' ');
  }

  private getMediumColor(medium: PipelineConnection['medium']): string {
    switch (medium) {
      case 'production':
        return '#d97706';
      case 'injection':
        return '#2563eb';
      case 'hydraulic':
        return '#64748b';
      case 'chemical':
        return '#0f766e';
      case 'electrical':
        return '#ca8a04';
      default:
        return '#475569';
    }
  }
}

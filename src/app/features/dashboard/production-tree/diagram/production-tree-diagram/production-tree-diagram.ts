import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { InstrumentSymbol } from '../../equipment-symbols/instrument-symbol/instrument-symbol';
import { ProcessEquipmentSymbol } from '../../equipment-symbols/process-equipment-symbol/process-equipment-symbol';
import { ValveSymbol } from '../../equipment-symbols/valve-symbol/valve-symbol';
import type {
  DiagramPoint,
  EquipmentPort,
  PipelineConnection,
  ProductionTreeDiagram as ProductionTreeDiagramModel,
  ProductionTreeEquipment,
} from '../../models';

interface RenderedConnection {
  id: string;
  path: string;
  color: string;
  label: string;
}

@Component({
  selector: 'app-production-tree-diagram',
  templateUrl: './production-tree-diagram.html',
  styleUrl: './production-tree-diagram.scss',
  imports: [InstrumentSymbol, ProcessEquipmentSymbol, ValveSymbol],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductionTreeDiagramView {
  readonly diagram = input.required<ProductionTreeDiagramModel>();

  readonly viewBox = computed(() => {
    const { width, height } = this.diagram().coordinateSpace;
    return `0 0 ${width} ${height}`;
  });

  readonly renderedConnections = computed(() => {
    const diagram = this.diagram();
    const equipmentById = new Map(diagram.equipment.map((item) => [item.id, item]));

    return diagram.connections.flatMap((connection) => {
      const fromEquipment = equipmentById.get(connection.from.equipmentId);
      const toEquipment = equipmentById.get(connection.to.equipmentId);
      if (!fromEquipment || !toEquipment) {
        return [];
      }

      const points = [
        this.getPortPosition(fromEquipment, connection.from.port),
        ...(connection.points ?? []),
        this.getPortPosition(toEquipment, connection.to.port),
      ];

      return [{
        id: connection.id,
        path: this.toPath(points),
        color: connection.color ?? this.getMediumColor(connection.medium),
        label: connection.label ?? connection.medium ?? 'Pipeline connection',
      }];
    });
  });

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

  private getPortPosition(equipment: ProductionTreeEquipment, port: EquipmentPort): DiagramPoint {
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

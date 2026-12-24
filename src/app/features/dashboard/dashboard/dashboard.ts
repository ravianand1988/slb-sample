import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  EquipmentDetails,
  ProductionTreeDiagramView,
  ProductionTreeService,
} from '../production-tree';
import {
  EquipmentCommandRequest,
  EquipmentId,
  DiagramViewport,
} from '../production-tree/models';

@Component({
  imports: [EquipmentDetails, ProductionTreeDiagramView],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  private readonly productionTree = inject(ProductionTreeService);

  readonly diagram = this.productionTree.diagram;
  readonly viewport = this.productionTree.viewport;
  readonly selectedEquipmentId = this.productionTree.selectedEquipmentId;
  readonly selectedEquipment = this.productionTree.selectedEquipment;

  selectEquipment(equipmentId: EquipmentId): void {
    this.productionTree.selectEquipment(equipmentId);
  }

  executeCommand(request: EquipmentCommandRequest): void {
    this.productionTree.executeCommand(request);
  }

  setViewport(viewport: DiagramViewport): void {
    this.productionTree.setViewport(viewport);
  }
}

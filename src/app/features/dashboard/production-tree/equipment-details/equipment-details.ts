import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import type { EquipmentCommandRequest, ProductionTreeEquipment } from '../models';

@Component({
  selector: 'app-equipment-details',
  imports: [MatCardModule, MatSlideToggleModule],
  templateUrl: './equipment-details.html',
  styleUrl: './equipment-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EquipmentDetails {
  readonly equipment = input<ProductionTreeEquipment | null>(null);
  readonly commandRequested = output<EquipmentCommandRequest>();

  requestCommand(command: EquipmentCommandRequest['command']): void {
    const equipment = this.equipment();
    if (equipment?.kind === 'valve' && equipment.isControllable) {
      this.commandRequested.emit({ equipmentId: equipment.id, command });
    }
  }
}

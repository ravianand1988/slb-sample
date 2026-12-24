import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import type { EquipmentCommandRequest, ProductionTreeEquipment } from '../models';

@Component({
  selector: 'app-equipment-details',
  imports: [MatButtonModule, MatCardModule],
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

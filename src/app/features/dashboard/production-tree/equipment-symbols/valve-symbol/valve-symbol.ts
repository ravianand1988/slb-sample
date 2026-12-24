import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { EquipmentId, ValveEquipment } from '../../models';

@Component({
  selector: 'app-valve-symbol',
  templateUrl: './valve-symbol.html',
  styleUrl: './valve-symbol.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ValveSymbol {
  readonly valve = input.required<ValveEquipment>();
  readonly selected = input(false);
  readonly equipmentSelected = output<EquipmentId>();

  readonly stateLabel = computed(() => this.valve().state.replaceAll('-', ' '));

  select(): void {
    this.equipmentSelected.emit(this.valve().id);
  }
}

import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { EquipmentId, InstrumentEquipment } from '../../models';

@Component({
  selector: 'app-instrument-symbol',
  templateUrl: './instrument-symbol.html',
  styleUrl: './instrument-symbol.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InstrumentSymbol {
  readonly instrument = input.required<InstrumentEquipment>();
  readonly selected = input(false);
  readonly equipmentSelected = output<EquipmentId>();

  readonly readingText = computed(() => {
    const reading = this.instrument().reading;
    return reading ? `${reading.value} ${reading.unit}` : 'No reading';
  });

  select(): void {
    this.equipmentSelected.emit(this.instrument().id);
  }
}

import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { EquipmentId, InstrumentEquipment } from '../../models';

@Component({
  selector: 'g[app-instrument-symbol]',
  templateUrl: './instrument-symbol.html',
  styleUrl: './instrument-symbol.scss',
  host: {
    '[attr.role]': '"button"',
    '[attr.tabindex]': '0',
    '[attr.aria-label]': 'instrument().tag + ", " + readingText()',
    '[class.instrument-symbol--selected]': 'selected()',
    '(click)': 'select()',
    '(keydown.enter)': 'select()',
    '(keydown.space)': '$event.preventDefault(); select()',
  },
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

import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import type { EquipmentId, ProcessEquipment } from '../../models';

@Component({
  selector: 'g[app-process-equipment-symbol]',
  templateUrl: './process-equipment-symbol.html',
  styleUrl: './process-equipment-symbol.scss',
  host: {
    '[attr.role]': '"button"',
    '[attr.tabindex]': '0',
    '[attr.aria-label]': 'equipment().tag + ", " + equipment().name',
    '[class.process-symbol--selected]': 'selected()',
    '[class.process-symbol--warning]': 'equipment().status === "warning"',
    '[class.process-symbol--fault]': 'equipment().status === "fault"',
    '(click)': 'select()',
    '(keydown.enter)': 'select()',
    '(keydown.space)': '$event.preventDefault(); select()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProcessEquipmentSymbol {
  readonly equipment = input.required<ProcessEquipment>();
  readonly selected = input(false);
  readonly equipmentSelected = output<EquipmentId>();

  select(): void {
    this.equipmentSelected.emit(this.equipment().id);
  }
}

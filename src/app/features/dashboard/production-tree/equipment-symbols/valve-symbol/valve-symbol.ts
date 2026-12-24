import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { EquipmentId, ValveEquipment } from '../../models';

@Component({
  selector: '[app-valve-symbol]',
  standalone: true,
  templateUrl: './valve-symbol.html',
  styleUrl: './valve-symbol.scss',
  host: {
    '[attr.role]': '"button"',
    '[attr.tabindex]': '0',
    '[attr.aria-label]': 'valve().tag + ", " + stateLabel() + " valve"',
    '[class.valve-symbol--selected]': 'selected()',
    '[class.valve-symbol--open]': 'valve().state === "open"',
    '[class.valve-symbol--closed]': 'valve().state === "closed"',
    '[class.valve-symbol--fault]': 'valve().state === "fault"',
    '(click)': 'select()',
    '(keydown.enter)': 'select()',
    '(keydown.space)': '$event.preventDefault(); select()',
  },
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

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
  readonly bodyPath = computed(() =>
    this.valve().state === 'open'
      ? 'M36 17 51 35 36 53zM74 17 59 35 74 53z'
      : 'M36 17 55 35 36 53zM74 17 55 35 74 53z',
  );

  select(): void {
    this.equipmentSelected.emit(this.valve().id);
  }
}

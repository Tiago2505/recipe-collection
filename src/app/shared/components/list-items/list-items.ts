import { Component, input } from '@angular/core';

import { AddPeriodPipe } from '../../../meals/pipes/add-period.pipe';

@Component({
  selector: 'list-items',
  imports: [AddPeriodPipe],
  templateUrl: './list-items.html',
})
export class ListItems {
  listTitle = input<string>('Ïtems');
  listItems = input.required<string[] | undefined>();
}

import { Component, input } from '@angular/core';

@Component({
  selector: 'dialog-modal',
  imports: [],
  templateUrl: './dialog-modal.html',
})
export class DialogModal {
  textButton = input<string>('Check');

  tittleDialog = input.required<string>();
  contentDialog = input.required<string>();
}

import { Component, input, OnInit, output, signal } from '@angular/core';

import type { FromClick } from '../../../meals/interfaces/recipe-isClicked.interface';

@Component({
  selector: 'save-icon',
  imports: [],
  templateUrl: './save-icon.html',
})
export class SaveIcon implements OnInit {
  recipeIsSavedLocalStorageList = input.required<boolean>();

  isSaved = signal<boolean>(false);

  outputSaveClicked = output<FromClick>();

  ngOnInit() {
    this.isSaved.set(this.recipeIsSavedLocalStorageList());
  }

  click() {
    this.toggle();

    this.outputSaveClicked.emit({
      option: 'save',
      isClicked: this.isSaved(),
    });
  }

  toggle() {
    this.isSaved() ? this.isSaved.set(false) : this.isSaved.set(true);
  }
}

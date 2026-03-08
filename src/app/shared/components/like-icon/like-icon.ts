import { Component, input, OnInit, output, signal } from '@angular/core';

import type { FromClick } from '../../../meals/interfaces/recipe-isClicked.interface';

@Component({
  selector: 'like-icon',
  imports: [],
  templateUrl: './like-icon.html',
})
export class LikeIcon implements OnInit {
  recipeIsLocalStorageLikesList = input.required<boolean>();
  isLiked = signal<boolean>(false);

  outputLikeClicked = output<FromClick>();

  ngOnInit(): void {
    this.isLiked.set(this.recipeIsLocalStorageLikesList());
  }

  click() {
    this.toggle();

    this.outputLikeClicked.emit({
      option: 'like',
      isClicked: this.isLiked(),
    });
  }

  toggle() {
    this.isLiked() ? this.isLiked.set(false) : this.isLiked.set(true);

    console.log(this.isLiked());
  }
}

import { Component, input } from '@angular/core';

@Component({
  selector: 'card-3d',
  imports: [],
  templateUrl: './card-3d.html',
})
export class Card3d {
  urlImg = input.required<string>();
}

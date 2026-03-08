import { Component, input } from '@angular/core';

import { Utils } from '../../../Class/utils.class';

@Component({
  selector: 'recipe-ingredients',
  imports: [],
  templateUrl: './recipe-ingredients.html',
})
export class RecipeIngredients {
  ingredients = input.required<(string | null)[]>();
  measures = input.required<(string | null)[]>();
  title = input<string>('Items');

  createUrlImgIngredients(ingredient: string): string {
    return Utils.createUrlImgIngredients(ingredient);
  }
}

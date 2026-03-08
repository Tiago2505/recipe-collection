import { Component, inject, signal } from '@angular/core';

import { FunctionsService } from '../../shared/services/functions.service';

import type { Meal } from '../../interfaces/meal.interface';
import type { RecipeIsClicked } from '../../interfaces/recipe-isClicked.interface';

import { Navbar } from '../../../shared/components/navbar/navbar';
import { GridCards } from '../../shared/components/grid-cards/grid-cards';

@Component({
  selector: 'app-recipes-saved-page',
  imports: [Navbar, GridCards],
  templateUrl: './recipes-saved-page.html',
})
export class RecipesSavedPage {
  functionsService = inject(FunctionsService);

  recipes = signal<Meal[]>(this.functionsService.getListLocalStorage('recipesSavedList'));

  ngOnInit(): void {
    this.functionsService.uploadImgMealCounter.set(0);
  }

  toggleRecipeInList(recipeIsClicked: RecipeIsClicked) {
    const { meal, option, isClicked } = recipeIsClicked;

    this.functionsService.toggleRecipeInList(meal, option, isClicked);
  }
}

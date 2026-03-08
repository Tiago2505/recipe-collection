import { Component, inject, OnInit, signal } from '@angular/core';

import { FunctionsService } from '../../shared/services/functions.service';

import type { Meal } from '../../interfaces/meal.interface';
import type { RecipeIsClicked } from '../../interfaces/recipe-isClicked.interface';

import { GridCards } from '../../shared/components/grid-cards/grid-cards';
import { Navbar } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-recipes-liked-page',
  imports: [GridCards, Navbar],
  templateUrl: './recipes-liked-page.html',
})
export class RecipesLikedPage implements OnInit {
  functionsService = inject(FunctionsService);

  recipes = signal<Meal[]>(this.functionsService.getListLocalStorage('recipesLikedList'));

  ngOnInit(): void {
    this.functionsService.uploadImgMealCounter.set(0);
  }

  toggleRecipeInList(recipeIsClicked: RecipeIsClicked) {
    const { meal, option, isClicked } = recipeIsClicked;

    this.functionsService.toggleRecipeInList(meal, option, isClicked);
  }
}

import { Component, ElementRef, inject, input, output, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';

import { FunctionsService } from '../../services/functions.service';

import type { Meal } from '../../../interfaces/meal.interface';
import type { RecipeIsClicked } from '../../../interfaces/recipe-isClicked.interface';

import { IsLoading } from '../../../../shared/components/isLoading/isLoading';
import { Card } from './card-meal/card-meal';

@Component({
  selector: 'grid-cards',
  imports: [IsLoading, Card],
  templateUrl: './grid-cards.html',
})
export class GridCards {
  router = inject(Router);
  functionsService = inject(FunctionsService);

  elementsArray = input.required<Meal[]>();
  url = input.required<string>();
  fromRecipes = input.required<boolean>();
  textButton = input<string>('Check');

  outputMealClicked = output<RecipeIsClicked>();

  imgsAreReady = signal<boolean>(false);

  shareMealClickedToRecipesPage(recipeIsClicked: RecipeIsClicked) {
    const { meal, option, isClicked } = recipeIsClicked;

    this.outputMealClicked.emit({
      meal: meal,
      option: option,
      isClicked: isClicked,
    });
  }

  recipeIsLocalStorageList(recipeId: string, option: string): boolean {
    if (option === 'like') {
      return this.functionsService.recipeExistsInLocalStorageList(recipeId, 'recipesLikedList');
    } else {
      return this.functionsService.recipeExistsInLocalStorageList(recipeId, 'recipesSavedList');
    }
  }
}

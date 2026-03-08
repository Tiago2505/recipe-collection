import { Component, inject, input, output, signal } from '@angular/core';

import { FunctionsService } from '../../../services/functions.service';

import type { Meal } from '../../../../interfaces/meal.interface';
import type { FromClick, RecipeIsClicked } from '../../../../interfaces/recipe-isClicked.interface';


import { DialogModal } from '../dialog-modal/dialog-modal';
import { SaveIcon } from "../../../../../shared/components/save-icon/save-icon";
import { LikeIcon } from "../../../../../shared/components/like-icon/like-icon";

@Component({
  selector: 'card-meal',
  imports: [DialogModal, LikeIcon, SaveIcon],
  templateUrl: './card-meal.html',
})
export class Card {
  functionsService = inject(FunctionsService);

  meal = input.required<Meal>();
  fromRecipes = input.required<boolean>();
  url = input.required<string>();
  textButton = input<string>('Check');

  totalImgsResource = input.required<number>();
  recipeIsLiked = input.required<boolean>();
  recipeIsSaved = input.required<boolean>();

  outputImgsAreReady = output<boolean>();
  outputMealClicked = output<RecipeIsClicked>();

  uploadImgs(){
    this.functionsService.uploadImgMealCounter.update(value => value + 1);

    if(this.functionsService.uploadImgMealCounter() === this.totalImgsResource()){

      this.outputImgsAreReady.emit(true);

    }
  }

  shareRecipeClickedToGridCardsComponent(fromClick: FromClick){

    const {option, isClicked} = fromClick

    this.outputMealClicked.emit({
      meal: this.meal(),
      option: option,
      isClicked: isClicked
    })
  }
}

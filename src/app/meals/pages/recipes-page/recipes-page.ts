import {
  AfterViewInit,
  Component,
  effect,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';

import { MealsService } from '../../services/meals.service';
import { FunctionsService } from '../../shared/services/functions.service';

import type { RecipeIsClicked } from '../../interfaces/recipe-isClicked.interface';

import { Navbar } from '../../../shared/components/navbar/navbar';
import { Error } from '../../../shared/components/error/error';
import { GridCards } from '../../shared/components/grid-cards/grid-cards';
import { UpIcon } from '../../../shared/components/up-icon/up-icon';

@Component({
  selector: 'app-recipes',
  imports: [Navbar, GridCards, Error, UpIcon],
  templateUrl: './recipes-page.html',
})
export class RecipesPage implements AfterViewInit, OnInit {
  route = inject(ActivatedRoute);
  functionsService = inject(FunctionsService);
  mealService = inject(MealsService);

  divElementRef = viewChild<ElementRef<HTMLDivElement>>('divElement');

  ngOnInit() {
    this.functionsService.uploadImgMealCounter.set(0);

    this.functionsService.scrollIsReady.set(false);
  }

  ngAfterViewInit() {
    const divElement = this.divElementRef()?.nativeElement;

    if (!divElement) return;

    setTimeout(() => {
      divElement.scrollTo({
        top: this.functionsService.scrollRecipes(),

        behavior: 'smooth',
      });

      this.functionsService.scrollIsReady.set(true);
    }, 500);
  }

  categoryParams = this.route.snapshot.queryParamMap.get('search');

  categorySignal = signal(this.categoryParams);

  recipesResource = rxResource({
    params: () => ({ buscar: this.categorySignal() }),
    stream: ({ params }) => {
      if (!params.buscar) return of([]);

      return this.mealService.categoriesRecipes(params.buscar);
    },
  });

  scroll() {
    const divElement = this.divElementRef()?.nativeElement;

    if (!divElement) return;

    const scroll = divElement.scrollTop;
    const halfScreen = divElement.scrollHeight / 2;

    this.functionsService.toggleIconHidden(halfScreen, scroll);

    this.functionsService.scrollRecipes.set(scroll);
  }

  toggleRecipeInList(recipeIsClicked: RecipeIsClicked) {
    const { meal, option, isClicked } = recipeIsClicked;

    this.functionsService.toggleRecipeInList(meal, option, isClicked);
  }
}

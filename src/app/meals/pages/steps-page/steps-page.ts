import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';

import { MealsService } from '../../services/meals.service';
import { FunctionsService } from '../../shared/services/functions.service';

import type { Steps } from '../../interfaces/stepsRecipe.interface';

import { Utils } from '../../Class/utils.class';

import { Navbar } from '../../../shared/components/navbar/navbar';
import { Card3d } from '../../../shared/components/card-3d/card-3d';
import { VideoIframe } from '../../../shared/components/video-iframe/video-iframe';
import { RecipeStats } from '../../shared/components/recipe-stats/recipe-stats';
import { RecipeIngredients } from '../../shared/components/recipe-ingredients/recipe-ingredients';
import { Error } from '../../../shared/components/error/error';
import { IsLoading } from '../../../shared/components/isLoading/isLoading';
import { ListItems } from '../../../shared/components/list-items/list-items';

@Component({
  selector: 'app-steps',
  imports: [
    Navbar,
    RouterModule,
    Card3d,
    VideoIframe,
    RecipeStats,
    RecipeIngredients,
    Error,
    IsLoading,
    ListItems,
  ],
  templateUrl: './steps-page.html',
})
export class StepsPage implements OnInit {
  route = inject(ActivatedRoute);
  mealsService = inject(MealsService);
  functionsService = inject(FunctionsService);

  recipe = this.route.snapshot.queryParamMap.get('search');

  recipeSignal = signal(this.recipe);

  recipeInformation = computed<Steps>(() => this.stepsResource.value()![0]);

  ngOnInit(): void {
    this.functionsService.uploadImgMealCounter.set(0);
  }

  stepsResource = rxResource({
    params: () => ({ search: this.recipeSignal() }),
    stream: ({ params }) => {
      if (!params.search) return of([]);

      return this.mealsService.stepsRecipe(params.search);
    },
  });

  urlImg(sentence: string): string {
    return Utils.createUrlImgIngredients(sentence);
  }

  instructionsNoEmpty(): string[] | undefined {
    return Utils.instructionsNoEmpty(this.stepsResource);
  }
}

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, tap, throwError, of } from 'rxjs';

import { MealsMapper } from '../mapper/meals.mapper';
import { environment } from '../../../environments/environment.development';

import type { Meal } from '../interfaces/meal.interface';
import type { MealsCategoriesResponse } from '../interfaces/mealsCategoriesResponse.interface';
import type { RecipesResponse } from '../interfaces/recipesResponse.interface';
import type { Steps } from '../interfaces/stepsRecipe.interface';
import type { stepsResponse } from '../interfaces/stepsRecipeResponse.interface';

@Injectable({ providedIn: 'root' })
export class MealsService {
  private http = inject(HttpClient);

  mealsCategories(): Observable<Meal[]> {
    return this.http.get<MealsCategoriesResponse>(`${environment.MEALS_URL}/categories.php`).pipe(
      map((response) =>
        MealsMapper.mealsCategoriesresponseToMealsCategoriesArray(response.categories),
      ),
      catchError((error) => {
        return throwError(() => new Error(`Error al obtener las categorias ${error}`));
      }),
    );
  }

  categoriesRecipes(category: string): Observable<Meal[]> {
    return this.http
      .get<RecipesResponse>(`${environment.MEALS_URL}/filter.php`, {
        params: {
          c: category,
        },
      })
      .pipe(
        map((response) => MealsMapper.recipesResponseToRecipesArray(response.meals)),
        catchError((error) => {
          return throwError(() => `Se ha producio un error al obtener las recetas ${error}`);
        }),
      );
  }

  stepsRecipe(recipeId: string): Observable<Steps[]> {
    if (localStorage.getItem(recipeId)) {
      return of(JSON.parse(localStorage.getItem(recipeId)!));
    }
    return this.http
      .get<stepsResponse>(`${environment.MEALS_URL}/lookup.php`, {
        params: {
          i: recipeId,
        },
      })
      .pipe(
        map((response) => MealsMapper.StepsRecipesResponseToStepsRecipesArray(response.meals)),
        tap((response) => localStorage.setItem(recipeId, JSON.stringify(response))),
        catchError((error) => {
          return throwError(
            () => `Ha ocurrido un error al obtener las instrucciones de la receta ${error}`,
          );
        }),
      );
  }
}

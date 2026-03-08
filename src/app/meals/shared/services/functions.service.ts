import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

import type { Meal } from '../../interfaces/meal.interface';

@Injectable({ providedIn: 'root' })
export class FunctionsService {
  private route = inject(Router);

  scrollCategories = signal<number>(0);
  scrollRecipes = signal<number>(0);
  hideIcon = signal<boolean>(true);
  uploadImgMealCounter = signal<number>(0);
  scrollIsReady = signal<boolean>(false);

  recipesLikedList = signal<Meal[]>([]);
  recipesSavedList = signal<Meal[]>([]);

  passQueryParamsTo(item: Meal, route: string, fromRecipes: boolean): void {
    let queryParam;

    if (fromRecipes) {
      queryParam = item.id;
    } else {
      queryParam = item.name;
    }

    this.route.navigate([route], {
      queryParams: { search: queryParam },
    });
  }

  toggleIconHidden(halfScreen: number, scrollTop: number): void {
    scrollTop += 600;

    if (scrollTop >= halfScreen) {
      this.hideIcon.set(false);
    } else {
      this.hideIcon.set(true);
    }
  }

  recipeExistsInLocalStorageList(recipeId: string, localStorageItemKey: string): boolean {
    const recipesListLocalStorage = localStorage.getItem(localStorageItemKey);

    if (!recipesListLocalStorage) return false;

    const recipesList = JSON.parse(recipesListLocalStorage);

    for (const recipe of recipesList) {
      if (recipe.id === recipeId) {
        return true;
      }
    }

    return false;
  }

  removeRecipeFromList(list: Meal[], recipeId: string): Meal[] {
    const newList = signal<Meal[]>([]);

    for (const recipe of list) {
      if (recipe.id !== recipeId) {
        newList.update((recipes) => [...recipes, recipe]);
      }
    }

    return newList();
  }

  getListLocalStorage(listName: string): Meal[] {
    if (!listName || listName === '') return [];

    const list = localStorage.getItem(listName);

    if (!list) return [];

    return JSON.parse(list);
  }

  addToLocalStorage(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  updateList(recipe: Meal, listName: string): void {
    if (!recipe) return;

    if (!listName || listName === '') return;

    if (listName === 'recipesLikedList') {
      if (!this.recipeExistsInLocalStorageList(recipe.id, listName)) {
        this.recipesLikedList.update((recipes) => [...recipes, recipe]);

        this.addToLocalStorage(listName, JSON.stringify(this.recipesLikedList()));
      }
    } else if (listName === 'recipesSavedList') {
      if (!this.recipeExistsInLocalStorageList(recipe.id, listName)) {
        this.recipesSavedList.update((recipes) => [...recipes, recipe]);

        this.addToLocalStorage(listName, JSON.stringify(this.recipesSavedList()));
      }
    }
  }

  toggleRecipeInList(_recipe: Meal, option: string, isClicked: boolean): void {
    if (!option || option === '') return;

    if (option === 'like') {
      this.recipesLikedList.set(this.getListLocalStorage('recipesLikedList'));

      if (isClicked) {
        this.updateList(_recipe, 'recipesLikedList');
      } else {
        const newList = signal<Meal[]>(
          this.removeRecipeFromList(this.recipesLikedList(), _recipe.id),
        );

        this.addToLocalStorage('recipesLikedList', JSON.stringify(newList()));
      }
    } else if (option === 'save') {
      this.recipesSavedList.set(this.getListLocalStorage('recipesSavedList'));

      if (isClicked) {
        this.updateList(_recipe, 'recipesSavedList');
      } else {
        const newList = signal<Meal[]>(
          this.removeRecipeFromList(this.recipesSavedList(), _recipe.id),
        );

        this.addToLocalStorage('recipesSavedList', JSON.stringify(newList()));
      }
    }
  }
}

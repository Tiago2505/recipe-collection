import type { Meal } from '../interfaces/meal.interface';
import type { MealsCategoryResponse } from '../interfaces/mealsCategoriesResponse.interface';
import type { MealRecipeResponse } from '../interfaces/recipesResponse.interface';
import type { Steps } from '../interfaces/stepsRecipe.interface';
import type { StepsRecipeResponse } from '../interfaces/stepsRecipeResponse.interface';

export class MealsMapper {
  static mealsCategoriesresponseToMealsCategories(
    mealsCategoriesResponse: MealsCategoryResponse,
  ): Meal {
    return {
      id: mealsCategoriesResponse.idCategory,
      name: mealsCategoriesResponse.strCategory,
      img: mealsCategoriesResponse.strCategoryThumb,
      description: mealsCategoriesResponse.strCategoryDescription,
    };
  }

  static mealsCategoriesresponseToMealsCategoriesArray(
    mealsCategoriesResponse: MealsCategoryResponse[],
  ): Meal[] {
    return mealsCategoriesResponse.map(this.mealsCategoriesresponseToMealsCategories);
  }

  static recipesResponseToRecipes(recipesResponse: MealRecipeResponse): Meal {
    return {
      id: recipesResponse.idMeal,
      name: recipesResponse.strMeal,
      img: recipesResponse.strMealThumb,
      description: '',
    };
  }

  static recipesResponseToRecipesArray(recipesResponse: MealRecipeResponse[]): Meal[] {
    return recipesResponse.map(this.recipesResponseToRecipes);
  }

  static StepsRecipesResponseToStepsRecipes(stepsResponse: StepsRecipeResponse): Steps {
    return {
      id: stepsResponse.idMeal,
      name: stepsResponse.strMeal,
      category: stepsResponse.strCategory,
      country: stepsResponse.strArea,
      instructions: stepsResponse.strInstructions,
      img: stepsResponse.strMealThumb,
      video: stepsResponse.strYoutube,
      ingredients: [
        stepsResponse.strIngredient1,
        stepsResponse.strIngredient2,
        stepsResponse.strIngredient3,
        stepsResponse.strIngredient4,
        stepsResponse.strIngredient5,
        stepsResponse.strIngredient6,
        stepsResponse.strIngredient7,
        stepsResponse.strIngredient8,
        stepsResponse.strIngredient9,
        stepsResponse.strIngredient10,
        stepsResponse.strIngredient11,
        stepsResponse.strIngredient12,
        stepsResponse.strIngredient13,
        stepsResponse.strIngredient14,
        stepsResponse.strIngredient15,
        stepsResponse.strIngredient16,
        stepsResponse.strIngredient17,
        stepsResponse.strIngredient18,
        stepsResponse.strIngredient19,
        stepsResponse.strIngredient20,
      ],

      measures: [
        stepsResponse.strMeasure1,
        stepsResponse.strMeasure2,
        stepsResponse.strMeasure3,
        stepsResponse.strMeasure4,
        stepsResponse.strMeasure5,
        stepsResponse.strMeasure6,
        stepsResponse.strMeasure7,
        stepsResponse.strMeasure8,
        stepsResponse.strMeasure9,
        stepsResponse.strMeasure10,
        stepsResponse.strMeasure11,
        stepsResponse.strMeasure12,
        stepsResponse.strMeasure13,
        stepsResponse.strMeasure14,
        stepsResponse.strMeasure15,
        stepsResponse.strMeasure16,
        stepsResponse.strMeasure17,
        stepsResponse.strMeasure18,
        stepsResponse.strMeasure19,
        stepsResponse.strMeasure20,
      ],
    };
  }

  static StepsRecipesResponseToStepsRecipesArray(stepsResponse: StepsRecipeResponse[]): Steps[] {
    return stepsResponse.map(this.StepsRecipesResponseToStepsRecipes);
  }
}

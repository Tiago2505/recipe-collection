export interface RecipesResponse {
  meals: MealRecipeResponse[];
}

export interface MealRecipeResponse {
  strMeal:      string;
  strMealThumb: string;
  idMeal:       string;
}

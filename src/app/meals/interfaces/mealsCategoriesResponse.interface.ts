export interface MealsCategoriesResponse {
  categories: MealsCategoryResponse[];
}

export interface MealsCategoryResponse {
  idCategory:             string;
  strCategory:            string;
  strCategoryThumb:       string;
  strCategoryDescription: string;
}



import { Meal } from "./meal.interface";

export interface FromClick{
  option: string,
  isClicked: boolean
}

export interface RecipeIsClicked{
  meal: Meal,
  option: string,
  isClicked: boolean
}

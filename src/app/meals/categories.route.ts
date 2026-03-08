import { Routes } from '@angular/router';

export const CategoriesRoutes: Routes = [

  {
    path: "",
    loadComponent: () => import("./pages/categories-page/categories-page").then(c => c.CategoriesPage),

  },

  {
    path: "recipes",
    loadComponent: () => import("./pages/recipes-page/recipes-page").then(c => c.RecipesPage),
  },

  {
    path: "recipes/steps",
    loadComponent: () => import("./pages/steps-page/steps-page").then(c => c.StepsPage),
  },

  {
    path: "recipes/liked",
    loadComponent: ()=> import("./pages/recipes-liked-page/recipes-liked-page").then(c => c.RecipesLikedPage)
  },

  {
    path: "recipes/saved",
    loadComponent: ()=> import("./pages/recipes-saved-page/recipes-saved-page").then(c => c.RecipesSavedPage)
  },

  {
    path: "**",
    redirectTo: ""
  },

]

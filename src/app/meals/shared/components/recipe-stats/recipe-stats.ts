import { Component, input } from '@angular/core';

@Component({
  selector: 'recipe-stats',
  imports: [],
  templateUrl: './recipe-stats.html',
})
export class RecipeStats {

  country = input.required<string>();
  category = input.required<string>();

 }

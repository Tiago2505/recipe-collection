import { AfterViewInit, Component, ElementRef, inject, OnInit, viewChild } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';

import { MealsService } from '../../services/meals.service';
import { FunctionsService } from '../../shared/services/functions.service';

import { Navbar } from '../../../shared/components/navbar/navbar';
import { Error } from '../../../shared/components/error/error';
import { GridCards } from '../../shared/components/grid-cards/grid-cards';
import { UpIcon } from '../../../shared/components/up-icon/up-icon';

@Component({
  selector: 'categories-page',
  imports: [Navbar, GridCards, Error, UpIcon],
  templateUrl: './categories-page.html',
})
export class CategoriesPage implements AfterViewInit, OnInit {
  mealsService = inject(MealsService);
  functionsService = inject(FunctionsService);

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
        top: this.functionsService.scrollCategories(),

        behavior: 'smooth',
      });

      this.functionsService.scrollIsReady.set(true);
    }, 500);
  }

  categoriesSource = rxResource({
    stream: () => this.mealsService.mealsCategories(),
  });

  scroll() {
    const divElement = this.divElementRef()?.nativeElement;

    if (!divElement) return;

    const scroll = divElement.scrollTop;
    const halfScreen = divElement.scrollHeight / 2;

    this.functionsService.toggleIconHidden(halfScreen, scroll);

    this.functionsService.scrollCategories.set(scroll);
  }
}

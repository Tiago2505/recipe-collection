import { Component, ElementRef, inject, input } from '@angular/core';

import { FunctionsService } from '../../../meals/shared/services/functions.service';

@Component({
  selector: 'up-icon',
  imports: [],
  templateUrl: './up-icon.html',
})
export class UpIcon {
  functionsService = inject(FunctionsService);
  divContainerRef = input.required<ElementRef<HTMLDivElement> | undefined>();
  fromPage = input.required<string>();

  clickUp() {
    const divElement = this.divContainerRef()?.nativeElement;

    if (!divElement || !this.fromPage()) return;

    divElement.scrollTo({
      top: 0,

      behavior: 'smooth',
    });

    if (this.fromPage() === 'categories') this.functionsService.scrollCategories.set(0);
    else this.functionsService.scrollRecipes.set(0);
  }
}

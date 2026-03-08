import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import type { Steps } from '../interfaces/stepsRecipe.interface';

import { environment } from '../../../environments/environment.development';
import { ResourceRef } from '@angular/core';

export class Utils {
  static stringToArrayToJoin(sentence: string): string {
    return sentence.split(' ').join('_');
  }

  static createUrlImgIngredients(sentence: string): string {
    return `${environment.MEALS_IMG_INGREDIENTS_URL}/${Utils.stringToArrayToJoin(sentence)}-small.png`;
  }

  static urlChanger(url: string): string {
    return url.includes('watch?v=')
      ? url.replace('watch?v=', 'embed/')
      : url.replace('shorts', 'embed');
  }

  static secureUrl(sentence: string, sanitizer: DomSanitizer): SafeResourceUrl {
    return sanitizer.bypassSecurityTrustResourceUrl(this.urlChanger(sentence));
  }

  static arraySplit(sentence: string): string[] {
    return sentence.trim().split('.');
  }

  static stringIsNotNull(string: string): string | null {
    if (!string) return null;

    return string;
  }

  static instructionsNoEmpty(
    stepsResource: ResourceRef<Steps[] | undefined>,
  ): string[] | undefined {
    if (stepsResource.hasValue()) {
      const instructions = stepsResource.value()[0].instructions;
      const newInstructions: string[] = [];
      for (const instruction of Utils.arraySplit(instructions)) {
        if (instruction) {
          newInstructions.push(instruction);
        }
      }
      return newInstructions;
    }
    return;
  }
}

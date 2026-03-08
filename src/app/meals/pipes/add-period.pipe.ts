import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'period'
})

export class AddPeriodPipe implements PipeTransform {
  transform(sentence: string): string {
    return sentence +".";
  }
}

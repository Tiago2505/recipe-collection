import { Component, input } from '@angular/core';

@Component({
  selector: 'warning',
  imports: [],
  templateUrl: './warning.html',
})
export class Warning {
  message = input.required<string>();
}

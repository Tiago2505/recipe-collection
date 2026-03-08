import { Component, input } from '@angular/core';

@Component({
  selector: 'error',
  imports: [],
  templateUrl: './error.html',
})
export class Error {
  textError = input<string>('Error, no se ha podido realizar la peticion');
}

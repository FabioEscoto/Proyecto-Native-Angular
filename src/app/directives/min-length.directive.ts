import { Directive } from '@angular/core';
import { NG_VALIDATORS, Validator, AbstractControl } from '@angular/forms';

@Directive({
  selector: '[minLength5]',
  providers: [{ provide: NG_VALIDATORS, useExisting: MinLengthDirective, multi: true }]
})
export class MinLengthDirective implements Validator {
  validate(control: AbstractControl) {
    const value = control.value;
    if (!value) return null; // si no hay valor, no validamos
    return value.length >= 5 ? null : { minLength5: true };
  }
}

import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Fonction qui fabrique un validateur : elle reçoit le nombre de places
// restantes, et le validateur renvoyé s'en souvient (closure)
export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null =>
    Number(control.value) > restantes ? { placesDisponibles: { restantes } } : null;
}

import { AbstractControl, ValidationErrors } from '@angular/forms';

// Valide si le champ contient au moins deux mots (prénom et nom)
export function nomComplet(control: AbstractControl): ValidationErrors | null {
  const mots = String(control.value ?? '').trim().split(/\s+/).filter(Boolean);
  return mots.length >= 2 ? null : { nomComplet: true };
}

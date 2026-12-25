import { Pipe, PipeTransform } from '@angular/core';
import { Evenement, placesRestantes } from '../modeles/evenement';

export type CritereTri = 'date-asc' | 'date-desc' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenementsPipe implements PipeTransform {
  transform(liste: readonly Evenement[], critere: CritereTri = 'date-asc'): Evenement[] {
    const copie = [...liste]; // sort() modifierait le tableau reçu
    switch (critere) {
      case 'date-asc':
        return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
      case 'date-desc':
        return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
      case 'places':
        return copie.sort((a, b) => placesRestantes(b) - placesRestantes(a));
    }
  }
}

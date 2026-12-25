import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenementsPipe implements PipeTransform {
  // filter() renvoie un nouveau tableau : celui du service n'est pas modifié
  transform(liste: readonly Evenement[], recherche: string, categorie: Categorie | ''): Evenement[] {
    const q = recherche.trim().toLowerCase();
    return liste
      .filter((e) => e.titre.toLowerCase().includes(q) || e.club.toLowerCase().includes(q))
      .filter((e) => categorie === '' || e.categorie === categorie);
  }
}

import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement, NouvelEvenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  // État privé : les composants ne reçoivent qu'une version en lecture seule
  private _liste = signal<Evenement[]>(EVENEMENTS);
  readonly liste = this._liste.asReadonly();

  // Identifiants des événements mis en favoris
  private _favoris = signal<number[]>([]);
  readonly favoris = this._favoris.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._liste().find((e) => e.id === id);
  }

  ajouter(donnees: NouvelEvenement): Evenement {
    // Les identifiants des événements créés commencent à 1001,
    // pour ne pas se mélanger avec ceux du jeu de données initial
    const id = Math.max(1000, ...this._liste().map((e) => e.id)) + 1;
    const evenement: Evenement = { ...donnees, id, placesReservees: 0 };
    this._liste.update((l) => [...l, evenement]);
    return evenement;
  }

  // nb positif : on réserve des places ; nb négatif : on en libère
  modifierPlaces(id: number, nb: number) {
    this._liste.update((l) =>
      l.map((e) => (e.id === id ? { ...e, placesReservees: e.placesReservees + nb } : e)),
    );
  }

  basculerFavori(id: number) {
    this._favoris.update((l) => (l.includes(id) ? l.filter((f) => f !== id) : [...l, id]));
  }
}

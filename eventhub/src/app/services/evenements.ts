import { Injectable, effect, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement, NouvelEvenement } from '../modeles/evenement';
import { ecrire, lire } from './stockage';

const CLE = 'eventhub-evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  // État privé : les composants ne reçoivent qu'une version en lecture seule
  private _liste = signal<Evenement[]>(this.restaurer());
  readonly liste = this._liste.asReadonly();

  // Identifiants des événements mis en favoris
  private _favoris = signal<number[]>([]);
  readonly favoris = this._favoris.asReadonly();

  constructor() {
    // Sauvegarde automatique à chaque changement de la liste
    effect(() => ecrire(CLE, this._liste()));
  }

  // Jeu de données initial (avec les places réservées sauvegardées) + événements créés
  private restaurer(): Evenement[] {
    // En JSON une date devient du texte : on recrée l'objet Date
    const sauvegarde = lire<Evenement>(CLE).map((e) => ({ ...e, date: new Date(e.date) }));
    const initiaux = EVENEMENTS.map((e) => {
      const sauve = sauvegarde.find((s) => s.id === e.id);
      return sauve ? { ...e, placesReservees: sauve.placesReservees } : e;
    });
    const crees = sauvegarde.filter((e) => e.id > 1000);
    return [...initiaux, ...crees];
  }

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

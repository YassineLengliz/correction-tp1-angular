import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { estTermine, placesRestantes } from '../modeles/evenement';
import { MAX_PLACES, Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';
import { ecrire, lire } from './stockage';

const CLE = 'eventhub-reservations';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private evenements = inject(Evenements);
  private session = inject(Session);

  // Toutes les réservations, tous utilisateurs confondus
  private _liste = signal<Reservation[]>(
    lire<Reservation>(CLE).map((r) => ({ ...r, dateReservation: new Date(r.dateReservation) })),
  );

  // Celles de l'utilisateur connecté : recalculées si la liste ou la session change
  readonly miennes = computed(() => {
    const email = this.session.utilisateur()?.email;
    return this._liste().filter((r) => r.email === email);
  });
  readonly nombre = computed(() => this.miennes().length);

  constructor() {
    // Sauvegarde automatique à chaque changement de la liste
    effect(() => ecrire(CLE, this._liste()));
  }

  aReserve(evenementId: number): boolean {
    return this.miennes().some((r) => r.evenementId === evenementId);
  }

  // Renvoie false si la réservation est refusée
  reserver(evenementId: number, nbPlaces: number, telephone: string): boolean {
    const utilisateur = this.session.utilisateur();
    const evenement = this.evenements.trouver(evenementId);
    if (
      !utilisateur ||
      !evenement ||
      estTermine(evenement) ||
      this.aReserve(evenementId) ||
      nbPlaces < 1 ||
      nbPlaces > MAX_PLACES ||
      nbPlaces > placesRestantes(evenement)
    ) {
      return false;
    }

    const reservation: Reservation = {
      id: Math.max(0, ...this._liste().map((r) => r.id)) + 1,
      evenementId,
      email: utilisateur.email,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };
    this._liste.update((l) => [...l, reservation]);
    this.evenements.modifierPlaces(evenementId, nbPlaces);
    return true;
  }

  annuler(id: number) {
    // On cherche dans « miennes » : impossible d'annuler la réservation d'un autre
    const reservation = this.miennes().find((r) => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update((l) => l.filter((r) => r.id !== id));
    this.evenements.modifierPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
}

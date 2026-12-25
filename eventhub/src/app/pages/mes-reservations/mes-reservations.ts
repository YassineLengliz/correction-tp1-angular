import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  private evenements = inject(Evenements);
  reservations = inject(Reservations);

  // Chaque réservation complétée par son événement (pour le titre et la date)
  lignes = computed(() =>
    this.reservations
      .miennes()
      .map((r) => ({ ...r, evenement: this.evenements.trouver(r.evenementId) })),
  );
}

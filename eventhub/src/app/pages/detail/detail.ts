import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EvenementsRecommandes } from '../../composants/evenements-recommandes/evenements-recommandes';
import { estTermine, placesRestantes } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-detail',
  imports: [BadgeCategorie, DatePipe, EtatPlacesPipe, EvenementsRecommandes, RouterLink],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private evenements = inject(Evenements);
  reservations = inject(Reservations);

  id = input.required<string>(); // reçoit le :id de l'URL (une chaîne)

  evenement = computed(() => this.evenements.trouver(Number(this.id())));
  termine = computed(() => {
    const e = this.evenement();
    return e ? estTermine(e) : false;
  });
  restantes = computed(() => {
    const e = this.evenement();
    return e ? placesRestantes(e) : 0;
  });
  remplissage = computed(() => {
    const e = this.evenement();
    return e ? Math.round((e.placesReservees / e.capacite) * 100) : 0;
  });
}

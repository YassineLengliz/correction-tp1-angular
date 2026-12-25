import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement, estTermine, placesRestantes } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-evenements-recommandes',
  imports: [DatePipe, RouterLink],
  templateUrl: './evenements-recommandes.html',
  styleUrl: './evenements-recommandes.css',
})
export class EvenementsRecommandes {
  private evenements = inject(Evenements);

  evenement = input.required<Evenement>();

  // Trois événements au plus, encore ouverts, de la même catégorie ou du même club
  recommandes = computed(() => {
    const actuel = this.evenement();
    return this.evenements
      .liste()
      .filter((e) => e.id !== actuel.id && !estTermine(e) && placesRestantes(e) > 0)
      .filter((e) => e.categorie === actuel.categorie || e.club === actuel.club)
      .slice(0, 3);
  });
}

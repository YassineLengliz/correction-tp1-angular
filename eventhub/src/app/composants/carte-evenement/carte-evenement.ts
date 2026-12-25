import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement, estTermine } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  imports: [BadgeCategorie, DatePipe, RouterLink],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  evenement = input.required<Evenement>();
  estFavori = input(false);

  // La carte ne gère pas les favoris elle-même : elle prévient son parent
  favori = output<Evenement>();

  termine = computed(() => estTermine(this.evenement()));
}

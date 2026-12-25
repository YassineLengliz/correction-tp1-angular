import { Component } from '@angular/core';
import { DetailCours } from './composants/detail-cours/detail-cours';
import { EnTete } from './composants/en-tete/en-tete';
import { Cours, ListeCours } from './composants/liste-cours/liste-cours';
import { PiedPage } from './composants/pied-page/pied-page';

@Component({
  selector: 'app-root',
  imports: [EnTete, ListeCours, DetailCours, PiedPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  coursSelectionne: Cours | null = null;

  onSelectionCours(c: Cours) {
    this.coursSelectionne = c;
  }
}

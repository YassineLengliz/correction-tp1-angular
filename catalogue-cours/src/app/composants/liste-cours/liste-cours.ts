import { UpperCasePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Cours } from '../../models/cours';
import { FiltreCoursPipe } from '../../pipes/filtre-cours';
import { TriCoursPipe } from '../../pipes/tri-cours';
import { Catalogue } from '../../services/catalogue';

@Component({
  imports: [FormsModule, RouterLink, UpperCasePipe, FiltreCoursPipe, TriCoursPipe],
  selector: 'app-liste-cours',
  styleUrl: './liste-cours.css',
  templateUrl: './liste-cours.html',
})
export class ListeCours implements OnInit {
  private catalogue = inject(Catalogue);

  recherche = '';
  tri: 'asc' | 'desc' = 'asc';

  cours = signal<Cours[]>([]);
  chargement = signal(true);
  erreur = signal('');

  ngOnInit() {
    this.catalogue.lister().subscribe({
      next: (liste) => {
        this.cours.set(liste);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set("Impossible de charger les cours. L'API est-elle démarrée ?");
        this.chargement.set(false);
      },
    });
  }
}

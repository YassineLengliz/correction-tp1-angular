import { UpperCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Cours } from '../../donnees/cours';
import { FiltreCoursPipe } from '../../pipes/filtre-cours';
import { TriCoursPipe } from '../../pipes/tri-cours';
import { Catalogue } from '../../services/catalogue';

@Component({
  imports: [FormsModule, RouterLink, UpperCasePipe, FiltreCoursPipe, TriCoursPipe],
  selector: 'app-liste-cours',
  styleUrl: './liste-cours.css',
  templateUrl: './liste-cours.html',
})
export class ListeCours {
  private catalogue = inject(Catalogue);

  recherche = '';
  tri: 'asc' | 'desc' = 'asc';
  cours: Cours[] = this.catalogue.lister();
}

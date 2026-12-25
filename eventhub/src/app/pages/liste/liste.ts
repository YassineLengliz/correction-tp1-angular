import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { CATEGORIES, Categorie } from '../../modeles/evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { CritereTri, TriEvenementsPipe } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  evenements = inject(Evenements);
  categories = CATEGORIES;

  recherche = signal('');
  categorie = signal<Categorie | ''>(''); // chaîne vide = toutes
  tri = signal<CritereTri>('date-asc');
}

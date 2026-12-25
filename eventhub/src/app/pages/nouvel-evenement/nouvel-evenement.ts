import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CATEGORIES, Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenementPage {
  private evenements = inject(Evenements);
  private router = inject(Router);

  categories = CATEGORIES;

  form = new FormGroup({
    titre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(60)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(20)],
    }),
    categorie: new FormControl<Categorie>('atelier', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    club: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lieu: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    date: new FormControl('', { nonNullable: true, validators: [Validators.required, dateFuture] }),
    capacite: new FormControl(20, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(5), Validators.pattern(/^[0-9]+$/)],
    }),
    gratuit: new FormControl(true, { nonNullable: true }),
  });

  get titre() { return this.form.controls.titre; }
  get description() { return this.form.controls.description; }
  get club() { return this.form.controls.club; }
  get lieu() { return this.form.controls.lieu; }
  get date() { return this.form.controls.date; }
  get capacite() { return this.form.controls.capacite; }

  publier() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    // Le champ datetime-local donne du texte : le modèle attend un objet Date
    const cree = this.evenements.ajouter({ ...v, date: new Date(v.date) });
    this.router.navigate(['/evenements', cree.id]);
  }
}

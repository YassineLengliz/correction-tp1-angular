import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { estTermine, placesRestantes } from '../../modeles/evenement';
import { MAX_PLACES } from '../../modeles/reservation';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [DatePipe, EtatPlacesPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
})
export class PageReservation implements OnInit {
  private evenements = inject(Evenements);
  private session = inject(Session);
  reservations = inject(Reservations);

  id = input.required<string>(); // reçoit le :id de l'URL
  evenement = computed(() => this.evenements.trouver(Number(this.id())));
  restantes = computed(() => {
    const e = this.evenement();
    return e ? placesRestantes(e) : 0;
  });
  ouvert = computed(() => {
    const e = this.evenement();
    return e ? !estTermine(e) && this.restantes() > 0 : false;
  });

  maxPlaces = MAX_PLACES;
  confirmation = signal('');
  erreur = signal('');

  form = new FormGroup({
    nom: new FormControl('', { nonNullable: true, validators: [Validators.required, nomComplet] }),
    telephone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[0-9]{8}$/)],
    }),
    nbPlaces: new FormControl(1, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(1),
        Validators.max(MAX_PLACES),
        Validators.pattern(/^[0-9]+$/), // refuse 1,5
      ],
    }),
    reglement: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
  });

  get nom() { return this.form.controls.nom; }
  get telephone() { return this.form.controls.telephone; }
  get nbPlaces() { return this.form.controls.nbPlaces; }
  get reglement() { return this.form.controls.reglement; }

  ngOnInit() {
    this.form.patchValue({ nom: this.session.utilisateur()?.nom ?? '' });
    // L'id de l'URL n'est connu qu'ici : on ajoute donc ce validateur maintenant
    this.nbPlaces.addValidators(placesDisponibles(this.restantes()));
    this.nbPlaces.updateValueAndValidity();
  }

  envoyer() {
    const e = this.evenement();
    if (this.form.invalid || !e) {
      this.form.markAllAsTouched(); // fait apparaître tous les messages
      return;
    }
    const { nbPlaces, telephone } = this.form.getRawValue();
    if (this.reservations.reserver(e.id, nbPlaces, telephone)) {
      this.confirmation.set(`Réservation confirmée : ${nbPlaces} place(s) pour « ${e.titre} ».`);
    } else {
      this.erreur.set("La réservation n'a pas pu être enregistrée.");
    }
  }
}

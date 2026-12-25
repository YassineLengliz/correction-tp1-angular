import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);

  retour = input<string>(); // reçoit ?retour=... de l'URL
  erreur = signal('');

  form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    motDePasse: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  get email() { return this.form.controls.email; }
  get motDePasse() { return this.form.controls.motDePasse; }

  seConnecter() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, motDePasse } = this.form.getRawValue();
    if (this.session.connecter(email, motDePasse)) {
      this.router.navigateByUrl(this.retour() || '/evenements');
    } else {
      this.erreur.set('E-mail ou mot de passe incorrect.');
    }
  }
}

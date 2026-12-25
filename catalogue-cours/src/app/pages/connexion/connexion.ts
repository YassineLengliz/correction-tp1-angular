import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);

  // Reçoit le paramètre ?retour=... de l'URL (renseigné par le guard)
  retour = input('');
  nom = signal('');

  seConnecter() {
    this.session.connecter(this.nom());
    this.router.navigateByUrl(this.retour() || '/mes-inscriptions');
  }
}

import { Component, Input, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Inscriptions } from '../../services/inscriptions';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private session = inject(Session);
  private inscriptions = inject(Inscriptions);
  private router = inject(Router);

  // Reçoit le paramètre ?retour=... de l'URL (renseigné par le guard)
  @Input() retour = '';
  nom = '';
  erreur = signal('');

  seConnecter() {
    this.session.connecter(this.nom);
    this.inscriptions.charger().subscribe({
      next: () => this.router.navigateByUrl(this.retour || '/mes-inscriptions'),
      error: () =>
        this.erreur.set(
          'Connexion établie, mais vos inscriptions sont inaccessibles (API arrêtée ?).',
        ),
    });
  }
}

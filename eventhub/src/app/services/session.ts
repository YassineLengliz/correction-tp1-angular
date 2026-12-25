import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

// Comptes de démonstration. Authentification simulée : les mots de passe sont
// visibles dans le code envoyé au navigateur, ce n'est pas une vraie sécurité.
const COMPTES: (Utilisateur & { motDePasse: string })[] = [
  { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Étudiant Iset', role: 'etudiant' },
  { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club Robotique', role: 'organisateur' },
];

@Injectable({ providedIn: 'root' })
export class Session {
  private _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();

  readonly connecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);

  // Renvoie false si les identifiants sont incorrects
  connecter(email: string, motDePasse: string): boolean {
    const saisi = email.trim().toLowerCase();
    const compte = COMPTES.find((c) => c.email === saisi && c.motDePasse === motDePasse);
    if (!compte) {
      return false;
    }
    // On ne garde pas le mot de passe dans l'état
    this._utilisateur.set({ email: compte.email, nom: compte.nom, role: compte.role });
    return true;
  }

  deconnecter() {
    this._utilisateur.set(null);
  }
}

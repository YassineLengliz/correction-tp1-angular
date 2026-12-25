import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { PiedPage } from './composants/pied-page/pied-page';
import { Inscriptions } from './services/inscriptions';
import { Session } from './services/session';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, EnTete, PiedPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  session = inject(Session);
  inscriptions = inject(Inscriptions);
  private router = inject(Router);

  deconnecter() {
    this.session.deconnecter();
    this.inscriptions.vider();
    this.router.navigateByUrl('/');
  }
}

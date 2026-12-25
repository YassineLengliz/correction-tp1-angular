import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { PiedPage } from './composants/pied-page/pied-page';
import { Catalogue } from './services/catalogue';
import { Inscriptions } from './services/inscriptions';
import { Session } from './services/session';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, EnTete, PiedPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private catalogue = inject(Catalogue);
  session = inject(Session);
  inscriptions = inject(Inscriptions);
  private router = inject(Router);

  ngOnInit() {
    this.catalogue.charger();
  }

  deconnecter() {
    this.session.deconnecter();
    this.router.navigateByUrl('/');
  }
}

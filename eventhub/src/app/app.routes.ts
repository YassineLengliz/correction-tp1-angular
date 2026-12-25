import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full' },
  { path: 'evenements', component: Liste, title: 'Événements · EventHub' },
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail),
    title: 'Détail · EventHub',
  },
  {
    path: 'evenements/:id/reserver',
    loadComponent: () => import('./pages/reservation/reservation').then((m) => m.PageReservation),
    canActivate: [authGuard],
    title: 'Réserver · EventHub',
  },
  {
    path: 'mes-reservations',
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then((m) => m.MesReservations),
    canActivate: [authGuard],
    title: 'Mes réservations · EventHub',
  },
  {
    path: 'organisateur/nouveau',
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then((m) => m.NouvelEvenementPage),
    canActivate: [authGuard, organisateurGuard],
    title: 'Nouvel événement · EventHub',
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then((m) => m.Connexion),
    title: 'Connexion · EventHub',
  },
  // La route joker reste toujours en dernier
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
    title: 'Page introuvable · EventHub',
  },
];

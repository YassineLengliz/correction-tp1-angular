import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const authGuard: CanActivateFn = (route, state) => {
  const session = inject(Session);
  const router = inject(Router);

  if (session.connecte()) {
    return true;
  }
  // On mémorise la page demandée pour y revenir après la connexion
  return router.createUrlTree(['/connexion'], { queryParams: { retour: state.url } });
};

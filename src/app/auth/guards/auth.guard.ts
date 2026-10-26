//ici on protege la route /cv/add
// le role du fichier : le routeur l'appelle avant d'ouvrir /cv/add
// si le guard renvoie true : le routeur ouvre la page
// si le guard renvoie false : le routeur ouvre la page de login

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { APP_ROUTES } from '../../../config/routes.config';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return authService.isAuthenticated()
    ? true
    : router.createUrlTree([APP_ROUTES.login]); // renvoie le redirection et c'est le routeur qui l'applique ( au lieu de lancer une 2eme navigation avec navigate )
};

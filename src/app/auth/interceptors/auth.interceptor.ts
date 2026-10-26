//le role du fichier : il voit passer chaque requete HTTP
// si quelqu'un est connecté , il ajoute l'entete Authorization: <token>

import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(AuthService).user()?.token; // il lit le token dans le soignal , plus dans le localStorage ( le signal est la source de vérité)
  if (!token) {
    return next(request); // laisse partir la requete
  }
  return next(request.clone({ setHeaders: { Authorization: token } })); //Si quelqu’un est connecté, il ajoute l’en-tête Authorization: <token>
  // clone càd une requete est immuable donc on en crée une copie avec l'entete en plus
};

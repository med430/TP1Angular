// ce fichier est le coeur : c'est le seul endroit qui connait et modifie l'uilisateur connecté
// tous les fichiers le lisnet ici
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { CredentialsDto } from '../dto/credentials.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { ConnectedUser } from '../model/connected-user';
import { API } from '../../../config/api.config';

const USER_STORAGE_KEY = 'user';

@Injectable({
  providedIn: 'root', // fournit service au niveau racine de l'application
})

// angular crée une sule instance de AuthService : c'est un singleton
// il la crée au démarrage ( navbar l'a demandé) et la garde en mémoire jusqu'à la fermeture de l'application
// ensuite tout le monde reçoit la même : la navbar, le login, le détail, le guard et l’intercepteur.
export class AuthService {
  private readonly http = inject(HttpClient);

  readonly #user = signal<ConnectedUser | null>(this.restoreUser()); // l'état : un signal qui contient le user ou null si la personne n'est pas connectée ( rechargement au démarrage de l'application )
  readonly user = this.#user.asReadonly(); // la version publique en lecture seule ( les fichiers lokhrin lisent user() mais ne peuvent pas le modifier)
  readonly isAuthenticated = computed(() => this.#user() !== null); // on déduit de #user que quelqu'un est connecté ou pas ( true si connecté , false sinon)

  // dans le contructor : à chaque changement de #user , l'effect recopie l'utilisateur dans le localStorage ( ou le supprime si null càd efface la clé)
  // c'est le seul endroit ou on écrit dans le localStorage
  constructor() {
    effect(() => {
      const user = this.#user();
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    });
  }

  // le login envoie email et mot de passe au serveur
  // si la réponse est ok ==> tap met l'utilisateur dans le signal #user ( ce qui déclenche l'effect qui le met dans le localStorage)
  // sinon ==> l'observable est renvoyé au compsant pourqu'il affiche le toast et change de page

  login(credentials: CredentialsDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(API.login, credentials).pipe(
      tap((response) =>
        this.#user.set({
          id: response.userId,
          email: credentials.email,
          token: response.id,
        }),
      ),
    );
  }

  logout(): void {
    this.#user.set(null); //: on met le signal à null ( ce qui déclenche l'effect qui supprime la clé du localStorage)
  }

  private restoreUser(): ConnectedUser | null {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY); // lit le localStorage une fois au démarrage
    if (!storedUser) {
      return null;
    }
    // le try/catch évite que l'application plante si la valeur est abimée
    try {
      return JSON.parse(storedUser) as ConnectedUser;
    } catch {
      localStorage.removeItem(USER_STORAGE_KEY);
      return null;
    }
  }
}

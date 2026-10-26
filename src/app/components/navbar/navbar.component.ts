// ce fichier conteint la logique de navbar
// son role est de donner au template ce qu'il affiche et gérer le clic sur logout

import { Component, inject } from '@angular/core';
import { Router, RouterLinkActive, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../auth/services/auth.service';
import { APP_ROUTES } from '../../../config/routes.config';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  imports: [RouterLinkActive, RouterLink],
})
export class NavbarComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);
  // isAuthenticated et user sont passés sans parenthèses : on donne au template le signal lui-même
  // pour qu’il soit prévenu à chaque changement.
  protected readonly isAuthenticated = this.authService.isAuthenticated;
  protected readonly user = this.authService.user;

  protected logout(): void {
    this.authService.logout();
    this.router.navigate([APP_ROUTES.login]);
    this.toastr.warning(`Au plaisir de vous revoir :(`);
  }
}

// la navbar est OnPush par defaut
// ( OnPush càd Angular ne revérifie un composant que s’il a une raison de le faire)
// ici le template de navbar lit des siagnaux donc navabar depend de ces signaux ( navbar est prévenue automatiquement au login et au logout)
// chaque changement de signal déclenche la vérification de la navbar et donc le rafraichissement du template

// ce fichier est la âge de connexion
// son role est d'envoyer le formulaire puis afficher le résultat

import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { CredentialsDto } from '../dto/credentials.dto';
import { APP_ROUTES } from '../../../config/routes.config';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [FormsModule],
})
export class LoginComponent {
  private readonly authService = inject(AuthService); // il sert à se connecter  (il envoie l'email et le mot de passe au serveur et met le user dans le signal )
  private readonly router = inject(Router); // il sert à changer de page depuis le code
  private readonly toastr = inject(ToastrService); // il afficher les petits messages colotés en haut à droite de l'écran ( les toasts )

  login(credentials: CredentialsDto): void {
    this.authService.login(credentials).subscribe({
      // subscribe lance la requete et attend la réponse du serveur
      next: () => {
        // en cas de succes , toast vert et aller sur /cv
        this.toastr.success(`Bienvenu chez vous :)`);
        this.router.navigate([APP_ROUTES.cv]); // envoie l'utilisateur sur /cv
      },
      error: () => {
        // en cas d'échec , toast rouge et rester sur la page de login
        this.toastr.error('Veuillez vérifier vos credentials');
      },
    });
  }
}

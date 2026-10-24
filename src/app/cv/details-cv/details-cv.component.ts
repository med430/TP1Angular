import { Component, ChangeDetectionStrategy, computed, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { APP_ROUTES } from '../../../config/routes.config';
import { AuthService } from '../../auth/services/auth.service';
import { DefaultImagePipe } from '../pipes/default-image.pipe';

@Component({
  selector: 'app-details-cv',
  templateUrl: './details-cv.component.html',
  styleUrls: ['./details-cv.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DefaultImagePipe],
})
export class DetailsCvComponent {
  private cvService = inject(CvService);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  protected readonly isAuthenticated = inject(AuthService).isAuthenticated;

  /** Bound from the route param :id (needs withComponentInputBinding) */
  readonly id = input.required<string>();

  /** Resource created by the service, driven by the id signal */
  private cvResource = this.cvService.cvResourceById(this.id);

  readonly cv = computed<Cv | null>(() =>
    this.cvResource.hasValue() ? this.cvResource.value() : null
  );

  constructor() {
    effect(() => {
      if (this.cvResource.error()) {
        this.router.navigate([APP_ROUTES.cv]);
      }
    });
  }

  deleteCv(cv: Cv) {
    this.cvService.deleteCvById(cv.id).subscribe({
      next: () => {
        this.toastr.success(`${cv.name} supprimé avec succès`);
        this.router.navigate([APP_ROUTES.cv]);
      },
      error: () => {
        this.toastr.error(`Problème avec le serveur veuillez contacter l'admin`);
      },
    });
  }
}
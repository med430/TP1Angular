import { Component, ChangeDetectionStrategy, computed, effect, inject, input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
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
  private activatedRoute = inject(ActivatedRoute);
  private toastr = inject(ToastrService);
  protected readonly isAuthenticated = inject(AuthService).isAuthenticated;

  readonly id = input.required<string>();

  private cvResource = this.cvService.cvResourceById(this.id);

  readonly cv = computed<Cv | null>(() =>
    this.cvResource.hasValue() ? this.cvResource.value() : null
  );

  constructor() {
    effect(() => {
      if (this.cvResource.error()) {
        this.goBack();
      }
    });
  }


  private goBack() {
    this.router.navigate(['..'], { relativeTo: this.activatedRoute });
  }

  deleteCv(cv: Cv) {
    this.cvService.deleteCvById(cv.id).subscribe({
      next: () => {
        this.toastr.success(`${cv.name} supprimé avec succès`);
        this.goBack();
      },
      error: () => {
        this.toastr.error(`Problème avec le serveur veuillez contacter l'admin`);
      },
    });
  }
}
import { Component } from '@angular/core';
import { EMPTY, Observable, catchError, switchMap } from 'rxjs';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { APP_ROUTES } from '../../../config/routes.config';
import { AuthService } from '../../auth/services/auth.service';

@Component({
  selector: 'app-details-cv',
  templateUrl: './details-cv.component.html',
  styleUrls: ['./details-cv.component.css'],
})
export class DetailsCvComponent {
  readonly cv$: Observable<Cv>;

  constructor(
    private cvService: CvService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private toastr: ToastrService,
    public authService: AuthService
  ) {
    this.cv$ = this.activatedRoute.paramMap.pipe(
      switchMap((params) => {
        const id = Number(params.get('id'));

        return this.cvService.getCvById(id).pipe(
          catchError(() => {
            this.toastr.error('Impossible de charger ce CV.');
            void this.router.navigate([APP_ROUTES.cv]);
            return EMPTY;
          })
        );
      })
    );
  }

  deleteCv(cv: Cv): void {
    this.cvService.deleteCvById(cv.id).pipe(
      catchError(() => {
        this.toastr.error(
          `Probl\u00e8me avec le serveur veuillez contacter l'admin`
        );
        return EMPTY;
      })
    ).subscribe(() => {
      this.toastr.success(`${cv.name} supprim\u00e9 avec succ\u00e8s`);
      void this.router.navigate([APP_ROUTES.cv]);
    });
  }
}

import { Routes } from '@angular/router';
import { authGuard } from '../auth/guards/auth.guard';

export const CV_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./cv/cv.component').then((m) => m.CvComponent),
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./add-cv/add-cv.component').then((m) => m.AddCvComponent),
    canActivate: [authGuard], // cette route affiche AddCvComponent mais seulement si le guard authGuard l'autorise çàd on branche le guard
  },
  {
    path: 'list',
    loadComponent: () =>
      import('./master-details-cv/master-details-cv.component').then(
        (m) => m.MasterDetailsCvComponent,
      ),
    children: [
      {
        path: ':id',
        loadComponent: () =>
          import('./details-cv/details-cv.component').then(
            (m) => m.DetailsCvComponent,
          ),
      },
    ],
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./details-cv/details-cv.component').then(
        (m) => m.DetailsCvComponent,
      ),
  },
];

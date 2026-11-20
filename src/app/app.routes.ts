import { Routes } from '@angular/router';
import { FrontComponent } from './templates/front/front.component';
export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login.component').then((m) => m.LoginComponent),
    data: { preload: true },
  },
  {
    path: 'cv',
    loadChildren: () => import('./cv/cv.routes').then((m) => m.CV_ROUTES),
    data: { preload: true },
  },
  {
    path: 'rh',
    loadComponent: () =>
      import('./optimizationPattern/rh/rh.component').then(
        (m) => m.RhComponent,
      ),
  },
  {
    path: '',
    component: FrontComponent,
    children: [
      {
        path: 'todo',
        loadComponent: () =>
          import('./todo/todo/todo.component').then((m) => m.TodoComponent),
      },
      {
        path: 'word',
        loadComponent: () =>
          import('./directives/mini-word/mini-word.component').then(
            (m) => m.MiniWordComponent,
          ),
      },
      {
        path: 'ttc',
        loadComponent: () =>
          import('./ttc/ttc.component').then((m) => m.TtcComponent),
      },
    ],
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./templates/admin/admin.component').then((m) => m.AdminComponent),
    children: [
      {
        path: 'color',
        loadComponent: () =>
          import('./components/color/color.component').then(
            (m) => m.ColorComponent,
          ),
      },
    ],
  },
  {
    path: 'currency',
    loadComponent: () =>
      import('./tp2/currency-selector/country-currency-selector.component').then(
        (m) => m.CountryCurrencySelectorComponent,
      ),
  },
  {
    path: 'products-filter',
    loadComponent: () =>
      import('./tp2/products-filter/products-filter.component').then(
        (m) => m.ProductsFilterComponent,
      ),
  },
  {
    path: 'autocomplete',
    loadComponent: () =>
      import('./cv/autocomplete/autocomplete.component').then(
        (m) => m.AutocompleteComponent,
      ),
  },
  {
    path: 'master-details-cv',
    loadComponent: () =>
      import('./cv/master-details-cv/master-details-cv.component').then(
        (m) => m.MasterDetailsCvComponent,
      ),
    children: [
      {
        path: ':id',
        loadComponent: () =>
          import('./cv/details-cv/details-cv.component').then(
            (m) => m.DetailsCvComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/nf404/nf404.component').then(
        (m) => m.NF404Component,
      ),
  },
];

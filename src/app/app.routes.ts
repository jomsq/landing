import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/landing/landing.component').then(m => m.LandingComponent),
  },
  {
    path: 'works',
    loadComponent: () =>
      import('./pages/works/works.component').then(m => m.WorksComponent),
  },
  { path: '**', redirectTo: '' },
];

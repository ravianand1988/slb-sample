import { Route, Routes } from '@angular/router';

export const componentRoutes = [
  {
    path: 'dashboard',
    title: 'Dashboard - slb OneSubsea',
    loadComponent: () =>
      import('./features/dashboard/dashboard/dashboard').then(
        (m) => m.Dashboard,
      ),
  },
] satisfies (Route & { path: string; title: string })[];

export const routes: Routes = [
  { path: '', redirectTo: componentRoutes[0].path, pathMatch: 'full' },
  ...componentRoutes,
  { path: '**', redirectTo: '' },
];

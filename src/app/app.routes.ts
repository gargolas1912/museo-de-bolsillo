import { Routes } from '@angular/router';
import { TabsPage } from './tabs/tabs';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      { path: 'obras', loadComponent: () => import('./obras/obras').then((m) => m.ObrasPage) },
      { path: 'artistas', loadComponent: () => import('./artistas/artistas').then((m) => m.ArtistasPage) },
      { path: 'coleccion', loadComponent: () => import('./coleccion/coleccion').then((m) => m.ColeccionPage) },
      { path: '', redirectTo: '/tabs/obras', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: '/tabs/obras', pathMatch: 'full' },
];
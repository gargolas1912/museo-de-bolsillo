import { Routes } from '@angular/router';
import { TabsPage } from './tabs/tabs';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      { path: 'tab1', loadComponent: () => import('./tab1/tab1').then((m) => m.Tab1Page) },
      { path: 'tab2', loadComponent: () => import('./tab2/tab2').then((m) => m.Tab2Page) },
      { path: 'tab3', loadComponent: () => import('./tab3/tab3').then((m) => m.Tab3Page) },
      { path: '', redirectTo: '/tabs/tab1', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: '/tabs/tab1', pathMatch: 'full' },
];
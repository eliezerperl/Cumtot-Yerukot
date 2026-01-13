import { Routes } from '@angular/router';
import { Home } from './home/home';

export const PUBLIC_ROUTES: Routes = [
  { path: '', component: Home },
  {
    path: 'search',
    // Lazy Load: Only downloads search code when clicking "Hall of Heroes"
    loadComponent: () => import('./search/search').then((m) => m.Search),
  },
  {
    path: 'heritage',
    // The new Heritage page
    loadComponent: () => import('./heritage/heritage').then((m) => m.Heritage),
  },
  // Later: { path: 'about', component: AboutComponent },
  // Later: { path: 'soldier/:id', component: SoldierDetailComponent },
];

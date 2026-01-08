import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Search } from './search/search';

export const PUBLIC_ROUTES: Routes = [
  { path: '', component: Home },
  { path: 'search', component: Search },
  // Later: { path: 'about', component: AboutComponent },
  // Later: { path: 'soldier/:id', component: SoldierDetailComponent },
];
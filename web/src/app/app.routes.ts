import { Routes } from '@angular/router';
import { PublicLayout } from './layout/public-layout/public-layout';

export const routes: Routes = [
  // 1. THE PUBLIC WEBSITE
  {
    path: '',
    component: PublicLayout, // The Shell (Navbar + Footer)
    // instead of 'children: [ ...list of 20 pages... ]'
    // we use 'loadChildren' to keep this file clean.
    loadChildren: () =>
      import('./features/public/public.routes').then((m) => m.PUBLIC_ROUTES),
  },

  // 2. THE ADMIN PANEL
  // {
  //   path: 'admin',
  //   // We will create the admin layout and routes later,
  //   // but the pattern will be exactly the same:
  //   loadChildren: () => import('./features/admin/admin.routes')
  //     .then(m => m.ADMIN_ROUTES)
  // },

  // =========================================================
  // 3. FALLBACK (404)
  // =========================================================
  {
    path: '**',
    // Lazy load the 404 component from Shared
    loadComponent: () =>
      import('./shared/components/not-found/not-found').then((m) => m.NotFound),
  },
];

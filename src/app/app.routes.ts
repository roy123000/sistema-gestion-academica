import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Reportes } from './pages/reportes/reportes';

import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { loginGuard } from './core/guards/login.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login,
    canActivate: [loginGuard]
  },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },

  {
    path: 'gestion',
    canActivate: [authGuard],

    loadChildren: () =>
      import('./features/gestion/gestion.routes')
        .then(m => m.GESTION_ROUTES)
  },

  {
    path: 'reportes',
    component: Reportes,
    canActivate: [
      authGuard,
      roleGuard
    ],
    data: {
      roles: ['ADMIN']
    }
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
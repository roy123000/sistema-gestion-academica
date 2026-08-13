import { Routes } from '@angular/router';

import { GestionLayout } from './gestion-layout/gestion-layout';
import { Usuarios } from '../../pages/usuarios/usuarios';
import { Cursos } from '../../pages/cursos/cursos';

export const GESTION_ROUTES: Routes = [

  {
    path: '',
    component: GestionLayout,
    children: [

      {
        path: '',
        redirectTo: 'usuarios',
        pathMatch: 'full'
      },

      {
        path: 'usuarios',
        component: Usuarios
      },

      {
        path: 'cursos',
        component: Cursos
      }

    ]
  }

];
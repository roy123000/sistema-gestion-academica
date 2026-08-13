import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rol',
  standalone: true
})
export class RolPipe implements PipeTransform {

  transform(rol: string | null | undefined): string {

    if (!rol) {
      return 'Sin rol';
    }

    switch (rol.toUpperCase()) {

      case 'ADMIN':
        return 'Administrador';

      case 'PROFESOR':
        return 'Profesor';

      case 'ESTUDIANTE':
        return 'Estudiante';

      default:
        return rol;
    }
  }
}
import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import {
  catchError,
  throwError
} from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (
  req,
  next
) => {

  return next(req).pipe(

    catchError((error: HttpErrorResponse) => {

      console.error(
        'Error HTTP:',
        error.status,
        error.message
      );

      switch (error.status) {

        case 400:
          console.error(
            'Solicitud incorrecta.'
          );
          break;

        case 401:
          console.error(
            'Sesión no autorizada o token inválido.'
          );
          break;

        case 403:
          console.error(
            'No tienes permisos para realizar esta operación.'
          );
          break;

        case 404:
          console.error(
            'Recurso no encontrado.'
          );
          break;

        case 500:
          console.error(
            'Error interno del servidor.'
          );
          break;

        default:
          console.error(
            'Ocurrió un error inesperado.'
          );
          break;
      }

      return throwError(
        () => error
      );

    })

  );
};
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Usuario } from '../../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://dummyjson.com/users';

  obtenerUsuarios(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  obtenerUsuario(id: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/${id}`
    );
  }

  agregarUsuario(usuario: Partial<Usuario>): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/add`,
      usuario
    );
  }

  actualizarUsuario(
    id: number,
    usuario: Partial<Usuario>
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      usuario
    );
  }

  eliminarUsuario(id: number): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );
  }
}
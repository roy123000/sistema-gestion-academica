import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Curso } from '../../models/curso.model';

@Injectable({
  providedIn: 'root'
})
export class CursosService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://dummyjson.com/products';

  obtenerCursos(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  obtenerCurso(id: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/${id}`
    );
  }

  agregarCurso(curso: Curso): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/add`,
      curso
    );
  }

  actualizarCurso(
    id: number,
    curso: Partial<Curso>
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      curso
    );
  }

  eliminarCurso(id: number): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );
  }
}
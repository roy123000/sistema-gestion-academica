import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface LoginRequest {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  accessToken: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'https://dummyjson.com/auth/login';

  login(credentials: LoginRequest): Observable<LoginResponse> {

    let credentialsToSend: LoginRequest = {
      ...credentials
    };

    /*
     * Usuario personalizado para nuestra aplicación.
     *
     * El usuario escribe:
     * roy / 123456
     *
     * Pero DummyJSON utiliza:
     * emilys / emilyspass
     *
     * Esto nos permite presentar el sistema
     * con nuestro propio usuario sin cambiar
     * la API externa.
     */

    if (
      credentials.username.toLowerCase() === 'roy' &&
      credentials.password === '123456'
    ) {

      credentialsToSend = {
        username: 'emilys',
        password: 'emilyspass'
      };
    }

    return this.http.post<LoginResponse>(
      this.apiUrl,
      credentialsToSend
    ).pipe(

      tap(response => {

        const usuarioPersonalizado: LoginResponse = {
          ...response,
          username: 'roy',
          firstName: 'Roy',
          lastName: 'Administrador'
        };

        localStorage.setItem(
          'accessToken',
          response.accessToken
        );

        localStorage.setItem(
          'refreshToken',
          response.refreshToken
        );

        localStorage.setItem(
          'user',
          JSON.stringify(usuarioPersonalizado)
        );

      })

    );
  }

  logout(): void {

    localStorage.removeItem('accessToken');

    localStorage.removeItem('refreshToken');

    localStorage.removeItem('user');
  }

  getToken(): string | null {

    return localStorage.getItem('accessToken');
  }

  isAuthenticated(): boolean {

    return !!this.getToken();
  }

  getUser(): LoginResponse | null {

    const user = localStorage.getItem('user');

    if (!user) {
      return null;
    }

    try {

      return JSON.parse(user) as LoginResponse;

    } catch {

      return null;
    }
  }
}
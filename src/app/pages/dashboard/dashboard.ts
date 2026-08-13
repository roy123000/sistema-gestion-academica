import { Component, inject } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import {
  AuthService,
  LoginResponse
} from '../../core/services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  private readonly authService = inject(AuthService);

  private readonly router = inject(Router);

  usuario: LoginResponse | null = null;

  constructor() {

    this.usuario =
      this.authService.getUser();

  }

  get nombreCompleto(): string {

    if (!this.usuario) {
      return 'Usuario';
    }

    return `${this.usuario.firstName} ${this.usuario.lastName}`;
  }

  get rolUsuario(): string {

    if (!this.usuario) {
      return 'USUARIO';
    }

    if (this.usuario.username === 'roy') {
      return 'ADMINISTRADOR';
    }

    if (this.usuario.id === 1) {
      return 'ADMINISTRADOR';
    }

    if (this.usuario.id === 2) {
      return 'PROFESOR';
    }

    return 'ESTUDIANTE';
  }

  logout(): void {

    this.authService.logout();

    this.router.navigate(['/login']);

  }
}
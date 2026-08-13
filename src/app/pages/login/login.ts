import { Component, inject } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private readonly fb = inject(FormBuilder);

  private readonly authService = inject(AuthService);

  private readonly router = inject(Router);

  loginForm: FormGroup;

  cargando = false;

  error = '';

  constructor() {

    this.loginForm = this.fb.group({

      username: [
        '',
        [
          Validators.required
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6)
        ]
      ]

    });

  }

  onSubmit(): void {

    this.error = '';

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;
    }

    this.cargando = true;

    const credentials = {

      username:
        this.loginForm.value.username,

      password:
        this.loginForm.value.password

    };

    this.authService.login(credentials)
      .subscribe({

        next: (response) => {

          console.log(
            'Login exitoso:',
            response
          );

          this.cargando = false;

          this.router.navigate([
            '/dashboard'
          ]);

        },

        error: (error) => {

          console.error(
            'Error de autenticación:',
            error
          );

          this.cargando = false;

          this.error =
            'Usuario o contraseña incorrectos.';

        }

      });

  }
}
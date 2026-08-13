import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { UsuariosService } from '../../core/services/usuarios';
import { RolPipe } from '../../shared/pipes/rol-pipe';

interface UsuarioVista {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

@Component({
  selector: 'app-usuarios',
  imports: [
    FormsModule,
    RolPipe
  ],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class Usuarios implements OnInit {

  private readonly usuariosService = inject(UsuariosService);

  usuarios: UsuarioVista[] = [];

  cargando = false;
  guardando = false;

  mensaje = '';
  error = '';

  mostrarFormulario = false;
  modoEdicion = false;

  usuarioIdEditando: number | null = null;

  formulario = {
    username: '',
    email: '',
    firstName: '',
    lastName: '',
    role: 'ESTUDIANTE'
  };

  ngOnInit(): void {
    this.obtenerUsuarios();
  }

  obtenerUsuarios(): void {

    this.cargando = true;
    this.error = '';
    this.mensaje = '';

    this.usuariosService.obtenerUsuarios().subscribe({

      next: (respuesta) => {

        this.usuarios = respuesta.users.map(
          (usuario: any) => ({
            id: usuario.id,
            username: usuario.username,
            email: usuario.email,
            firstName: usuario.firstName,
            lastName: usuario.lastName,
            role: this.obtenerRol(usuario)
          })
        );

        this.cargando = false;
      },

      error: (error) => {

        console.error(
          'Error al obtener usuarios:',
          error
        );

        this.error =
          'No se pudieron cargar los usuarios.';

        this.cargando = false;
      }

    });
  }

  private obtenerRol(usuario: any): string {

    if (usuario.id === 1) {
      return 'ADMIN';
    }

    if (usuario.id === 2) {
      return 'PROFESOR';
    }

    return 'ESTUDIANTE';
  }

  abrirNuevoUsuario(): void {

    this.modoEdicion = false;
    this.usuarioIdEditando = null;

    this.formulario = {
      username: '',
      email: '',
      firstName: '',
      lastName: '',
      role: 'ESTUDIANTE'
    };

    this.mensaje = '';
    this.error = '';

    this.mostrarFormulario = true;
  }

  abrirEditarUsuario(usuario: UsuarioVista): void {

    this.modoEdicion = true;
    this.usuarioIdEditando = usuario.id;

    this.formulario = {
      username: usuario.username,
      email: usuario.email,
      firstName: usuario.firstName,
      lastName: usuario.lastName,
      role: usuario.role
    };

    this.mensaje = '';
    this.error = '';

    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {

    this.mostrarFormulario = false;
    this.modoEdicion = false;
    this.usuarioIdEditando = null;
  }

  guardarUsuario(): void {

    this.mensaje = '';
    this.error = '';

    if (
      !this.formulario.username.trim() ||
      !this.formulario.email.trim() ||
      !this.formulario.firstName.trim() ||
      !this.formulario.lastName.trim()
    ) {

      this.error =
        'Completa todos los campos obligatorios.';

      return;
    }

    this.guardando = true;

    if (
      this.modoEdicion &&
      this.usuarioIdEditando !== null
    ) {

      this.usuariosService.actualizarUsuario(
        this.usuarioIdEditando,
        this.formulario
      ).subscribe({

        next: (respuesta) => {

          console.log(
            'Usuario actualizado:',
            respuesta
          );

          this.usuarios = this.usuarios.map(
            usuario =>
              usuario.id === this.usuarioIdEditando
                ? {
                    ...usuario,
                    username: this.formulario.username,
                    email: this.formulario.email,
                    firstName: this.formulario.firstName,
                    lastName: this.formulario.lastName,
                    role: this.formulario.role
                  }
                : usuario
          );

          this.guardando = false;

          this.mensaje =
            'Usuario actualizado correctamente.';

          this.cerrarFormulario();
        },

        error: (error) => {

          console.error(
            'Error al actualizar usuario:',
            error
          );

          this.error =
            'No se pudo actualizar el usuario.';

          this.guardando = false;
        }

      });

      return;
    }

    this.usuariosService.agregarUsuario(
      this.formulario
    ).subscribe({

      next: (respuesta) => {

        console.log(
          'Usuario creado:',
          respuesta
        );

        const nuevoUsuario: UsuarioVista = {
          id: respuesta.id,
          username: this.formulario.username,
          email: this.formulario.email,
          firstName: this.formulario.firstName,
          lastName: this.formulario.lastName,
          role: this.formulario.role
        };

        this.usuarios = [
          nuevoUsuario,
          ...this.usuarios
        ];

        this.guardando = false;

        this.mensaje =
          'Usuario creado correctamente.';

        this.cerrarFormulario();
      },

      error: (error) => {

        console.error(
          'Error al crear usuario:',
          error
        );

        this.error =
          'No se pudo crear el usuario.';

        this.guardando = false;
      }

    });
  }

  eliminarUsuario(id: number): void {

    const confirmar = confirm(
      '¿Está seguro de eliminar este usuario?'
    );

    if (!confirmar) {
      return;
    }

    this.mensaje = '';
    this.error = '';

    this.usuariosService.eliminarUsuario(id)
      .subscribe({

        next: () => {

          this.mensaje =
            'Usuario eliminado correctamente.';

          this.usuarios =
            this.usuarios.filter(
              usuario => usuario.id !== id
            );
        },

        error: (error) => {

          console.error(
            'Error al eliminar usuario:',
            error
          );

          this.error =
            'No se pudo eliminar el usuario.';
        }

      });
  }
}
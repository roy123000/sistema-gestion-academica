import { Component, OnInit, inject } from '@angular/core';

import { UsuariosService } from '../../core/services/usuarios';
import { CursosService } from '../../core/services/cursos';

@Component({
  selector: 'app-reportes',
  imports: [],
  templateUrl: './reportes.html',
  styleUrl: './reportes.css'
})
export class Reportes implements OnInit {

  private readonly usuariosService = inject(UsuariosService);
  private readonly cursosService = inject(CursosService);

  totalUsuarios = 0;
  totalCursos = 0;

  usuariosActivos = 0;
  cursosActivos = 0;

  cargando = true;

  ngOnInit(): void {
    this.cargarReportes();
  }

  cargarReportes(): void {

    this.cargando = true;

    this.usuariosService.obtenerUsuarios().subscribe({

      next: (respuesta) => {

        this.totalUsuarios = respuesta.users.length;

        this.usuariosActivos = respuesta.users.filter(
          (usuario: any) => usuario.id % 2 !== 0
        ).length;

        this.cargarCursos();
      },

      error: (error) => {

        console.error(
          'Error al obtener usuarios:',
          error
        );

        this.cargarCursos();
      }

    });
  }

  private cargarCursos(): void {

    this.cursosService.obtenerCursos().subscribe({

      next: (respuesta: any) => {

        this.totalCursos = respuesta.courses.length;

        this.cursosActivos = respuesta.courses.filter(
          (curso: any) => curso.completed === false
        ).length;

        this.cargando = false;
      },

      error: (error) => {

        console.error(
          'Error al obtener cursos:',
          error
        );

        this.cargando = false;
      }

    });
  }

  obtenerPorcentajeUsuarios(): number {

    if (this.totalUsuarios === 0) {
      return 0;
    }

    return Math.round(
      (this.usuariosActivos / this.totalUsuarios) * 100
    );
  }

  obtenerPorcentajeCursos(): number {

    if (this.totalCursos === 0) {
      return 0;
    }

    return Math.round(
      (this.cursosActivos / this.totalCursos) * 100
    );
  }
}
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CursosService } from '../../core/services/cursos';

interface CursoVista {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: string;
}

@Component({
  selector: 'app-cursos',
  imports: [FormsModule],
  templateUrl: './cursos.html',
  styleUrl: './cursos.css'
})
export class Cursos implements OnInit {

  private readonly cursosService = inject(CursosService);

  cursos: CursoVista[] = [];

  cargando = false;
  guardando = false;

  mensaje = '';
  error = '';

  mostrarFormulario = false;
  modoEdicion = false;

  cursoIdEditando: number | null = null;

  formulario = {
    title: '',
    description: '',
    category: '',
    difficulty: 'Básico'
  };

  ngOnInit(): void {
    this.obtenerCursos();
  }

  obtenerCursos(): void {

    this.cargando = true;
    this.error = '';
    this.mensaje = '';

    this.cursosService.obtenerCursos().subscribe({

      next: (respuesta) => {

        this.cursos = respuesta.products.map((producto: any) => ({
          id: producto.id,
          title: producto.title,
          description: producto.description,
          category: producto.category,
          difficulty: this.obtenerDificultad(producto.id)
        }));

        this.cargando = false;
      },

      error: (error) => {

        console.error(
          'Error al obtener cursos:',
          error
        );

        this.error =
          'No se pudieron cargar los cursos.';

        this.cargando = false;
      }

    });
  }

  private obtenerDificultad(id: number): string {

    if (id % 3 === 0) {
      return 'Avanzado';
    }

    if (id % 2 === 0) {
      return 'Intermedio';
    }

    return 'Básico';
  }

  abrirNuevoCurso(): void {

    this.modoEdicion = false;
    this.cursoIdEditando = null;

    this.formulario = {
      title: '',
      description: '',
      category: '',
      difficulty: 'Básico'
    };

    this.mensaje = '';
    this.error = '';

    this.mostrarFormulario = true;
  }

  abrirEditarCurso(curso: CursoVista): void {

    this.modoEdicion = true;
    this.cursoIdEditando = curso.id;

    this.formulario = {
      title: curso.title,
      description: curso.description,
      category: curso.category,
      difficulty: curso.difficulty
    };

    this.mensaje = '';
    this.error = '';

    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {

    this.mostrarFormulario = false;
    this.modoEdicion = false;
    this.cursoIdEditando = null;
  }

  guardarCurso(): void {

    this.mensaje = '';
    this.error = '';

    if (
      !this.formulario.title.trim() ||
      !this.formulario.description.trim() ||
      !this.formulario.category.trim()
    ) {

      this.error =
        'Completa todos los campos obligatorios.';

      return;
    }

    this.guardando = true;

    if (this.modoEdicion && this.cursoIdEditando !== null) {

      this.cursosService.actualizarCurso(
        this.cursoIdEditando,
        this.formulario
      ).subscribe({

        next: (respuesta) => {

          console.log(
            'Curso actualizado:',
            respuesta
          );

          this.cursos = this.cursos.map(curso =>
            curso.id === this.cursoIdEditando
              ? {
                  ...curso,
                  title: this.formulario.title,
                  description: this.formulario.description,
                  category: this.formulario.category,
                  difficulty: this.formulario.difficulty
                }
              : curso
          );

          this.guardando = false;

          this.mensaje =
            'Curso actualizado correctamente.';

          this.cerrarFormulario();
        },

        error: (error) => {

          console.error(
            'Error al actualizar curso:',
            error
          );

          this.error =
            'No se pudo actualizar el curso.';

          this.guardando = false;
        }

      });

      return;
    }

    this.cursosService.agregarCurso(
      this.formulario as any
    ).subscribe({

      next: (respuesta) => {

        console.log(
          'Curso creado:',
          respuesta
        );

        const nuevoCurso: CursoVista = {
          id: respuesta.id,
          title: this.formulario.title,
          description: this.formulario.description,
          category: this.formulario.category,
          difficulty: this.formulario.difficulty
        };

        this.cursos = [
          nuevoCurso,
          ...this.cursos
        ];

        this.guardando = false;

        this.mensaje =
          'Curso creado correctamente.';

        this.cerrarFormulario();
      },

      error: (error) => {

        console.error(
          'Error al crear curso:',
          error
        );

        this.error =
          'No se pudo crear el curso.';

        this.guardando = false;
      }

    });
  }

  eliminarCurso(id: number): void {

    const confirmar = confirm(
      '¿Está seguro de eliminar este curso?'
    );

    if (!confirmar) {
      return;
    }

    this.mensaje = '';
    this.error = '';

    this.cursosService.eliminarCurso(id).subscribe({

      next: () => {

        this.mensaje =
          'Curso eliminado correctamente.';

        this.cursos = this.cursos.filter(
          curso => curso.id !== id
        );
      },

      error: (error) => {

        console.error(
          'Error al eliminar:',
          error
        );

        this.error =
          'No se pudo eliminar el curso.';
      }

    });
  }
}
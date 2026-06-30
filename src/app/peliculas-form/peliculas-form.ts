import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { PeliculasService } from '../peliculas.service';

@Component({
  selector: 'app-peliculas-form',
  standalone: false,
  templateUrl: './peliculas-form.html',
  styleUrl: './peliculas-form.scss',
})
export class PeliculasForm {
  mensaje = '';

  form = new FormGroup({
    titulo: new FormControl('', {
      nonNullable: true,

      validators: [Validators.required],
    }),

    genero: new FormControl('', {
      nonNullable: true,

      validators: [Validators.required],
    }),

    duracion: new FormControl(1, {
      nonNullable: true,

      validators: [Validators.required, Validators.min(1)],
    }),

    anio: new FormControl(new Date().getFullYear(), {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(1900),
        Validators.max(new Date().getFullYear()),
      ],
    }),
  });

  constructor(private peliculasService: PeliculasService) {}

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      return;
    }

    const pelicula = this.form.getRawValue();

    this.peliculasService.agregarPelicula(pelicula).subscribe(() => {
      this.mensaje = '¡Película agregada correctamente!';

      this.form.reset({
        titulo: '',

        genero: '',

        duracion: 1,

        anio: new Date().getFullYear(),
      });
    });
  }
}

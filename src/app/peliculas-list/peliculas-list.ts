import { Component } from '@angular/core';
import { BehaviorSubject, switchMap } from 'rxjs';
import { Pelicula } from '../interfaces/pelicula';
import { FavoritosService } from '../favoritos.service';
import { PeliculasService } from '../peliculas.service';

@Component({
  selector: 'app-peliculas-list',
  standalone: false,
  templateUrl: './peliculas-list.html',
  styleUrl: './peliculas-list.scss',
})
export class PeliculasList {
  private refresh$ = new BehaviorSubject<void>(undefined);

  peliculas$ = this.refresh$.pipe(switchMap(() => this.peliculasService.getPeliculas()));

  constructor(
    private peliculasService: PeliculasService,
    private favoritosService: FavoritosService,
  ) {}

  agregarAFavoritos(pelicula: Pelicula) {
    this.favoritosService.agregar(pelicula);
  }

  eliminarPelicula(pelicula: Pelicula) {
    this.peliculasService.eliminarPelicula(pelicula.id).subscribe(() => {
      this.favoritosService.eliminar(pelicula);
      this.refresh$.next();
    });
  }
}

import { Component } from '@angular/core';
import { Pelicula } from '../interfaces/pelicula';
import { FavoritosService } from '../favoritos.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-favoritos',
  standalone: false,
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.scss',
})
export class Favoritos {
  favoritos$: Observable<Pelicula[]>;

  constructor(private favoritosService: FavoritosService) {
    this.favoritos$ = this.favoritosService.favoritos$;
  }

  eliminar(pelicula: Pelicula) {
    this.favoritosService.eliminar(pelicula);
  }
}

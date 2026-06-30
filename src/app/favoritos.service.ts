import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Pelicula } from './interfaces/pelicula';

@Injectable({
  providedIn: 'root',
})
export class FavoritosService {
  private favoritosSubject = new BehaviorSubject<Pelicula[]>([]);

  favoritos$ = this.favoritosSubject.asObservable();

  cantidad$ = this.favoritos$.pipe(map((lista) => lista.length));

  agregar(pelicula: Pelicula) {
    const actuales = this.favoritosSubject.value;

    const existe = actuales.some((p) => p.id === pelicula.id);

    if (!existe) {
      this.favoritosSubject.next([...actuales, pelicula]);
    }
  }

  eliminar(pelicula: Pelicula) {
    const actuales = this.favoritosSubject.value;

    const filtrados = actuales.filter((p) => p.id !== pelicula.id);

    this.favoritosSubject.next(filtrados);
  }
}

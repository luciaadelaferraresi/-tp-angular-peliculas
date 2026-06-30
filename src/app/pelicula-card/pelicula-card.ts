import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Pelicula } from '../interfaces/pelicula';

@Component({
  selector: 'app-pelicula-card',
  standalone: false,
  templateUrl: './pelicula-card.html',
  styleUrl: './pelicula-card.scss',
})
export class PeliculaCard {
  @Input() pelicula!: Pelicula;
  @Input() modo: 'lista' | 'favoritos' = 'lista';

  @Output() agregar = new EventEmitter<Pelicula>();
  @Output() eliminar = new EventEmitter<Pelicula>();

  onAgregar() {
    this.agregar.emit(this.pelicula);
  }

  onEliminar() {
    this.eliminar.emit(this.pelicula);
  }
}

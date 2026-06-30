import { Component } from '@angular/core';
import { FavoritosService } from './favoritos.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss',
})
export class App {
  constructor(public favoritosService: FavoritosService) {}
}

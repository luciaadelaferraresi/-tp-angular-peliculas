import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pelicula } from './interfaces/pelicula';

const api_url = 'https://6a42bd817602860e6521d7ab.mockapi.io/peliculas';

@Injectable({
  providedIn: 'root',
})
export class PeliculasService {
  constructor(private http: HttpClient) {}

  getPeliculas(): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(api_url);
  }
  agregarPelicula(pelicula: Omit<Pelicula, 'id'>): Observable<Pelicula> {
    return this.http.post<Pelicula>(api_url, pelicula);
  }
  eliminarPelicula(id: string): Observable<void> {
    return this.http.delete<void>(`${api_url}/${id}`);
  }
}

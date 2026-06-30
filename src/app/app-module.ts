import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { PeliculasList } from './peliculas-list/peliculas-list';
import { Favoritos } from './favoritos/favoritos';
import { Inicio } from './inicio/inicio';
import { PeliculaCard } from './pelicula-card/pelicula-card';
import { PeliculasForm } from './peliculas-form/peliculas-form';

@NgModule({
  declarations: [App, PeliculasList, Favoritos, Inicio, PeliculaCard, PeliculasForm],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient(withInterceptorsFromDi())],
  bootstrap: [App],
})
export class AppModule {}

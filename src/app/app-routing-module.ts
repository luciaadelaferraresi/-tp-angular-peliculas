import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { PeliculasList } from './peliculas-list/peliculas-list';
import { Favoritos } from './favoritos/favoritos';
import { PeliculasForm } from './peliculas-form/peliculas-form';

const routes: Routes = [
  {
    path: 'inicio',

    component: Inicio,
  },

  {
    path: 'peliculas',

    component: PeliculasList,
  },

  {
    path: 'favoritos',

    component: Favoritos,
  },
  {
    path: 'agregar',
    component: PeliculasForm,
  },

  {
    path: '',

    redirectTo: 'inicio',

    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

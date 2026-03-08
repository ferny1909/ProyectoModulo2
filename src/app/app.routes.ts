import { Routes } from '@angular/router';
import { ContenedorPrincipalComponent } from './paginas/contenedor-principal/contenedor-principal';

export const routes: Routes = [
  { path: 'inicio', component: ContenedorPrincipalComponent },
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: '**', redirectTo: 'inicio' }
];
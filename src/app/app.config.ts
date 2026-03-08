import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { reductor_votos } from './estado/votos.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({ mi_lista: reductor_votos }) // El nombre 'mi_lista' debe coincidir con el select del componente
  ]
};
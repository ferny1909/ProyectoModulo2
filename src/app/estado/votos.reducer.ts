import { createAction, props, createReducer, on } from '@ngrx/store';


export const agregar_item = createAction('[Lista] Agregar', props<{ nombre: string }>());
export const borrar_item = createAction('[Lista] Borrar', props<{ id: number }>());
export const votar_favor = createAction('[Votos] Favor', props<{ id: number }>());
export const votar_contra = createAction('[Votos] Contra', props<{ id: number }>());
export const reset_votos = createAction('[Votos] Reset'); // Punto 4 de la lista anterior

export interface ItemVotable { id: number; nombre: string; votos: number; }

export const reductor_votos = createReducer(
  [] as ItemVotable[],
  on(agregar_item, (estado, { nombre }) => [...estado, { id: Date.now(), nombre, votos: 0 }]),
  on(borrar_item, (estado, { id }) => estado.filter(i => i.id !== id)),
  on(votar_favor, (estado, { id }) => estado.map(i => i.id === id ? {...i, votos: i.votos + 1} : i)),
  on(votar_contra, (estado, { id }) => estado.map(i => i.id === id ? {...i, votos: i.votos - 1} : i)),
  on(reset_votos, (estado) => estado.map(i => ({...i, votos: 0})))
);
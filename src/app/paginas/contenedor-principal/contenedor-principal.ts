import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormularioTareaComponent } from '../../componentes/formulario-tarea/formulario-tarea'; // SIN EL .TS
import { Store } from '@ngrx/store';
import * as Acciones from '../../estado/votos.reducer';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-contenedor-principal',
  standalone: true,
  imports: [CommonModule, FormularioTareaComponent],
  templateUrl: './contenedor-principal.html'
})
export class ContenedorPrincipalComponent {
  // Usamos el nombre exacto que tienes en el HTML
  lista_items$: Observable<any[]>;

  constructor(private store: Store<{ mi_lista: any[] }>) {
    this.lista_items$ = this.store.select('mi_lista');
  }

  // Métodos que coinciden con tus botones en el HTML
  procesar_nueva_tarea(nombre: string) {
    this.store.dispatch(Acciones.agregar_item({ nombre }));
  }

  sumar_voto(id: number) {
    this.store.dispatch(Acciones.votar_favor({ id }));
  }

  restar_voto(id: number) {
    this.store.dispatch(Acciones.votar_contra({ id }));
  }

  eliminar(id: number) {
    this.store.dispatch(Acciones.borrar_item({ id }));
  }
}
import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  ReactiveFormsModule, 
  FormBuilder, 
  FormGroup, 
  Validators, 
  AbstractControl, 
  ValidatorFn 
} from '@angular/forms';

@Component({
  selector: 'app-formulario-tarea',
  standalone: true,
  // Importamos ReactiveFormsModule para que funcionen los [formGroup]
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-tarea.html',
  styleUrl: './formulario-tarea.css'
})
export class FormularioTareaComponent {
  // Punto 1: Definimos el emisor de tipo string para que el padre reciba texto directo
  @Output() enviar_item = new EventEmitter<string>();

  // Definición del grupo de formulario
  mi_formulario: FormGroup;

  constructor(private fb: FormBuilder) {
    // Punto 4: Inicializamos el formulario con validaciones básicas
    this.mi_formulario = this.fb.group({
      nombre_tarea: ['', [
        Validators.required, 
        this.validador_personalizado('error') // Punto 7: Validación propia
      ]],
      categoria: ['', Validators.required]
    });
  }

  // Punto 7: Método de validación personalizada y parametrizada
  validador_personalizado(palabra_prohibida: string): ValidatorFn {
    return (control: AbstractControl) => {
      const valor = control.value?.toLowerCase();
      const es_invalido = valor?.includes(palabra_prohibida.toLowerCase());
      return es_invalido ? { 'nombreProhibido': true } : null;
    };
  }

  // Método para enviar los datos al componente padre
  enviar_datos() {
    if (this.mi_formulario.valid) {
      // Extraemos solo el valor del campo de texto
      const nombre = this.mi_formulario.value.nombre_tarea;
      
      // Emitimos el string. Esto es lo que recibe el $event en el HTML del padre
      this.enviar_item.emit(nombre);
      
      // Limpiamos el formulario para la siguiente tarea
      this.mi_formulario.reset();
    }
  }
}
import { Component } from '@angular/core';
import { ResultadoAnalisisService } from '../../services/resultado-analisis.service';
import { ResultadoAnalisis } from '../../models/resultado-analisis';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ingresar-analisis',
  templateUrl: './ingresar-analisis.component.html',
  styleUrls: ['./ingresar-analisis.component.css']
})
export class IngresarAnalisisComponent {
 nuevoResultado: ResultadoAnalisis = {
  tipoAnalisis: '',
  resultado: '',
  unidad: '',
  observaciones: ''
};

  valorUnidad: number | null = null;   // 👈 solo se usa en el formulario
  unidadSeleccionada: string = 'mg/dL'; // 👈 por defecto mg/dL

  constructor(
    private resultadoService: ResultadoAnalisisService,
    private router: Router
  ) {}

  guardar(): void {
    // Concatenamos número + unidad en el mismo string
    if (this.valorUnidad !== null) {
      this.nuevoResultado.unidad = `${this.valorUnidad} ${this.unidadSeleccionada}`;
    }

    this.resultadoService.crearResultado(this.nuevoResultado).subscribe({
      next: () => {
        alert('Análisis ingresado correctamente');
        this.router.navigate(['/home']);
      },
      error: () => alert('Error al ingresar el análisis')
    });
  }

  volverHome(): void {
    this.router.navigate(['/home']);
  }
}
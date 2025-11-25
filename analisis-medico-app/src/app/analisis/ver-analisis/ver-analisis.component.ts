import { Component, OnInit } from '@angular/core';
import { ResultadoAnalisisService } from '../../services/resultado-analisis.service';
import { ResultadoAnalisis } from '../../models/resultado-analisis';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ver-analisis',
  templateUrl: './ver-analisis.component.html',
  styleUrls: ['./ver-analisis.component.css']
})
export class VerAnalisisComponent implements OnInit {
  resultados: ResultadoAnalisis[] = [];
  idBusqueda: number | null = null;
  resultadoPorId: ResultadoAnalisis | null = null;


  constructor(private resultadoService: ResultadoAnalisisService, private router: Router
  ) { }

  ngOnInit(): void {
    this.cargarResultados();
  }

  cargarResultados(): void {
    this.resultadoService.listarResultados().subscribe(data => {
      this.resultados = data;
    });
  }

  buscarPorId(): void {
    if (this.idBusqueda === null || this.idBusqueda === undefined || this.idBusqueda === 0) {
      // 👆 si no hay número ingresado, mostrar todos
      this.cargarResultados();
    } else {
      this.resultadoService.obtenerResultado(this.idBusqueda).subscribe({
        next: data => {
          this.resultados = [data]; // 👆 mostrar solo el registro encontrado
        },
        error: () => {
          this.resultados = []; // 👆 si no existe, no mostrar nada
        }
      });
    }
  }


  volverHome(): void {
    this.router.navigate(['/home']);
  }





}
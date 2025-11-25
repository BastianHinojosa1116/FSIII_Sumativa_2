import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ResultadoAnalisis } from '../models/resultado-analisis';


@Injectable({
  providedIn: 'root'
})
export class ResultadoAnalisisService {
  private apiUrl = '/api/resultados';

  // 👆 Ajusta el puerto según donde corra tu microservicio de análisis

  constructor(private http: HttpClient) {}

  listarResultados(): Observable<ResultadoAnalisis[]> {
    return this.http.get<ResultadoAnalisis[]>(this.apiUrl);
  }

  obtenerResultado(id: number): Observable<ResultadoAnalisis> {
    return this.http.get<ResultadoAnalisis>(`${this.apiUrl}/${id}`);
  }

  crearResultado(resultado: ResultadoAnalisis): Observable<ResultadoAnalisis> {
    return this.http.post<ResultadoAnalisis>(this.apiUrl, resultado);
  }

  actualizarResultado(resultado: ResultadoAnalisis): Observable<ResultadoAnalisis> {
    return this.http.put<ResultadoAnalisis>(`${this.apiUrl}/${resultado.id}`, resultado);
  }

  eliminarResultado(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  


}

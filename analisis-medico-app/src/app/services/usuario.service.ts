import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuarios'; // 👈 ojo: debe coincidir con tu archivo

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = '/api/usuarios';
  private usuarioActual: Usuario | null = null;

  constructor(private http: HttpClient) {}

  // Login: devuelve el usuario desde el backend
  login(correo: string, password: string): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiUrl}/login`, { correo, password });
  }

  // Guardar usuario actual en memoria (y opcionalmente en localStorage)
  setUsuarioActual(usuario: Usuario): void {
    this.usuarioActual = usuario;
    localStorage.setItem('usuario', JSON.stringify(usuario)); // opcional
  }

  // Obtener usuario actual
  getUsuarioActual(): Usuario | null {
    if (this.usuarioActual) return this.usuarioActual;
    const guardado = localStorage.getItem('usuario');
    return guardado ? JSON.parse(guardado) : null;
  }

  // Obtener rol del usuario actual
  getRolUsuario(): string {
    return this.getUsuarioActual()?.rol ?? 'USER';
  }

  // CRUD
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  crearUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario);
  }

  actualizarUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/${usuario.id}`, usuario);
  }

  eliminarUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  logout(): void {
  this.usuarioActual = null;
  localStorage.removeItem('usuario');
}
}
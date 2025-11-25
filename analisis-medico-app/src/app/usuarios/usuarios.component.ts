import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';
import { Usuario } from '../models/usuarios';
import { Router } from '@angular/router';


@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuarioComponent implements OnInit {
  usuarios: Usuario[] = [];
  usuarioSeleccionado: Usuario = { id: 0, nombre: '', correo: '', password: '', rol: '' };

  correo: string = '';
  password: string = '';
  autenticado: boolean = false;

constructor(private usuarioService: UsuarioService, private router: Router) {}

ngOnInit(): void {
  const usuario = this.usuarioService.getUsuarioActual();
  if (usuario) {
    this.usuarioSeleccionado = usuario;
  }
  console.log('Rol cargado: "' + this.usuarioSeleccionado.rol + '"'); // 👈 aquí
}


login(): void {
  this.usuarioService.login(this.correo, this.password).subscribe({
    next: usuario => {
      this.autenticado = true;
      this.usuarioSeleccionado = usuario;
      this.usuarioService.setUsuarioActual(usuario);
      this.router.navigate(['/home']);

      console.log('Rol cargado:', this.usuarioSeleccionado.rol); // 👈 aquí sí tendrás ADMIN
      
    },
    error: () => alert('Credenciales inválidas')
  });
}


  cerrarSesion(): void {
  this.autenticado = false;
  this.correo = '';
  this.password = '';
  localStorage.removeItem('usuario'); 
  this.usuarioService.setUsuarioActual(null as any); 
  this.router.navigate(['/login']); 
}

  cargarUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe(data => this.usuarios = data);
  }

  guardarUsuario(): void {
    if (this.usuarioSeleccionado.id) {
      this.usuarioService.actualizarUsuario(this.usuarioSeleccionado).subscribe(() => this.cargarUsuarios());
    } else {
      this.usuarioService.crearUsuario(this.usuarioSeleccionado).subscribe(() => this.cargarUsuarios());
    }
    this.usuarioSeleccionado = { id: 0, nombre: '', correo: '', password: '', rol: '' };
  }

  editarUsuario(usuario: Usuario): void {
    this.usuarioSeleccionado = { ...usuario };
  }

  eliminarUsuario(id: number): void {
    this.usuarioService.eliminarUsuario(id).subscribe(() => this.cargarUsuarios());
  }

  
}
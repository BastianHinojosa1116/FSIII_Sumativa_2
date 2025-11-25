import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';
import { Usuario } from '../models/usuarios';
import { Router } from '@angular/router';



@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  rolUsuario: string = '';

  constructor(private usuarioService: UsuarioService, private router: Router
) {}

  ngOnInit(): void {
    const usuario: Usuario | null = this.usuarioService.getUsuarioActual();
    this.rolUsuario = usuario ? usuario.rol.trim().toUpperCase() : 'USER';
    console.log('Rol cargado en Home:', this.rolUsuario);
  }

  cerrarSesion(): void {
    this.usuarioService.logout();   // limpia usuario y localStorage
    this.router.navigate(['/']); // redirige al login
  }


  


}
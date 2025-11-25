import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuarioComponent } from './usuarios/usuarios.component';
import { HomeComponent } from './home/home.component';
import { IngresarAnalisisComponent } from './analisis/ingresar-analisis/ingresar-analisis.component';
import { VerAnalisisComponent } from './analisis/ver-analisis/ver-analisis.component';


const routes: Routes = [
  { path: 'usuarios', component: UsuarioComponent },
  { path: '', redirectTo: '/usuarios', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'ingresar-analisis', component: IngresarAnalisisComponent },
  { path: 'ver-analisis', component: VerAnalisisComponent },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

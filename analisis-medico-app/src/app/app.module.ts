import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UsuarioComponent } from './usuarios/usuarios.component';
import { HomeComponent } from './home/home.component';
import { IngresarAnalisisComponent } from './analisis/ingresar-analisis/ingresar-analisis.component';
import { VerAnalisisComponent } from './analisis/ver-analisis/ver-analisis.component'; 

@NgModule({
  declarations: [
    AppComponent,
    UsuarioComponent,
    HomeComponent,
    IngresarAnalisisComponent,
    VerAnalisisComponent,
    
  ],
  imports: [
    BrowserModule,
    FormsModule,         
    HttpClientModule,
    AppRoutingModule,
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
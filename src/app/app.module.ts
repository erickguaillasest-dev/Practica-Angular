import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { DirectivaComponent } from './directiva/directiva.component';
import { ClientesComponent } from './clientes/clientes.component';
import { ArticulosComponent } from './articulos/articulos.component';
import { ProveedoresComponent } from './proveedores/proveedores.component';
import { ClienteService } from './clientes/cliente.service';
import { FormComponent } from './clientes/form';

const routes: Routes = [
  { path: '', redirectTo: '', pathMatch: 'full' },
  { path: 'directivas', component: DirectivaComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'clientes/form', component: FormComponent },
  { path: 'clientes/form/:id', component: FormComponent },
  { path: 'articulos', component: ArticulosComponent },
  { path: 'proveedores', component: ProveedoresComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    DirectivaComponent,
    ClientesComponent,
    ArticulosComponent,
    ProveedoresComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    HeaderComponent,   
    FooterComponent,  
    FormComponent,
    RouterModule.forRoot(routes)
  ],
  providers: [
    ClienteService,
    provideHttpClient()
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
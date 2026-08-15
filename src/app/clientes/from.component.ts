import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Cliente } from './cliente';
import { ClienteService } from './cliente.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './from.component.html'
})
export class FormComponent implements OnInit {

  public cliente: Cliente = new Cliente();
  public titulo: string = "Crear Cliente";

  constructor(
    private clienteService: ClienteService,
    private router: Router,
    private activateRouter: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.cargarCliente();
  }

  cargarCliente(): void {
    this.activateRouter.params.subscribe(params => {
      let id = params['id'];
      if (id) {
        this.titulo = "Editar Cliente";
        this.clienteService.getCliente(id).subscribe((cliente) => this.cliente = cliente);
      }
    });
  }

  public create(): void {
    if (this.cliente.id) {
      
      this.clienteService.update(this.cliente).subscribe(cliente => {
        this.router.navigate(['/clientes']);
        Swal.fire('Cliente actualizado', `Cliente ${cliente.nombre} actualizado con éxito`, 'success');
      });
    } else {
  
      this.clienteService.create(this.cliente).subscribe(cliente => {
        this.router.navigate(['/clientes']);
        Swal.fire('Cliente guardado', `Cliente ${cliente.nombre} guardado con éxito`, 'success');
      });
    }
  }
}
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Proveedor } from './proveedor';
import { ProveedorService } from './proveedor.service';
import { environment } from '../../environments/environment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form-proveedor',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './form-proveedor.html'
})
export class FormProveedorComponent implements OnInit {

  public proveedor: Proveedor = new Proveedor();
  public fotoSeleccionada!: File | null;
  public fotoMiniatura: string | ArrayBuffer | null = null;
  public urlApi: string = `${environment.apiUrl}/api/proveedores/uploads/img`;
  public titulo: string = "Crear Nuevo Proveedor";

  constructor(
    private proveedorService: ProveedorService, 
    private router: Router,
    private activatedRoute: ActivatedRoute, 
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.cargarProveedor();
  }

  cargarProveedor(): void {
    this.activatedRoute.params.subscribe(params => {
      let id = params['id'];
      if (id) {
        this.titulo = "Editar Proveedor";
        this.proveedorService.getProveedor(id).subscribe(
          (proveedor) => {
            this.proveedor = proveedor;
            this.cdr.detectChanges();
          }
        );
      }
    });
  }

   seleccionarFoto(event: any) {
    this.fotoSeleccionada = event.target.files[0];
  }


  public create(): void {
    this.proveedorService.create(this.proveedor).subscribe(
      proveedorCreado => {
        if (this.fotoSeleccionada && proveedorCreado.id) {
          this.proveedorService.subirFoto(this.fotoSeleccionada, proveedorCreado.id).subscribe(
            () => {
              Swal.fire('Éxito', `Proveedor creado con foto correctamente`, 'success');
              this.router.navigate(['/proveedores']);
            }
          );
        } else {
          Swal.fire('Éxito', `Proveedor creado sin foto`, 'success');
          this.router.navigate(['/proveedores']);
        }
      }
    );
  }

 public update(): void {
    this.proveedorService.update(this.proveedor).subscribe({
      next: (proveedorActualizado) => {
        const id = proveedorActualizado?.id || this.proveedor.id;
        if (this.fotoSeleccionada && id) {
          this.proveedorService.subirFoto(this.fotoSeleccionada, id).subscribe({
            next: () => {
              Swal.fire('Actualizado', 'Proveedor actualizado con éxito', 'success');
              this.router.navigate(['/proveedores']);
            },
            error: (err) => {
              console.error('Error al subir la foto:', err);
              Swal.fire('Advertencia', 'Proveedor actualizado, pero ocurrió un error al subir la foto', 'warning');
              this.router.navigate(['/proveedores']);
            }
          });
        } else {
          Swal.fire('Actualizado', 'Proveedor actualizado con éxito', 'success');
          this.router.navigate(['/proveedores']);
        }
      },
      error: (err) => {
        console.error('Error al actualizar proveedor:', err);
        Swal.fire('Error', 'No se pudo actualizar el proveedor', 'error');
      }
    });
  }
}
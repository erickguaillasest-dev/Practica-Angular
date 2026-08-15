import { Component, OnInit } from '@angular/core';
import { Proveedor } from './proveedor';
import { ProveedorService } from './proveedor.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-proveedores',
  templateUrl: './proveedores.component.html',
  standalone: false
})
export class ProveedoresComponent implements OnInit {

  proveedores: Proveedor[] = [];
  nuevoProveedor: Proveedor = new Proveedor();

  prod1: string = '';
  prod2: string = '';
  prod3: string = '';

  constructor(private proveedorService: ProveedorService) { }

  ngOnInit(): void {
    this.cargarProveedores();
  }

  cargarProveedores(): void {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        this.proveedores = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  guardar(): void {
    const productos = [this.prod1, this.prod2, this.prod3]
      .map(p => p.trim())
      .filter(p => p.length > 0);

    this.nuevoProveedor.productosMasVendidos = productos;

    const urlFotoNormalizada = this.normalizarUrl(this.nuevoProveedor.fotografia || this.nuevoProveedor.foto_url);

    this.nuevoProveedor.fotografia = urlFotoNormalizada;
    this.nuevoProveedor.foto_url = urlFotoNormalizada;

    this.nuevoProveedor.redSocial = this.normalizarUrl(this.nuevoProveedor.redSocial);

    this.proveedorService.create(this.nuevoProveedor).subscribe({
      next: (prov) => {
        Swal.fire('Registrado', `Proveedor ${prov.nombre} registrado con éxito`, 'success');
        this.cargarProveedores();
        this.limpiar();
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Error', 'No se pudo guardar el proveedor', 'error');
      }
    });
  }

  eliminar(id?: number): void {
    if (!id) return;

    Swal.fire({
      title: '¿Desea eliminar el proveedor?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.proveedorService.delete(id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'Proveedor eliminado con éxito', 'success');
            this.cargarProveedores();
          },
          error: (err) => {
            console.error(err);
            Swal.fire('Error', 'No se pudo eliminar el proveedor', 'error');
          }
        });
      }
    });
  }

  private normalizarUrl(url?: string): string {
    if (!url) return '';
    const limpia = url.trim();
    if (!limpia) return '';
    if (/^https?:\/\//i.test(limpia)) {
      return limpia;
    }
    return 'https://' + limpia;
  }

  limpiar(): void {
    this.nuevoProveedor = new Proveedor();
    this.prod1 = '';
    this.prod2 = '';
    this.prod3 = '';
  }
}
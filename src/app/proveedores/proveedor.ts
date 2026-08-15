export class Proveedor {
  id?: number; 
  nombre!: string;
  descripcion!: string;
  fotografia?: string;
  foto_url?: string;
  foto?: string;
  productosMasVendidos?: string[] = []; 
  redSocial?: string;
}
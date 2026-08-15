import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Articulo } from './articulo';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArticuloService {

  private urlEndPoint: string = `${environment.apiUrl}/api/articulos`;

  constructor(private http: HttpClient) { }

  getArticulos(): Observable<Articulo[]> {
    return this.http.get<Articulo[]>(this.urlEndPoint);
  }

  getArticulo(id: number): Observable<Articulo> {
    return this.http.get<Articulo>(`${this.urlEndPoint}/${id}`);
  }

  buscar(termino: string): Observable<Articulo[]> {
    const params = new HttpParams().set('termino', termino);
    return this.http.get<Articulo[]>(`${this.urlEndPoint}/buscar`, { params });
  }

  create(articulo: Articulo, archivo?: File | null): Observable<Articulo> {
    const formData = this.construirFormData(articulo, archivo);
    return this.http.post<Articulo>(this.urlEndPoint, formData);
  }

  update(articulo: Articulo, archivo?: File | null): Observable<Articulo> {
    const formData = this.construirFormData(articulo, archivo);
    return this.http.put<Articulo>(`${this.urlEndPoint}/${articulo.id}`, formData);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.urlEndPoint}/${id}`);
  }

  private construirFormData(articulo: Articulo, archivo?: File | null): FormData {
    const formData = new FormData();
    
  
    formData.append(
      'articulo',
      new Blob([JSON.stringify(articulo)], { type: 'application/json' })
    );

    if (archivo) {
      formData.append('archivo', archivo);
    }

    return formData;
  }
}
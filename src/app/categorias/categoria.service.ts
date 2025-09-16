import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Categoria } from './categoria/categoria.models';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  apiUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getCategories() : Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiUrl + "/categorias");
  }

  saveCategory(category: Categoria) : Observable<Categoria> {
    return this.http.post<Categoria>(this.apiUrl + "/categorias", category);
  }
}

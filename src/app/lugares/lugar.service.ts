import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Lugar } from './lugar';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class LugarService {

  apiUrl: string = environment.apiUrl;

  constructor(private httpClient: HttpClient) { }

  savePlace(placeDto: Lugar): Observable<Lugar>{
    return this.httpClient.post<Lugar>(this.apiUrl + "/lugares", placeDto);
  }

  getPlaces(): Observable<Array<Lugar>>{
    return this.httpClient.get<Array<Lugar>>(this.apiUrl + "/lugares");
  }

  filtrar(nome: string, categoria: string) : Observable<Array<Lugar>>{
    let params = new HttpParams();

    if(nome){
      params = params.set("nome_like", nome)
    }

    if (categoria && categoria !== "-1") {
      params = params.set("categoria_like", categoria)
    }

    return this.httpClient.get<Array<Lugar>>(this.apiUrl + "/lugares",
      {
        params: params
      }
    );
  }
}

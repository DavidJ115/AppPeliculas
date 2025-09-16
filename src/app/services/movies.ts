import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Genre, PeliculaDetalle, RespuestaCredits, RespuestaMDB } from '../interfaces/interfaces';
import { environment } from 'src/environments/environment';

const URL = environment.url;
const TokenAPI = environment.accessToken

@Injectable({
  providedIn: 'root'
})
export class Movies {

  private popularesPage = 0;

  generos: Genre[]=[];

  constructor(private http:HttpClient){}

  getPopulares(){
    this.popularesPage++;

    return this.http.get<RespuestaMDB>(`${URL}/discover/movie?sort_by=popularity.desc&page=${this.popularesPage}`, {
      headers: {
        Authorization: `Bearer ${TokenAPI}`
      },
      params: {
        language: 'es-MX',
        'include_image_language': 'es-MX'
      }
    })
  }


  getFeature(){

    const hoy = new Date();
    const ultimoDia = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate;
    const mes = hoy.getMonth() +1;

    let mesString;

    if(mes < 10){
      mesString = '0' + mes;
    }else{
      mesString = mes;
    }

    const inicio = `${hoy.getFullYear()}-${mesString}-01`;
    const fin = `${hoy.getFullYear()}-${mesString}-${ultimoDia}`;

    return this.http.get<RespuestaMDB>(`${URL}/discover/movie`, {
      headers: {
        Authorization: `Bearer ${TokenAPI}`
      },
      params: {
        language: 'es-MX',
        'primary_release_date.gte': `${inicio}`,
        'primary_release_date.lte': `${fin}`,
        'include_image_language': 'es-MX'
      }
    })
  }

  getPeliculaDetalle(id: string){
    return this.http.get<PeliculaDetalle>(`${URL}/movie/${id}?a=1`, {
      headers: {
        Authorization: `Bearer ${TokenAPI}`
      },
      params: {
        language: 'es-MX',
        'include_image_language': 'es-MX'
      }
    })
  }

  getActoresPelicula(id: string){
    return this.http.get<RespuestaCredits>(`${URL}/movie/${id}/credits?a=1`, {
      headers: {
        Authorization: `Bearer ${TokenAPI}`
      },
      params: {
        language: 'es-MX',
        'include_image_language': 'es-MX'
      }
    })
  }

  buscarPelicula(texto: string){
     return this.http.get<RespuestaMDB>(`${URL}/search/movie`, {
      headers: {
        Authorization: `Bearer ${TokenAPI}`
      },
      params: {
        language: 'es-MX',
        query: `${texto}`,
        'include_image_language': 'es-MX'
      }
    })
  }

  cargarGeneros(): Promise <Genre[]>{

    return new Promise(resolve =>{
      return this.http.get<PeliculaDetalle>(`${URL}/genre/movie/list?a=1`, {
      headers: {
        Authorization: `Bearer ${TokenAPI}`
      },
      params: {
        language: 'es-MX',
        'include_image_language': 'es-MX'
      }
      }).subscribe(resp =>{
      this.generos = resp.genres || [];
      console.log(this.generos);
      resolve(this.generos);
      });
    });


  }
}

import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { PeliculaDetalle } from '../interfaces/interfaces';
import { ToastController } from '@ionic/angular/standalone';

import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataLocal {

  peliculas: PeliculaDetalle[]=[];

    favoritos$ = new BehaviorSubject<PeliculaDetalle[]>([]);

  constructor(private toastCtrl: ToastController) {
   
    const peliculasGuardadas = localStorage.getItem('peliculas');
    if (peliculasGuardadas) {
      this.peliculas = JSON.parse(peliculasGuardadas);

      this.favoritos$.next(this.peliculas);
    }
  }

  async presentToast(message: string){
    const toast = await this.toastCtrl.create({
      message,
      duration: 1500
    })
    toast.present();
  }

  guardarPelicula(pelicula: PeliculaDetalle) {
    let existe = false;
    let mensaje = '';

    for (const peli of this.peliculas){
      if(peli.id === pelicula.id){
        existe=true;
        break;
      }
    }

    if(existe){
      this.peliculas = this.peliculas.filter (peli => peli.id !== pelicula.id);
      mensaje = 'Removido de favoritos';
    }else{
      this.peliculas.push(pelicula);
      mensaje= 'Agregada a favoritos';
    }
    localStorage.setItem('peliculas', JSON.stringify(this.peliculas));

    this.favoritos$.next(this.peliculas); 
    this.presentToast(mensaje);

    return !existe;
  }

  cargarFavoritos(): PeliculaDetalle[] {
    return this.peliculas;
  }

  existePelicula(id: any){

    this.cargarFavoritos();
    const existe = this.peliculas.find(peli => peli.id === id);
    return (existe)? true: false;
  }
}

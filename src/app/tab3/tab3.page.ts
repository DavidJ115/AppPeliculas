import { Component, OnInit } from '@angular/core';
import { IonContent, IonGrid, IonCol, IonRow } from '@ionic/angular/standalone';
import { ComponentsModule } from '../components/components-module';

import { Genre, PeliculaDetalle } from '../interfaces/interfaces';
import { DataLocal } from '../services/data-local';
import { Movies } from '../services/movies';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [CommonModule, ComponentsModule, IonContent, IonGrid, IonCol, IonRow],
})

export class Tab3Page{

  peliculas: PeliculaDetalle[]=[];
  generos: Genre[] = [];

  favoritoGenero: any[] = [];

  constructor(private dataLocal:DataLocal,
              private moviesServiece: Movies
  ) {}


  async ionViewWillEnter(){
    this.dataLocal.favoritos$.subscribe(favoritos => {
      this.peliculas = favoritos;
      this.pelisPorGenero(this.generos, this.peliculas);
    });

    //this.peliculas = this.dataLocal.cargarFavoritos();
    this.generos = await this.moviesServiece.cargarGeneros();
    this.pelisPorGenero(this.generos, this.peliculas);
  }

  pelisPorGenero(generos: Genre[], peliculas: PeliculaDetalle[]){
    this.favoritoGenero = [];

    generos.forEach( genero =>{
      this.favoritoGenero.push({
        genero: genero.name,
        pelis: peliculas.filter( peli =>{
          return peli.genres?.find(genre =>genre.id === genero.id);
        })
      })
    });

    console.log(this.favoritoGenero);
  }

}

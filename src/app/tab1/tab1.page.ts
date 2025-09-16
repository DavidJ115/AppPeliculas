import { Component, OnInit } from '@angular/core';

import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardTitle, IonCardHeader } from '@ionic/angular/standalone';

import { Movies } from '../services/movies';
import { Pelicula, RespuestaMDB } from '../interfaces/interfaces';
import { CommonModule } from '@angular/common';


import { register } from 'swiper/element/bundle';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ImagenesPipe } from '../pipes/imagenes-pipe';
import { ComponentsModule } from '../components/components-module';

register()

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [ CommonModule , IonContent, ComponentsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class Tab1Page implements OnInit{


  peliculasRecientes: Pelicula [] = [];
  populares: Pelicula[] = [];


  constructor(private moviesService: Movies) {

  }

  ngOnInit(){
    this.moviesService.getFeature()
      .subscribe( (resp) => {
        this.peliculasRecientes = resp.results;
      });

    this.getPopulares();
  }

  cargarMas(){
    this.getPopulares();
  }

  getPopulares(){
    this.moviesService.getPopulares()
      .subscribe((resp) =>{
        const arrTemp =[...this.populares, ...resp.results];

        this.populares = arrTemp;
    });
  }
}

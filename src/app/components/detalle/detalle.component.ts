import { Component, Input, OnInit } from '@angular/core';
import { Movies } from '../../services/movies';
import { IonContent, IonLabel, IonGrid, IonCol, IonRow, IonIcon, IonNote, IonItem, IonCard, IonChip } from '@ionic/angular/standalone';

import { Cast, PeliculaDetalle } from 'src/app/interfaces/interfaces';
import { PipesModule } from 'src/app/pipes/pipes-module';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { addIcons } from 'ionicons'
import { arrowBackOutline, peopleOutline, star, starOutline, thumbsUp } from 'ionicons/icons';
import { ModalController } from '@ionic/angular';
import { DataLocal } from '../../services/data-local';

addIcons({
  'thumbs-up': thumbsUp,
  'people-outline': peopleOutline,
  'arrow-back-outline': arrowBackOutline,
  'star-outline': starOutline,
  'star': star
})

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.scss'],
  standalone: true,
  imports: [IonChip, IonNote, IonIcon, IonCol, IonGrid, IonLabel, IonContent, PipesModule, IonRow, IonItem, CommonModule, IonCard],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class DetalleComponent  implements OnInit {

  @Input() id: any;

  pelicula: PeliculaDetalle = {};
  actores: Cast[] =[];
  oculto: number= 150;
  estrella = 'star-outline'

  constructor(private moviesService: Movies,
              private modalCtrl: ModalController,
              private dataLocal: DataLocal
  ) { }

  ngOnInit() {

    this.moviesService.getPeliculaDetalle(this.id)
      .subscribe(resp => {
        console.log(resp);
        this.pelicula = resp;

        
    this.estrella = this.dataLocal.existePelicula(this.pelicula.id)? 'star': 'star-outline';
      })
    this.moviesService.getActoresPelicula(this.id)
      .subscribe(resp => {
        console.log(resp);
        this.actores =resp.cast;
      })
  }

  regresar(){
    this.modalCtrl.dismiss();
    
  }

  favorito(){
    const existe = this.dataLocal.guardarPelicula(this.pelicula);
    this.estrella = (existe)? 'star': 'star-outline';
  }

}

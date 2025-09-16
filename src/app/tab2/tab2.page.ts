import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonList, IonListHeader, IonLabel, IonItem, IonGrid, IonCol, IonRow, IonSpinner, IonCard, IonCardHeader, IonCardSubtitle, IonCardContent } from '@ionic/angular/standalone';

import { PipesModule } from '../pipes/pipes-module';
import { CommonModule } from '@angular/common';
import { Movies } from '../services/movies';
import { Pelicula } from '../interfaces/interfaces';
import { ModalController } from '@ionic/angular';
import { DetalleComponent } from '../components/detalle/detalle.component';
import { ComponentsModule } from 'src/app/components/components-module';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [ComponentsModule, IonHeader, IonToolbar, IonTitle, IonContent, CommonModule, PipesModule, IonSearchbar, IonList, IonListHeader, IonLabel, IonItem, IonGrid, IonCol, IonRow, IonSpinner, IonCard, IonCardHeader, IonCardSubtitle, IonCardContent]
})

export class Tab2Page {

  textoBuscar='';
  buscando = false;
  peliculas: Pelicula[]=[];
  ideas: string[] = ['Spiderman', 'Avenger', 'Star Wars', 'El Conjuro']

  constructor(private moviesService: Movies,
              private modalCtrl: ModalController
  ) {}

  buscar(event:any){
    const valor: string = event.detail.value;

    if(valor.length === 0){
      this.buscando = false;
      this.peliculas = [];
      return;
    }
    //console.log(valor);
    this.buscando = true;
    this.moviesService.buscarPelicula(valor)
      .subscribe(resp => {
        console.log(resp);
        this.peliculas = resp['results'];
        this.buscando = false;
      });
  }

  buscarIdea(idea: string) {
  this.textoBuscar = idea;

  // Forzar búsqueda con el mismo formato de ionInput
  this.buscar({ detail: { value: idea } });
  }

  async detalle(id: string){
    const modal = await this.modalCtrl.create({
      component: DetalleComponent,
      componentProps:{
        id
      }
    })
    modal.present();
  }

}

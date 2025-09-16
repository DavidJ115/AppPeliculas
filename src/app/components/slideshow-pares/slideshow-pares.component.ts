import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, Input, OnInit, Output } from '@angular/core';

import { Pelicula } from 'src/app/interfaces/interfaces';
import { ImagenesPipe } from 'src/app/pipes/imagenes-pipe';
import { ParesPipe } from 'src/app/pipes/pares-pipe';

import { addIcons } from 'ionicons';
import { addOutline } from 'ionicons/icons';
import { DetalleComponent } from '../detalle/detalle.component';
import { ModalController } from '@ionic/angular';


addIcons({
  'add-outline': addOutline,
})

@Component({
  selector: 'app-slideshow-pares',
  templateUrl: './slideshow-pares.component.html',
  styleUrls: ['./slideshow-pares.component.scss'],
  standalone: true,
  imports: [ CommonModule, ImagenesPipe, ParesPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class SlideshowParesComponent  implements OnInit {

  @Input() peliculas:Pelicula[] = [];

  @Output() cargarMas = new EventEmitter();



  constructor( private modalCtrl: ModalController) { }

  ngOnInit() {}

  async verDetalle(id:string){
    const modal = await this.modalCtrl.create({
      component: DetalleComponent,
      componentProps: {
        id
      }
    });
    modal.present();
  }

  onClick(){
    this.cargarMas.emit();
  }
}

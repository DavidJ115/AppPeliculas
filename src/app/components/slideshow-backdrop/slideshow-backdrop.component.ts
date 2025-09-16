import { Component, Input, OnInit } from '@angular/core';
import { register } from 'swiper/element/bundle';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImagenesPipe } from 'src/app/pipes/imagenes-pipe';
import { IonContent } from '@ionic/angular/standalone';
import { Pelicula } from '../../interfaces/interfaces';
import { ModalController } from '@ionic/angular';
import { DetalleComponent } from '../detalle/detalle.component';


@Component({
  selector: 'app-slideshow-backdrop',
  templateUrl: './slideshow-backdrop.component.html',
  styleUrls: ['./slideshow-backdrop.component.scss'],
  standalone: true,
  imports: [ CommonModule, ImagenesPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class SlideshowBackdropComponent  implements OnInit {

  @Input() peliculas:Pelicula[] = [];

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
  
}

import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit } from '@angular/core';
import { Pelicula, PeliculaDetalle } from 'src/app/interfaces/interfaces';
import { ImagenesPipe } from 'src/app/pipes/imagenes-pipe';
import { ModalController } from '@ionic/angular';
import { DetalleComponent } from '../detalle/detalle.component';

@Component({
  selector: 'app-slideshow-poster',
  templateUrl: './slideshow-poster.component.html',
  styleUrls: ['./slideshow-poster.component.scss'],
  standalone: true,
  imports: [ CommonModule, ImagenesPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class SlideshowPosterComponent  implements OnInit {

  @Input() peliculas:PeliculaDetalle[] = [];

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

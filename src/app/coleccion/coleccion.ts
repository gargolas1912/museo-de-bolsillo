import { Component } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonIcon, IonText, IonToast } from '@ionic/angular';
import { NgFor, NgIf } from '@angular/common';
import { ArtService } from '../services/art.service';
import { addIcons } from 'ionicons';
import { heart } from 'ionicons/icons';
import { Obra } from '../models/museo';

@Component({
  selector: 'app-coleccion',
  imports: [ NgFor, NgIf, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonIcon, IonText, IonToast, IonHeader, IonToolbar, IonTitle, IonContent],
  templateUrl: './coleccion.html',
  styleUrl: './coleccion.scss',
})
export class ColeccionPage {
  constructor(private artService: ArtService) {
    addIcons({heart})
  }
  toastAbierto=false;
  toastMensaje='';

  favoritas(){
    return this.artService.getFavoritos();
  }

  quitar(obra: Obra){
    this.artService.alternarFavorito(obra);
    this.toastAbierto = true;
    this.toastMensaje = 'Eliminado de favoritos';
  }
}
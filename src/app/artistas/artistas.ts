import { Component, OnInit } from '@angular/core';
import { IonModal, IonButtons, IonButton, IonContent, IonHeader, IonItem, IonLabel, IonList, IonSpinner, IonText, IonTitle, IonToolbar } from '@ionic/angular';
import { ArtService } from '../services/art.service';
import { Artista } from '../models/museo';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-artistas',
  imports: [IonModal, IonButtons, IonButton, NgFor, NgIf, IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, IonList, IonItem, IonLabel, IonText],
  templateUrl: './artistas.html',
})
export class ArtistasPage implements OnInit {
  cargando = true;
  hayError = false;
  artistas: Artista[] = [];
  artistaSeleccionado: Artista | null = null;
  modalAbierto=false;
  constructor(private artService: ArtService) {}

  ngOnInit() {
    this.artService.getArtistas().subscribe({
      next: (lista) => {this.artistas = lista; this.cargando=false},
      error: () => {this.hayError=true; this.cargando=false}
    });
  }

  verDetalle(artista: Artista) {
    this.artistaSeleccionado = artista;
    this.modalAbierto = true;
  }
}
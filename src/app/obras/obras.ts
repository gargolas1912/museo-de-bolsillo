import { Component, OnInit } from '@angular/core';
import { IonContent, IonHeader, IonItem, IonLabel, IonList, IonSpinner, IonText, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/angular';
import { ArtService } from '../services/art.service';
import { Obra } from '../models/museo';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-obras',
  imports: [NgFor, NgIf, IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, IonList, IonItem, IonLabel, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent],
  templateUrl: './obras.html', styleUrl: './obras.scss',
})
export class ObrasPage implements OnInit {
  cargando = true;
  hayError = false;
  obras: Obra[] = [];
  constructor(private artService: ArtService) {}

  ngOnInit() {
    this.artService.getObras().subscribe({
      next: (lista) => {this.obras = lista; this.cargando=false},
      error: () => {this.hayError=true; this.cargando=false}
    });
  }
}
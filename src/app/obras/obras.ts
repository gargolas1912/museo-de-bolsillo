import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, IonInfiniteScroll, IonInfiniteScrollContent, IonSearchbar, IonContent, IonHeader, IonItem, IonLabel, IonList, IonSpinner, IonText, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/angular';
import { ArtService } from '../services/art.service';
import { Obra } from '../models/museo';
import { NgFor, NgIf, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-obras',
  imports: [IonInfiniteScroll, IonInfiniteScrollContent, SlicePipe, IonSearchbar, NgFor, NgIf, IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, IonList, IonItem, IonLabel, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent],
  templateUrl: './obras.html', styleUrl: './obras.scss',
})
export class ObrasPage implements OnInit {
  cargando = true;
  hayError = false;
  obras: Obra[] = [];
  obrasFiltradas: Obra[] = [];
  porPagina = 10;
  cantidad = 10;
  constructor(private artService: ArtService) {}
  buscar(event: CustomEvent) {
    const texto = (event.detail.value ?? '').toLowerCase();
    this.obrasFiltradas = this.obras.filter(
      (obra) =>
        obra.title.toLowerCase().includes(texto) ||
        (obra.artist_title ?? '').toLowerCase().includes(texto)
    );
    this.cantidad=10;
  }

cargarMas(event: InfiniteScrollCustomEvent) {
  this.cantidad+=this.porPagina;
  event.target.complete();
}

  ngOnInit() {
    this.artService.getObras().subscribe({
      next: (lista) => {this.obras = lista; this.cargando=false; this.obrasFiltradas = lista},
      error: () => {this.hayError=true; this.cargando=false}
    });
  }
}
import { Component, OnInit } from '@angular/core';
import { IonModal, IonButtons, IonButton, IonIcon, IonToast, InfiniteScrollCustomEvent, IonInfiniteScroll, IonInfiniteScrollContent, IonSearchbar, IonContent, IonHeader, IonItem, IonLabel, IonList, IonSpinner, IonText, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/angular';
import { ArtService } from '../services/art.service';
import { Obra } from '../models/museo';
import { NgFor, NgIf, SlicePipe } from '@angular/common';
import { addIcons } from 'ionicons';
import { heart, heartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-obras',
  imports: [IonModal, IonButtons, IonButton, IonIcon, IonToast, IonInfiniteScroll, IonInfiniteScrollContent, SlicePipe, IonSearchbar, NgFor, NgIf, IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, IonList, IonItem, IonLabel, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent],
  templateUrl: './obras.html', styleUrl: './obras.scss',
})
export class ObrasPage implements OnInit {
  cargando = true;
  hayError = false;
  obras: Obra[] = [];
  obrasFiltradas: Obra[] = [];
  porPagina = 10;
  cantidad = 10;
  toastAbierto=false;
  toastMensaje='';
  obraSeleccionada: Obra | null = null;
  modalAbierto=false;
  constructor(private artService: ArtService) {
    addIcons({heart, heartOutline})
  }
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

  esFavorita(obra: Obra): boolean {
    return this.artService.esFavorita(obra);
  }

  alternarFavorito(obra: Obra) {
    const quedoFavorita = this.artService.alternarFavorito(obra);
    this.toastMensaje = quedoFavorita ? 'Añadido a favoritos' : 'Eliminado de favoritos';
    this.toastAbierto = true;
  }

  verDetalle(obra: Obra) {
    this.obraSeleccionada = obra;
    this.modalAbierto = true;
  }
}
import { Component } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-artistas',
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
  templateUrl: './artistas.html',
})
export class ArtistasPage {}
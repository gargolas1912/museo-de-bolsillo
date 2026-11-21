import { Component } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-tab1',
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
  templateUrl: './tab1.html',
})
export class Tab1Page {}
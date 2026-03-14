import { Component } from '@angular/core'

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardTitle,
  IonCardHeader,
  IonCardSubtitle,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone'

import { CommonModule } from '@angular/common'
import { RouterModule } from '@angular/router'

import { AdsStore } from '../store/ads.store'
import { AdsFiltersComponent } from '../components/ads-filters/ads-filters.component'
import { PaginationComponent } from '../components/pagination/pagination.component'

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonGrid,
    IonRow,
    IonCol,
    AdsFiltersComponent,
    PaginationComponent
  ]
})
export class HomePage {

  constructor(public adsStore: AdsStore) {}

}
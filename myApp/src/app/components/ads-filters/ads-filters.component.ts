import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'

import {
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonInput,
  IonSelect,
  IonSelectOption
} from '@ionic/angular/standalone'

import { AdsStore } from '../../store/ads.store'
import { AdsTypeStore } from '../../store/ads-type.store'

@Component({
  selector: 'app-ads-filters',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    IonInput,
    IonSelect,
    IonSelectOption
  ],
  templateUrl: './ads-filters.component.html'
})
export class AdsFiltersComponent {

  constructor(
    public adsStore: AdsStore,
    public adsTypeStore: AdsTypeStore
  ) {
    this.adsTypeStore.loadAdsTypes()
  }

  updateSearch(value: string | null | undefined) {

    this.adsStore.updateRequest({
      search: value ?? '',
      page: 0
    })

  }

  updateMinPrice(value: string | number | null | undefined) {

    this.adsStore.updateRequest({
      minPrice: Number(value ?? undefined),
      page: 0
    })

  }

  updateMaxPrice(value: string | number | null | undefined) {

    this.adsStore.updateRequest({
      maxPrice: Number(value ?? undefined),
      page: 0
    })

  }

  updateAdsType(value: string | number | null | undefined) {

    this.adsStore.updateRequest({
      adsType: Number(value ?? undefined),
      page: 0
    })

  }

}
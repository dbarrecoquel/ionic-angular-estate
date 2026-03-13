import {
  Injectable,
  signal,
  computed
} from '@angular/core'

import { AdsTypeService } from '../services/ads-type.service'
import { AdsType } from '../models/adsType/adstype.model'

@Injectable({
  providedIn: 'root'
})
export class AdsTypeStore {

  constructor(private service: AdsTypeService) {}

  private adsTypesSignal = signal<AdsType[]>([])
  private loadingSignal = signal(false)

  adsTypes = computed(() => this.adsTypesSignal())
  isLoading = computed(() => this.loadingSignal())

  loadAdsTypes() {

    // cache
    if (this.adsTypesSignal().length > 0) return

    this.loadingSignal.set(true)

    this.service.getAdsType().subscribe({
      next: res => {
        this.adsTypesSignal.set(res)
        this.loadingSignal.set(false)
      },
      error: () => this.loadingSignal.set(false)
    })

  }

}
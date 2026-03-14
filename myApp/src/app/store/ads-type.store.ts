import {
  Injectable,
  signal
} from '@angular/core'

import { AdsTypeService } from '../services/ads-type.service'
import { AdsType } from '../models/adsType/adstype.model'

@Injectable({
  providedIn: 'root'
})
export class AdsTypeStore {

  constructor(private adsTypeService: AdsTypeService) {}

  private adsTypesSignal = signal<AdsType[]>([])

  adsTypes = this.adsTypesSignal.asReadonly()

  loadAdsTypes() {

    if (this.adsTypesSignal().length > 0) return

    this.adsTypeService.getAdsType()
      .subscribe(types => this.adsTypesSignal.set(types))

  }

}
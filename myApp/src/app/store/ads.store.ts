import {
  Injectable,
  signal,
  computed,
  effect
} from '@angular/core'

import { toObservable } from '@angular/core/rxjs-interop'

import {
  debounceTime,
  switchMap,
  tap
} from 'rxjs'

import { AdsService } from '../services/ads'
import { AdsResponse } from '../models/adsResponse/ads-response.model'
import { Ads } from '../models/ads/ads.model'
import { AdsRequest } from '../models/adsRequest/ads-request.model'
import { AdsType } from '../models/adsType/adstype.model'

@Injectable({
  providedIn: 'root'
})
export class AdsStore {

  constructor(private adsService: AdsService) {

    toObservable(this.request)
      .pipe(
        debounceTime(300),
        tap(() => this.loading.set(true)),
        switchMap(req => this.adsService.getAllAds(req))
      )
      .subscribe({
        next: res => {
          this.adsResponse.set(res)
          this.loading.set(false)
        },
        error: () => this.loading.set(false)
      })

  }

  private adsResponse = signal<AdsResponse | null>(null)
  private currentAd = signal<Ads | null>(null)
  private adsType = signal<AdsType[] | null>(null)
  private loading = signal(false)

  request = signal<AdsRequest>({
    page: 0,
    size: 12
  })

  ads = computed(() => this.adsResponse()?.content ?? [])
  page = computed(() => this.adsResponse()?.page ?? 0)
  totalPages = computed(() => this.adsResponse()?.totalPages ?? 0)
  totalElements = computed(() => this.adsResponse()?.totalElements ?? 0)

  ad = this.currentAd
  isLoading = this.loading

  updateRequest(patch: Partial<AdsRequest>) {

    const next = {
      ...this.request(),
      ...patch
    }

    if (
      next.minPrice &&
      next.maxPrice &&
      next.maxPrice < next.minPrice
    ) {
      return
    }

    this.request.set(next)
  }

  loadAdById(id: number) {

    if (this.currentAd()?.id === id) return

    this.loading.set(true)

    this.adsService.getAdsById(id).subscribe({
      next: ad => {
        this.currentAd.set(ad)
        this.loading.set(false)
      },
      error: () => this.loading.set(false)
    })

  }

}
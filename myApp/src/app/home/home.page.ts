import {
  Component,
  effect
} from '@angular/core'

import {
  ActivatedRoute,
  Router,
  RouterModule
} from '@angular/router'

import { CommonModule } from '@angular/common'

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
  IonRow,
  IonGrid,
  IonCol
} from '@ionic/angular/standalone'

import { AdsStore } from '../store/ads.store'
import { PaginationComponent } from '../components/pagination/pagination.component'
import { AdsFiltersComponent } from '../components/ads-filters/ads-filters.component'

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardTitle,
    IonGrid,
    IonCol,
    IonRow,
    IonCardHeader,
    IonCardSubtitle,
    IonCardContent,
    PaginationComponent,
    AdsFiltersComponent
  ]
})
export class HomePage {

  constructor(
    public adsStore: AdsStore,
    private route: ActivatedRoute,
    private router: Router
  ) {

    this.route.queryParams.subscribe(params => {

      const req = {
        page: Number(params['page'] ?? 0),
        size: Number(params['size'] ?? 12),
        search: params['search'],
        adsType: params['adsType']
          ? Number(params['adsType'])
          : undefined,
        minPrice: params['minPrice']
          ? Number(params['minPrice'])
          : undefined,
        maxPrice: params['maxPrice']
          ? Number(params['maxPrice'])
          : undefined
      }

      this.adsStore.updateRequest(req)

    })

  }

  updateUrl(patch: any) {

    const next = {
      ...this.adsStore.request(),
      ...patch
    }

    const queryParams: any = {}

    Object.entries(next).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') {
        queryParams[k] = v
      }
    })

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams
    })

  }

}
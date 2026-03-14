import {
  Component,
  Input
} from '@angular/core'

import { CommonModule } from '@angular/common'

import { IonButton } from '@ionic/angular/standalone'

import { AdsStore } from '../../store/ads.store'

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [
    CommonModule,
    IonButton
  ],
  templateUrl: './pagination.component.html'
})
export class PaginationComponent {

  constructor(private adsStore: AdsStore) {}

  @Input() page = 0
  @Input() totalPages = 0

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i)
  }

  goTo(p: number) {
    this.adsStore.updateRequest({ page: p })
  }

  displayPage(p: number) {
    return p + 1
  }

  next() {
    this.adsStore.updateRequest({
      page: this.page + 1
    })
  }

  prev() {
    this.adsStore.updateRequest({
      page: this.page - 1
    })
  }

}
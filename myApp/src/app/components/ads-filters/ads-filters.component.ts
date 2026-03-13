import { CommonModule } from '@angular/common'
import {
  Component,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy
} from '@angular/core'

import { FormsModule } from '@angular/forms'
import { IonicModule } from '@ionic/angular'
import { Subject, debounceTime } from 'rxjs'
import { AdsTypeStore } from 'src/app/store/ads-type.store'

@Component({
  selector: 'app-ads-filters',
  standalone: true,
  imports: [IonicModule, FormsModule,CommonModule],
  templateUrl: './ads-filters.component.html',
  styleUrls : ['./ads-filters.component.scss']
})
export class AdsFiltersComponent implements OnInit, OnDestroy {

  filters: any = {}

  @Output()
  filtersChange = new EventEmitter<any>()

  private filtersSubject = new Subject<any>()

  private sub: any
  constructor(public adsTypeStore: AdsTypeStore){}
  ngOnInit() {

    this.sub = this.filtersSubject
      .pipe(debounceTime(400))
      .subscribe(v => this.filtersChange.emit(v))
    this.adsTypeStore.loadAdsTypes()

  }

  update() {
    this.filtersSubject.next({ ...this.filters })
  }

  ngOnDestroy() {
    this.sub?.unsubscribe()
  }

}
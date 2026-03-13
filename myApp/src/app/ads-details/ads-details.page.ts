import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AdsStore } from '../store/ads.store';

@Component({
  selector: 'app-ads-details',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './ads-details.page.html'
})
export class AdsDetailsPage implements OnInit {

  private route = inject(ActivatedRoute);

  constructor(public adsStore: AdsStore) {}

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.adsStore.loadAdById(id);
  }

}
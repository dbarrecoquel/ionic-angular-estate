import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AdsResponse } from '../models/adsResponse/ads-response.model';
import { Ads } from '../models/ads/ads.model';
import { AdsRequest } from '../models/adsRequest/ads-request.model';
import { AdsType } from '../models/adsType/adstype.model';
@Injectable({
  providedIn: 'root',
})
export class AdsService  {
  
  constructor(private httpClient : HttpClient)
  {

  }

  getAllAds(request : AdsRequest): Observable<AdsResponse> {

    let params = new HttpParams();

    Object.entries(request).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value)
      }
    })

    return this.httpClient.get<AdsResponse>(`${environment.apiUrl}/api/ads`, { params });
  }

  getAdsById(id : number) : Observable<Ads> {
    return this.httpClient.get<Ads>(`${environment.apiUrl}/api/ads/${id}`);
  }

}

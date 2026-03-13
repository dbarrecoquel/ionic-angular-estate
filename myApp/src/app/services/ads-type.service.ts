import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { environment } from 'src/environments/environment'
import { AdsType } from '../models/adsType/adstype.model'

@Injectable({
  providedIn: 'root'
})
export class AdsTypeService {

  constructor(private http: HttpClient) {}

  getAdsType(): Observable<AdsType[]> {
    return this.http.get<AdsType[]>(
      `${environment.apiUrl}/api/adstypes`
    )
  }

}
import { Ads } from "../ads/ads.model";

export interface AdsResponse {
    content : Ads[],
    size : number,
    totalPages : number,
    page : number,
    totalElements : number
}
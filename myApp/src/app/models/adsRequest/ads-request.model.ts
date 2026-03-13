export interface AdsRequest {
    page : number,
    size : number,
    sortBy? : string,
    direction? : string,
    search? : string,
    adsType? : number,
    minPrice? : number,
    maxPrice? : number

}
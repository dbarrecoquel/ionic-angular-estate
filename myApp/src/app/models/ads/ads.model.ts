import { AdsType } from "../adsType/adstype.model"

export interface Ads {
    id : number,
    name : string,
    description : string,
    price : number,
    rooms : number,
    surface : number,
    adsTypeDto : AdsType
}
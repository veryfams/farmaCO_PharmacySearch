import { GeoLocation } from "./GeoLocation.js";

export class SearchCriteria {
  constructor({ prescriptionCode, userLocation, searchRadiusKM } = {}) {
    this.prescriptionCode = prescriptionCode ?? "";
    this.userLocation = new GeoLocation(userLocation);
    this.searchRadiusKM =
      typeof searchRadiusKM === "number" ? searchRadiusKM : Number(searchRadiusKM);
  }
}

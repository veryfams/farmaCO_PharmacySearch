import { GeoLocation } from "./GeoLocation.js";
import { MedicineItem } from "./MedicineItem.js";

export class PharmacyDetail {
  constructor({ pharmacyName, address, location, distanceKM, hasCompleteStock, medicinesInStock }) {
    this.pharmacyName = pharmacyName;
    this.address = address;
    this.location = new GeoLocation(location);
    this.distanceKM = distanceKM;
    this.hasCompleteStock = hasCompleteStock;
    this.medicinesInStock = (medicinesInStock || []).map((m) => new MedicineItem(m));
  }
}

import { PharmacyDetail } from "./PharmacyDetail.js";

export class PharmacyList {
  constructor({ items, totalFound }) {
    this.items = (items || []).map((p) => new PharmacyDetail(p));
    this.totalFound = totalFound ?? this.items.length;
  }
}
